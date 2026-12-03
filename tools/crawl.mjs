// Migration crawler: downloads the HTML of every page of the old AIU site.
// Starts from the sitemap and the homepage, follows internal links, and
// throttles itself (one request at a time, with a pause) to stay light.
// Resumable: pages already saved are read from disk instead of re-fetched.
// Usage: node tools/crawl.mjs <outDir> [maxPages]
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const [outDir, maxArg] = process.argv.slice(2);
const MAX = Number(maxArg || 3000);
const ORIGIN = "https://www.aiu.edu.kw";
const HOSTS = new Set(["www.aiu.edu.kw", "aiu.edu.kw"]);
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36";
const DELAY_MS = 350;
const FILE_EXT = /\.(pdf|jpe?g|png|gif|webp|svg|ico|css|js|mp4|mov|zip|docx?|xlsx?|pptx?|xml|txt|ics|woff2?|ttf)$/i;

const pagesDir = path.join(outDir, "pages");
fs.mkdirSync(pagesDir, { recursive: true });
const indexFile = path.join(outDir, "index.json");
const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : {};

/** Canonical key for a URL: path + query, no trailing slash, no fragment. */
function normalize(href, base) {
  let u;
  try {
    u = new URL(href, base);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol) || !HOSTS.has(u.hostname)) return null;
  if (FILE_EXT.test(u.pathname)) return null;
  if (/^\/(cdn-cgi|admin|login|logout|search|users?)(\/|$)/.test(u.pathname)) return null;
  let p = u.pathname.replace(/\/+$/, "") || "/";
  // Keep only the pagination parameter; everything else is tracking noise.
  const page = u.searchParams.get("p");
  return page ? `${p}?p=${page}` : p;
}

const queue = [];
const seen = new Set();
const enqueue = (key, from) => {
  if (!key || seen.has(key)) return;
  seen.add(key);
  queue.push({ key, from });
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Pages are fetched with curl: the site's CDN serves it normally, whereas it
// answers Node's built-in fetch with a browser challenge.
const tmpFile = path.join(outDir, ".response.tmp");
async function get(url) {
  const meta = execFileSync(
    "curl",
    ["-sSL", "--max-time", "60", "-A", UA, "-H", "Accept: text/html,*/*", "-o", tmpFile,
     "-w", "%{http_code}\n%{url_effective}\n%{content_type}", url],
    { encoding: "utf8" }
  ).split("\n");
  return { status: Number(meta[0]), finalUrl: meta[1], type: meta[2] || "", body: fs.readFileSync(tmpFile, "utf8") };
}

// Seeds
enqueue("/", "seed");
try {
  const sm = await get(`${ORIGIN}/sitemap.xml`);
  for (const m of sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)) enqueue(normalize(m[1].trim(), ORIGIN), "sitemap");
} catch (e) {
  console.log("sitemap unavailable:", e.message);
}

let fetched = 0;
let blocked = 0;
while (queue.length && Object.keys(index).length < MAX) {
  const { key, from } = queue.shift();
  let entry = index[key];
  let html;
  if (entry?.file && fs.existsSync(path.join(pagesDir, entry.file))) {
    html = fs.readFileSync(path.join(pagesDir, entry.file), "utf8");
  } else if (entry && !entry.file) {
    continue; // known failure or redirect; not retried on resume
  } else {
    await sleep(DELAY_MS);
    let res;
    try {
      res = await get(ORIGIN + key);
    } catch (e) {
      index[key] = { status: 0, error: String(e.message), from };
      continue;
    }
    fetched++;
    if (/<title>\s*Just a moment/i.test(res.body) || res.status === 403 || res.status === 429) {
      blocked++;
      console.log(`blocked (${res.status}) at ${key}`);
      if (blocked >= 3) {
        console.log("Stopping: the site is refusing requests.");
        break;
      }
      seen.delete(key);
      await sleep(15000);
      continue;
    }
    const finalKey = normalize(res.finalUrl, ORIGIN);
    entry = { status: res.status, from };
    if (finalKey && finalKey !== key) entry.redirectedTo = finalKey;
    if (res.status === 200 && /html/.test(res.type)) {
      entry.file = crypto.createHash("sha1").update(key).digest("hex").slice(0, 16) + ".html";
      entry.title = (res.body.match(/<title>([^<]*)<\/title>/i)?.[1] || "").trim();
      entry.bytes = res.body.length;
      fs.writeFileSync(path.join(pagesDir, entry.file), res.body);
      html = res.body;
    }
    index[key] = entry;
    if (fetched % 25 === 0) {
      fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
      console.log(`fetched ${fetched}, known ${Object.keys(index).length}, queued ${queue.length}`);
    }
  }
  if (!html) continue;
  for (const m of html.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"'#]+)[^"']*["']/gi)) {
    enqueue(normalize(m[1].trim(), ORIGIN + key), key);
  }
}

fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
const entries = Object.values(index);
console.log(
  `done: ${entries.filter((e) => e.file).length} pages saved, ${entries.filter((e) => !e.file).length} other responses, ${queue.length} still queued`
);
