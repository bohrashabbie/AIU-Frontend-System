// Lists the vertical bands where two same-width screenshots differ,
// and optionally crops a band from the side-by-side sheet.
// Usage: node tools/diff-rows.mjs <a.png> <b.png> [cropOut.png y0 y1 sheet.png]
import fs from "node:fs";
import { PNG } from "pngjs";
const [a, b, cropOut, y0, y1, sheetFile] = process.argv.slice(2);
const A = PNG.sync.read(fs.readFileSync(a));
const B = PNG.sync.read(fs.readFileSync(b));
const H = Math.min(A.height, B.height);
const bands = [];
let start = -1;
let count = 0;
for (let y = 0; y < H; y++) {
  let rowDiff = 0;
  for (let x = 0; x < A.width; x++) {
    const i = (y * A.width + x) * 4;
    if (Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) > 48) rowDiff++;
  }
  if (rowDiff > 0) {
    if (start < 0) start = y;
    count += rowDiff;
  } else if (start >= 0 && y - start > 0) {
    bands.push([start, y - 1, count]);
    start = -1;
    count = 0;
  }
}
if (start >= 0) bands.push([start, H - 1, count]);
// merge bands closer than 12px
const merged = [];
for (const band of bands) {
  const last = merged[merged.length - 1];
  if (last && band[0] - last[1] < 12) {
    last[1] = band[1];
    last[2] += band[2];
  } else merged.push([...band]);
}
console.log(`heights: ${A.height} vs ${B.height}`);
for (const [s, e, c] of merged) console.log(`rows ${s}-${e}: ${c} differing pixels`);
if (cropOut) {
  const S = PNG.sync.read(fs.readFileSync(sheetFile));
  const top = Number(y0);
  const h = Math.min(Number(y1), S.height) - top;
  const out = new PNG({ width: S.width, height: h });
  PNG.bitblt(S, out, 0, top, S.width, h, 0, 0);
  fs.writeFileSync(cropOut, PNG.sync.write(out));
}
