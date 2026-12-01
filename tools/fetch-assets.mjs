// Mirrors the static assets the AIU homepage depends on into /public,
// keeping the original URL paths so the original stylesheets work unchanged.
// S3-hosted CMS images are stored under /public/media/<id>/<file>.
// Usage: node tools/fetch-assets.mjs
import fs from "node:fs";
import path from "node:path";

const SITE = "https://www.aiu.edu.kw";
const S3 = "https://s3.amazonaws.com/hoth.bizango/images";
const PUBLIC = path.resolve("public");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36";

const sitePaths = new Set([
  "/stylesheets/blocks/defaults.css",
  "/stylesheets/au2/site.css",
  "/stylesheets/blocks/slick.css",
  "/images/sites/au2/favicon.png",
  "/images/sites/au2/aiu-logo-footer.png",
  "/images/sites/au2/aiu-footer.png",
  "/images/sites/au2/twitt.png",
  "/images/sites/au2/insta.png",
  "/images/sites/au2/aiu-snapchat.png",
  "/images/sites/au2/webp/AIC-hero2_feature.jpg.webp",
  "/images/sites/au2/webp/Auditorium.png.webp",
  "/images/sites/au2/webp/Students_on_Stairs_SC.png.webp",
  "/images/sites/au2/webp/_FJ18931_Landscape_Students_In_grass_outside_Student_Center-2_teaser.jpg.webp",
  "/images/sites/au2/webp/formbg_feature.jpg.webp",
  "/images/sites/au2/webp/soccer_teaser.jpg.webp",
  "/images/sites/au2/webp/student_center.png.webp",
]);

const s3Paths = [
  "722133/bg_feature.png",
  "722175/school_home.png",
  "722182/globe_feature.png",
  "722189/student_home.png",
  "729244/AIU-logo-overimage_home.png",
  "723939/AIC-hero2_thumb.jpg",
  ...["723953/AIC-hero4", "723960/AIC-hero5", "723967/AIC-hero3"].flatMap((p) =>
    ["feature", "home", "teaser", "thumb"].map((v) => `${p}_${v}.jpg`)
  ),
  "813170/Screenshot_2026-12-01_at_2.36.06_PM_sidebar.png",
  "813163/PHOTO-2026-11-26-08-43-55_sidebar.jpg",
  "812771/Blog_Images__sidebar.png",
  "812702/IMG_7318_sidebar.jpeg",
];

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "*/*" } });
  if (!res.ok) throw new Error(`${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function save(url, rel) {
  const file = path.join(PUBLIC, rel);
  try {
    const buf = await get(url);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, buf);
    console.log("ok  ", String(buf.length).padStart(8), rel);
    return buf;
  } catch (e) {
    console.log("FAIL", e.message.padStart(8), url);
    return null;
  }
}

// 1. Stylesheets first, then everything they reference through url().
for (const p of [...sitePaths].filter((p) => p.endsWith(".css"))) {
  const buf = await save(SITE + p, p);
  if (!buf) continue;
  for (const m of buf.toString("utf8").matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const ref = m[1].trim();
    if (/^(data:|https?:|%23|#)/.test(ref)) continue;
    const abs = new URL(ref, SITE + p);
    sitePaths.add(abs.pathname);
  }
}
for (const p of [...sitePaths].filter((p) => !p.endsWith(".css"))) await save(SITE + p, p);
for (const p of s3Paths) await save(`${S3}/${p}`, `media/${p}`);
