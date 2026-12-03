// Turns the crawled pages of the old site into content files for this app.
//
// Every old page shares the same header and footer, so a page reduces to:
// its metadata, its <body> id/class, and the main content between the two.
// This script extracts that into content/pages/*.json, rewrites asset URLs
// to local paths, decodes obfuscated e-mail addresses, and (with --assets)
// downloads every referenced image, document, stylesheet and script.
//
// Usage: node tools/build-content.mjs <crawlDir> [--assets]
import fs from "node:fs";
import path from "node:path";

const [crawlDir, ...flags] = process.argv.slice(2);
const WITH_ASSETS = flags.includes("--assets");
const ROOT = path.resolve(".");
const OUT = path.join(ROOT, "content", "pages");
const PUBLIC = path.join(ROOT, "public");
const SITE = "https://www.aiu.edu.kw";
const S3 = "s3.amazonaws.com/hoth.bizango";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36";

const index = JSON.parse(fs.readFileSync(path.join(crawlDir, "index.json"), "utf8"));
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, "\u00a0");

/** Cloudflare e-mail obfuscation: first byte is the XOR key for the rest. */
function decodeCfEmail(hex) {
  const key = parseInt(hex.slice(0, 2), 16);
  let out = "";
  for (let i = 2; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return decodeURIComponent(escape(out));
}
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** `/news?p=3` -> `/news/page/3`, since query strings cannot be pre-rendered. */
export const routeFor = (key) => key.replace(/^(.*)\?p=(\d+)$/, (_, p, n) => `${p === "/" ? "" : p}/page/${n}`);

const assets = new Map(); // local path under /public -> source URL
function localAsset(url) {
  // S3-hosted CMS uploads
  let m = url.match(new RegExp(`^https?://${S3.replace(/\./g, "\\.")}/(images|assets)/(.+)$`));
  if (m) {
    const rel = `/media/${m[1] === "assets" ? "assets/" : ""}${m[2].split(/[?#]/)[0]}`;
    assets.set(decodeURIComponent(rel), url.split("#")[0]);
    return rel;
  }
  // Files served by the old site itself
  m = url.match(/^(?:https?:\/\/(?:www\.)?aiu\.edu\.kw)?(\/(?:images|stylesheets|javascripts|system|assets|uploads|files|fonts)\/[^?#]+)(\?[^#]*)?/);
  if (m) {
    assets.set(decodeURIComponent(m[1]), SITE + m[1] + (m[2] || ""));
    return m[1];
  }
  return null;
}

function rewrite(html) {
  // E-mail addresses
  html = html
    .replace(/<a\b([^>]*?)href="\/cdn-cgi\/l\/email-protection#([0-9a-f]+)"/gi, (_, pre, hex) => `<a${pre}href="mailto:${escapeHtml(decodeCfEmail(hex))}"`)
    .replace(/<(span|a)\b[^>]*class="__cf_email__"[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/\1>/gi, (_, tag, hex) => escapeHtml(decodeCfEmail(hex)))
    .replace(/<script[^>]*email-decode\.min\.js[^>]*><\/script>/gi, "");

  // Third-party tags that are not carried over
  html = html
    .replace(/<script[^>]*src="https?:\/\/w\.sharethis\.com[^"]*"[^>]*><\/script>/gi, "")
    .replace(/<script[^>]*src="https?:\/\/static\.cloudflareinsights\.com[^"]*"[^>]*><\/script>/gi, "");

  // Asset URLs in attributes, srcset lists and CSS url()
  html = html.replace(/https?:\/\/s3\.amazonaws\.com\/hoth\.bizango\/(?:images|assets)\/[^"'\s)<>,]+/g, (u) => localAsset(u) ?? u);
  html = html.replace(
    /((?:src|href|data-src|data-bg|data-thumb|poster|data-video|data-image-src)\s*=\s*["'])([^"']+)(["'])/gi,
    (all, pre, url, post) => {
      const local = localAsset(url);
      if (local) return pre + local + post;
      // Internal links: absolute -> relative, pagination -> path
      let u = url.replace(/^https?:\/\/(?:www\.)?aiu\.edu\.kw(?=\/|$)/i, "") || "/";
      if (u !== url || u.startsWith("/")) {
        u = u.replace(/^([^?#]*)\?p=(\d+)(?=$|#)/, (_, p, n) => `${p.replace(/\/$/, "")}/page/${n}`);
        return pre + u + post;
      }
      return all;
    }
  );
  html = html.replace(/url\(\s*(['"]?)(\/(?:images|stylesheets|system|assets|uploads)\/[^'")]+)\1\s*\)/g, (all, q, url) => {
    const local = localAsset(url);
    return local ? `url(${q}${local}${q})` : all;
  });
  return html;
}

// Libraries every migrated page expects (loaded by components/SiteHead.tsx).
for (const p of [
  "/javascripts/jquery-1.11.0.min.js",
  "/javascripts/jquery.simplemodal.1.4.4.min.js",
  "/javascripts/jquery-ui-1.10.3.custom.min.js",
  "/javascripts/au2/jquery.lettering.min.js",
  "/javascripts/jquery.waypoints.min.js",
  "/javascripts/lazyload+io-polyfill.min.js",
]) localAsset(p);

const pages = {};
const skipped = [];
const redirects = {}; // old URL that only forwarded elsewhere -> its target
for (const [key, entry] of Object.entries(index)) {
  if (!entry.file || key === "/") continue;
  if (entry.redirectedTo && entry.redirectedTo !== key) {
    redirects[routeFor(key)] = routeFor(entry.redirectedTo);
    continue;
  }
  const raw = fs.readFileSync(path.join(crawlDir, "pages", entry.file), "utf8");
  const start = raw.indexOf('<div class="cta">');
  const end = raw.indexOf('<div id="top_foot">');
  if (start < 0 || end < 0) {
    skipped.push([key, "does not use the standard page frame"]);
    continue;
  }
  const head = raw.slice(0, raw.indexOf("<body"));
  const bodyTag = raw.match(/<body([^>]*)>/)[1];
  const tail = raw.slice(end);
  const meta = (name) => {
    const m = head.match(new RegExp(`<meta[^>]*(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, "i"));
    return m ? decodeEntities(m[1]).trim() : undefined;
  };
  const route = routeFor(key);
  const page = {
    path: route,
    sourcePath: key,
    title: decodeEntities((head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").trim()),
    description: meta("description"),
    keywords: meta("keywords"),
    ogImage: meta("og:image") && (localAsset(meta("og:image")) ?? meta("og:image")),
    bodyId: bodyTag.match(/\bid="([^"]*)"/)?.[1] || "",
    bodyClass: (bodyTag.match(/\bclass="([^"]*)"/)?.[1] || "").trim().split(/\s+/).join(" "),
    // The old footer script marks one main-menu entry as current.
    currentNav: tail.match(/\$\(\s*["']#(nav_[\w-]+)["']\s*\)\.addClass\(\s*["']current["']\s*\)/)?.[1],
    html: rewrite(raw.slice(start, end)),
  };
  const file = (route.replace(/^\//, "").replace(/[^\w.-]+/g, "__") || "index") + ".json";
  pages[route] = { file, title: page.title };
  fs.writeFileSync(path.join(OUT, file), JSON.stringify(page, null, 1));
}
fs.writeFileSync(path.join(ROOT, "content", "index.json"), JSON.stringify(pages, null, 1));
fs.writeFileSync(path.join(ROOT, "content", "assets.json"), JSON.stringify(Object.fromEntries([...assets].sort()), null, 1));
fs.writeFileSync(path.join(ROOT, "content", "redirects.json"), JSON.stringify(redirects, null, 1));
console.log(`redirects recorded: ${Object.keys(redirects).length}`);
console.log(`pages written: ${Object.keys(pages).length}; skipped: ${skipped.length}; assets referenced: ${assets.size}`);
for (const [k, why] of skipped) console.log(`  skipped ${k}: ${why}`);

if (WITH_ASSETS) {
  let done = 0, failed = 0, bytes = 0, present = 0;
  const failures = [];
  const todo = [...assets].filter(([rel]) => {
    const exists = fs.existsSync(path.join(PUBLIC, rel));
    if (exists) present++;
    return !exists;
  });
  console.log(`assets: ${present} already present, ${todo.length} to download`);
  let cursor = 0;
  async function worker() {
    while (cursor < todo.length) {
      const [rel, url] = todo[cursor++];
      try {
        const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "*/*" } });
        if (!res.ok) throw new Error(String(res.status));
        const buf = Buffer.from(await res.arrayBuffer());
        const file = path.join(PUBLIC, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, buf);
        bytes += buf.length;
        done++;
      } catch (e) {
        failed++;
        failures.push(`${e.message} ${url}`);
      }
      if ((done + failed) % 100 === 0) console.log(`  ${done + failed}/${todo.length} (${(bytes / 1048576).toFixed(0)} MB)`);
      await new Promise((r) => setTimeout(r, 60));
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  console.log(`assets downloaded: ${done} (${(bytes / 1048576).toFixed(1)} MB), failed: ${failed}`);
  fs.writeFileSync(path.join(ROOT, "content", "asset-failures.txt"), failures.join("\n"));
}
