// Captures a page in headless Chrome: full-page screenshot, rendered DOM,
// and every network response body (saved under <outDir>/assets by host/path).
// Usage: node tools/capture.mjs <url> <outDir> [width]
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import path from "node:path";

const [url, outDir, widthArg] = process.argv.slice(2);
const width = Number(widthArg || 1440);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
fs.mkdirSync(path.join(outDir, "assets"), { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: process.env.HEADLESS === "1",
  args: ["--hide-scrollbars", `--window-size=${width},1000`],
  defaultViewport: { width, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const manifest = [];
const pending = [];
page.on("response", (res) => {
  pending.push(
    (async () => {
      const u = res.url();
      if (u.startsWith("data:")) return;
      const entry = {
        url: u,
        status: res.status(),
        type: res.headers()["content-type"] || "",
        resourceType: res.request().resourceType(),
      };
      try {
        const buf = await res.buffer();
        const p = new URL(u);
        let rel = p.hostname + p.pathname;
        if (rel.endsWith("/")) rel += "index.html";
        rel = rel.replace(/[<>:"|?*]/g, "_");
        const file = path.join(outDir, "assets", rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, buf);
        entry.file = rel;
        entry.size = buf.length;
      } catch (e) {
        entry.error = String(e.message || e);
      }
      manifest.push(entry);
    })()
  );
});

await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
// If the site shows a browser-check interstitial, wait for it to clear by itself.
for (let i = 0; i < 30 && /just a moment/i.test(await page.title()); i++) {
  await new Promise((r) => setTimeout(r, 2000));
}
await page.waitForNetworkIdle({ idleTime: 1000, timeout: 60000 }).catch(() => {});
// Scroll through the page to trigger lazy-loaded images and waypoints.
await page.evaluate(async () => {
  const step = 400;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  window.scrollTo(0, 0);
});
await new Promise((r) => setTimeout(r, 3000));
await Promise.allSettled(pending);

const tag = `w${width}`;
fs.writeFileSync(path.join(outDir, `rendered-${tag}.html`), await page.content());
await page.screenshot({ path: path.join(outDir, `full-${tag}.png`), fullPage: true });
await page.screenshot({ path: path.join(outDir, `fold-${tag}.png`) });
const metrics = await page.evaluate(() => ({
  height: document.documentElement.scrollHeight,
  title: document.title,
  fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`),
}));
fs.writeFileSync(path.join(outDir, `manifest-${tag}.json`), JSON.stringify({ metrics, manifest }, null, 2));
console.log(JSON.stringify(metrics, null, 2));
console.log("responses:", manifest.length);
await browser.close();
