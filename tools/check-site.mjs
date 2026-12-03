// Whole-site checks for the migrated content:
//  1. every local asset a page references exists under /public
//  2. every internal link points at a known page, redirect or file
//  3. (with a base URL) every page is served with HTTP 200 and its text
//     matches the text of the migrated content
// Usage: node tools/check-site.mjs [http://localhost:3000]
import fs from "node:fs";
import path from "node:path";

const base = process.argv[2];
const ROOT = path.resolve(".");
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "content/index.json"), "utf8"));
const redirects = JSON.parse(fs.readFileSync(path.join(ROOT, "content/redirects.json"), "utf8"));
const routes = new Set(["/", ...Object.keys(index)]);
const known = (p) => routes.has(p) || p in redirects;
const inPublic = (p) => fs.existsSync(path.join(ROOT, "public", decodeURIComponent(p)));

const text = (html) =>
  html
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/[\s\u00a0\u2028]+/g, " ")
    .trim();

const missingAssets = new Map();
const brokenLinks = new Map();
const note = (map, key, page) => map.set(key, [...(map.get(key) || []), page]);

for (const [route, entry] of Object.entries(index)) {
  const page = JSON.parse(fs.readFileSync(path.join(ROOT, "content/pages", entry.file), "utf8"));
  for (const m of page.html.matchAll(/(?:src|href|data-src|data-bg|data-thumb|poster)\s*=\s*["']([^"']+)["']/gi)) {
    const url = m[1].trim();
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    const p = url.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    if (/^\/(media|images|stylesheets|javascripts|system|assets|uploads|files|fonts)\//.test(p)) {
      if (!inPublic(p)) note(missingAssets, p, route);
    } else if (!known(p) && !inPublic(p)) {
      note(brokenLinks, p, route);
    }
  }
  for (const m of page.html.matchAll(/srcset\s*=\s*["']([^"']+)["']/gi)) {
    for (const part of m[1].split(",")) {
      const p = part.trim().split(/\s+/)[0];
      if (p.startsWith("/") && !inPublic(p)) note(missingAssets, p, route);
    }
  }
  for (const m of page.html.matchAll(/url\(\s*['"]?(\/[^'")]+)['"]?\s*\)/g)) {
    if (!inPublic(m[1].split(/[?#]/)[0])) note(missingAssets, m[1], route);
  }
}

console.log(`pages: ${routes.size} (including the homepage); redirects: ${Object.keys(redirects).length}`);
console.log(`missing local assets: ${missingAssets.size}`);
for (const [a, pages] of [...missingAssets].slice(0, 40)) console.log(`  ${a}  <- ${pages[0]}${pages.length > 1 ? ` (+${pages.length - 1})` : ""}`);
console.log(`internal links to pages that do not exist: ${brokenLinks.size}`);
for (const [a, pages] of [...brokenLinks].slice(0, 60)) console.log(`  ${a}  <- ${pages[0]}${pages.length > 1 ? ` (+${pages.length - 1})` : ""}`);

if (base) {
  let ok = 0;
  const bad = [];
  const textMismatch = [];
  const list = Object.entries(index);
  let cursor = 0;
  async function worker() {
    while (cursor < list.length) {
      const [route, entry] = list[cursor++];
      try {
        const res = await fetch(base + encodeURI(route));
        const html = await res.text();
        if (res.status !== 200) {
          bad.push(`${res.status} ${route}`);
          continue;
        }
        ok++;
        const page = JSON.parse(fs.readFileSync(path.join(ROOT, "content/pages", entry.file), "utf8"));
        const want = text(page.html);
        if (!text(html).includes(want)) textMismatch.push(route);
      } catch (e) {
        bad.push(`ERR ${route} ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  const home = await fetch(base + "/");
  console.log(`served: ${ok + (home.status === 200 ? 1 : 0)} of ${routes.size} pages returned 200`);
  for (const b of bad.slice(0, 40)) console.log(`  ${b}`);
  console.log(`pages whose served text differs from the migrated content: ${textMismatch.length}`);
  for (const r of textMismatch.slice(0, 40)) console.log(`  ${r}`);
}
