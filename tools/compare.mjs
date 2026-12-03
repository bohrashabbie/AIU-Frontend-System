// Compares the live site with the local clone in the same Chrome window size:
// - element-by-element geometry (position and size of every visible text/media element)
// - full-page pixel diff, plus a side-by-side PNG (live | clone | differences)
// Usage: node tools/compare.mjs <outDir> [width] [liveUrl] [cloneUrl]
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const [outDir, widthArg, liveUrl = "https://www.aiu.edu.kw/", cloneUrl = "http://localhost:3000/"] =
  process.argv.slice(2);
const width = Number(widthArg || 1440);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: process.env.HEADLESS === "1",
  args: ["--hide-scrollbars", `--window-size=${width},1000`],
  defaultViewport: { width, height: 900, deviceScaleFactor: 1 },
});

// A page that navigates while being measured (e.g. a bot check reloading the
// live site) destroys the execution context; start that page over.
async function snapshot(url, name) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await snapshotOnce(url, name);
    } catch (e) {
      if (attempt >= 3 || !/context was destroyed|detached|navigat/i.test(String(e.message))) throw e;
      console.error(`retrying ${url}: ${e.message}`);
    }
  }
}

async function snapshotOnce(url, name) {
  const page = await browser.newPage();
  try {
    return await measure(page, url, name);
  } finally {
    await page.close().catch(() => {});
  }
}

async function measure(page, url, name) {
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
  for (let i = 0; i < 30 && /just a moment/i.test(await page.title()); i++) {
    await new Promise((r) => setTimeout(r, 2000));
  }
  await page.waitForNetworkIdle({ idleTime: 1000, timeout: 60000 }).catch(() => {});
  // Hold the hero carousel on its first slide and stop animations so both
  // pages are captured in the same state.
  await page.addStyleTag({
    content: `*, *::before, *::after { transition: none !important; animation: none !important; }
      .slick-track { transform: translate3d(-${width}px, 0, 0) !important; }`,
  });
  // Lazy-loading relies on IntersectionObserver, which only runs in a visible tab.
  await page.bringToFront();
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    // Give lazy-loaded images time to be requested, then wait for every image.
    for (let i = 0; i < 40 && document.querySelector("img.lazy[data-src]:not([src])"); i++) {
      await new Promise((r) => setTimeout(r, 250));
    }
    await new Promise((r) => setTimeout(r, 1500));
    // (Off-screen carousel slides never load, hence the time limit.)
    await Promise.race([
      new Promise((r) => setTimeout(r, 6000)),
      Promise.all(
        [...document.images]
          .filter((img) => img.src && !img.complete)
          .map((img) => new Promise((r) => (img.onload = img.onerror = r)))
      ),
    ]);
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await new Promise((r) => setTimeout(r, 2500));

  const data = await page.evaluate(() => {
    const out = [];
    const sel = "h1,h2,h3,h4,p,li,a,img,button,input,form,.block,.page_frame,.userBG,.screen,.flexy,.col,#nav_frame,.cta,.alert-banner,#top_foot,#footer,.biz";
    for (const el of document.querySelectorAll(sel)) {
      if (el.closest("#aiu-chatbot-widget, [id*=chatbot], .slick-cloned")) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      const cs = getComputedStyle(el);
      out.push({
        key: `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}.${[...el.classList]
          .filter((c) => !/^(slick-|lazy$|loaded$|entered$)/.test(c))
          .join(".")}|${(el.textContent || "").replace(/\s+/g, "").slice(0, 40)}`,
        x: Math.round(r.left + scrollX),
        y: Math.round(r.top + scrollY),
        w: Math.round(r.width),
        h: Math.round(r.height),
        font: `${cs.fontFamily.split(",")[0]} ${cs.fontSize} ${cs.fontWeight}`,
        color: cs.color,
      });
    }
    return { height: document.documentElement.scrollHeight, text: document.body.innerText, out };
  });
  const file = path.join(outDir, `${name}-w${width}.png`);
  await page.screenshot({ path: file, fullPage: true });
  return { ...data, file };
}

const live = await snapshot(liveUrl, "live");
const clone = await snapshot(cloneUrl, "clone");
await browser.close();

// --- geometry ---------------------------------------------------------------
const problems = [];
const n = Math.max(live.out.length, clone.out.length);
for (let i = 0; i < n; i++) {
  const a = live.out[i];
  const b = clone.out[i];
  if (!a || !b || a.key !== b.key) {
    problems.push(`#${i} element mismatch:\n   live : ${a?.key}\n   clone: ${b?.key}`);
    break;
  }
  const d = ["x", "y", "w", "h"].filter((k) => Math.abs(a[k] - b[k]) > 1);
  if (d.length || a.font !== b.font || a.color !== b.color) {
    problems.push(
      `${a.key}\n   live : ${a.x},${a.y} ${a.w}x${a.h} ${a.font} ${a.color}\n   clone: ${b.x},${b.y} ${b.w}x${b.h} ${b.font} ${b.color}`
    );
  }
}

// --- text -------------------------------------------------------------------
const norm = (t) => t.split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
const liveText = norm(live.text);
const cloneText = norm(clone.text);
const missing = liveText.filter((l) => !cloneText.includes(l));
const extra = cloneText.filter((l) => !liveText.includes(l));

// --- pixels -----------------------------------------------------------------
const A = PNG.sync.read(fs.readFileSync(live.file));
const B = PNG.sync.read(fs.readFileSync(clone.file));
const H = Math.max(A.height, B.height);
const pad = (img) => {
  const p = new PNG({ width, height: H });
  p.data.fill(255);
  PNG.bitblt(img, p, 0, 0, img.width, img.height, 0, 0);
  return p;
};
const pa = pad(A);
const pb = pad(B);
const diff = new PNG({ width, height: H });
const changed = pixelmatch(pa.data, pb.data, diff.data, width, H, { threshold: 0.1 });
const gap = 20;
const sheet = new PNG({ width: width * 3 + gap * 2, height: H });
sheet.data.fill(40);
PNG.bitblt(pa, sheet, 0, 0, width, H, 0, 0);
PNG.bitblt(pb, sheet, 0, 0, width, H, width + gap, 0);
PNG.bitblt(diff, sheet, 0, 0, width, H, (width + gap) * 2, 0);
fs.writeFileSync(path.join(outDir, `side-by-side-w${width}.png`), PNG.sync.write(sheet));
fs.writeFileSync(path.join(outDir, `diff-w${width}.png`), PNG.sync.write(diff));

const report = [
  `viewport width      : ${width}`,
  `page height         : live ${live.height}px, clone ${clone.height}px`,
  `elements compared   : live ${live.out.length}, clone ${clone.out.length}`,
  `geometry/style diffs: ${problems.length}`,
  `text lines          : live ${liveText.length}, clone ${cloneText.length}; missing in clone ${missing.length}, extra in clone ${extra.length}`,
  `pixels different    : ${changed} of ${width * H} (${((changed / (width * H)) * 100).toFixed(3)}%)`,
  "",
  ...missing.map((l) => `MISSING TEXT: ${l}`),
  ...extra.map((l) => `EXTRA TEXT  : ${l}`),
  ...problems.slice(0, 60),
].join("\n");
fs.writeFileSync(path.join(outDir, `report-w${width}.txt`), report);
console.log(report);
