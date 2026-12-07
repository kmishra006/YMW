/**
 * Brand asset pipeline for Yash Modular World.
 *
 * Asset tooling only — not part of the site build. Run: bun add -d sharp
 * Source of truth: brand/ymw-logo-original.webp (the file supplied by the client,
 * copied byte-for-byte and never modified).
 *
 * This script only performs technical preparation, as permitted by the brand brief:
 * background removal to transparency, proportional resizing and margin trimming.
 * It never recolours, redraws, stretches or filters the logo.
 *
 * Outputs:
 *   public/brand/ymw-logo.png          transparent, trimmed lockup (nav / footer)
 *   public/brand/ymw-logo@2x.png       retina copy
 *   public/brand/ymw-mark.png          the flower mark only, used as favicon
 *   public/brand/favicon-64.png
 *   public/brand/apple-touch-icon.png
 *   public/brand/og-image.jpg          1200x630 social preview
 *   brand/palette.json                 sampled colours for the design tokens
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'brand/ymw-logo-original.webp';
const OUT = 'public/brand';

await mkdir(OUT, { recursive: true });

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;

/* ---------------------------------------------------------------- palette */
const corners = [
  [2, 2],
  [W - 3, 2],
  [2, H - 3],
  [W - 3, H - 3],
].map(([x, y]) => {
  const i = (y * W + x) * C;
  return [data[i], data[i + 1], data[i + 2]];
});
const bg = [0, 1, 2].map((k) =>
  Math.round(corners.reduce((sum, c) => sum + c[k], 0) / corners.length),
);

const dist = (i, target) =>
  Math.max(
    Math.abs(data[i] - target[0]),
    Math.abs(data[i + 1] - target[1]),
    Math.abs(data[i + 2] - target[2]),
  );

/* --------------------------------------------------------- transparent bg */
// Flood fill from the border so enclosed light areas inside the artwork survive.
const TOL = 26;
const bgMask = new Uint8Array(W * H);
const queue = new Int32Array(W * H);
let qh = 0;
let qt = 0;

const seed = (x, y) => {
  const p = y * W + x;
  if (bgMask[p]) return;
  if (dist(p * C, bg) > TOL) return;
  bgMask[p] = 1;
  queue[qt++] = p;
};

for (let x = 0; x < W; x++) {
  seed(x, 0);
  seed(x, H - 1);
}
for (let y = 0; y < H; y++) {
  seed(0, y);
  seed(W - 1, y);
}

while (qh < qt) {
  const p = queue[qh++];
  const x = p % W;
  const y = (p / W) | 0;
  if (x > 0) seed(x - 1, y);
  if (x < W - 1) seed(x + 1, y);
  if (y > 0) seed(x, y - 1);
  if (y < H - 1) seed(x, y + 1);
}

const rgba = Buffer.alloc(W * H * 4);
let minX = W;
let minY = H;
let maxX = 0;
let maxY = 0;

for (let p = 0; p < W * H; p++) {
  const i = p * C;
  const o = p * 4;
  let r = data[i];
  let g = data[i + 1];
  let b = data[i + 2];

  if (bgMask[p]) {
    rgba[o + 3] = 0;
    continue;
  }

  // Feather anti-aliased edge pixels and remove the old grey backdrop from them.
  const d = dist(i, bg);
  let a = 1;
  if (d < 96) a = Math.min(1, Math.max(0, (d - 8) / 88));
  if (a > 0 && a < 1) {
    r = Math.min(255, Math.max(0, (r - bg[0] * (1 - a)) / a));
    g = Math.min(255, Math.max(0, (g - bg[1] * (1 - a)) / a));
    b = Math.min(255, Math.max(0, (b - bg[2] * (1 - a)) / a));
  }

  rgba[o] = Math.round(r);
  rgba[o + 1] = Math.round(g);
  rgba[o + 2] = Math.round(b);
  rgba[o + 3] = Math.round(a * 255);

  if (a > 0.12) {
    const x = p % W;
    const y = (p / W) | 0;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
}

const pad = 6;
const crop = {
  left: Math.max(0, minX - pad),
  top: Math.max(0, minY - pad),
  width: Math.min(W, maxX - minX + 1 + pad * 2),
  height: Math.min(H, maxY - minY + 1 + pad * 2),
};

const trimmed = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .extract(crop)
  .png()
  .toBuffer();

const logoMeta = await sharp(trimmed).metadata();
console.log('source', W, 'x', H, 'bg', bg, 'crop', crop, 'logo', logoMeta.width, 'x', logoMeta.height);

/* ------------------------------------------------------------ logo sizes */
// 320 px wide covers the largest on-screen use (footer, 68 px tall) at ~3.5x.
await sharp(trimmed).resize({ width: 320 }).png({ compressionLevel: 9 }).toFile(`${OUT}/ymw-logo.png`);

/* ------------------------------------------------------------------- mark */
// The flower is an existing element of the supplied logo, used unchanged.
// Locate it by saturation inside the left third of the lockup so the crop
// can never clip the wordmark.
const tri = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const TW = tri.info.width;
const TH = tri.info.height;
const TC = tri.info.channels;
let mx0 = TW;
let my0 = TH;
let mx1 = 0;
let my1 = 0;
for (let y = 0; y < Math.round(TH * 0.46); y++) {
  for (let x = 0; x < Math.round(TW * 0.35); x++) {
    const i = (y * TW + x) * TC;
    if (tri.data[i + 3] < 60) continue;
    const max = Math.max(tri.data[i], tri.data[i + 1], tri.data[i + 2]);
    const min = Math.min(tri.data[i], tri.data[i + 1], tri.data[i + 2]);
    if (max - min < 28) continue;
    if (x < mx0) mx0 = x;
    if (x > mx1) mx1 = x;
    if (y < my0) my0 = y;
    if (y > my1) my1 = y;
  }
}
const pad2 = 5;
const markCrop = {
  left: Math.max(0, mx0 - pad2),
  top: Math.max(0, my0 - pad2),
  width: Math.min(TW - mx0 + pad2, mx1 - mx0 + 1 + pad2 * 2),
  height: Math.min(TH - my0 + pad2, my1 - my0 + 1 + pad2 * 2),
};
console.log('mark crop', markCrop);
// Remove the neutral-black part of the "Y" that sits beside the flower; the
// flower itself is entirely saturated colour, so this cannot touch it.
const mc = await sharp(trimmed)
  .extract(markCrop)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
for (let p = 0; p < mc.info.width * mc.info.height; p++) {
  const i = p * 4;
  const max = Math.max(mc.data[i], mc.data[i + 1], mc.data[i + 2]);
  const min = Math.min(mc.data[i], mc.data[i + 1], mc.data[i + 2]);
  if (max < 190 && max - min < 30) mc.data[i + 3] = 0;
}
const mark = await sharp(mc.data, {
  raw: { width: mc.info.width, height: mc.info.height, channels: 4 },
})
  .trim({ threshold: 2 })
  .png()
  .toBuffer();
await sharp(mark).resize({ width: 200 }).png({ compressionLevel: 9 }).toFile(`${OUT}/ymw-mark.png`);
await sharp(mark).resize({ width: 64, height: 64, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${OUT}/favicon-64.png`);
await sharp(mark)
  .resize({ width: 132, height: 132, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({ top: 24, bottom: 24, left: 24, right: 24, background: '#F7F4EF' })
  .png()
  .toFile(`${OUT}/apple-touch-icon.png`);

/* --------------------------------------------------------------- OG image */
const ogLogo = await sharp(trimmed).resize({ width: 520 }).png().toBuffer();
const ogSvg = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#F7F4EF"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#C5B39D" stroke-width="1"/>
  <text x="600" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#5b4a3a" letter-spacing="1">MODULAR KITCHENS &amp; BESPOKE WARDROBES</text>
  <text x="600" y="596" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="17" fill="#795C45" letter-spacing="3">HYDERABAD</text>
</svg>`);
await sharp(ogSvg)
  .composite([{ input: ogLogo, left: Math.round((1200 - 520) / 2), top: 90 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT}/og-image.jpg`);

/* ---------------------------------------------------------------- palette */
const counts = new Map();
for (let p = 0; p < W * H; p++) {
  const i = p * C;
  if (bgMask[p]) continue;
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (Math.max(r, g, b) < 40) continue;
  const key = `${Math.round(r / 12) * 12},${Math.round(g / 12) * 12},${Math.round(b / 12) * 12}`;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}
const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 24);
const hex = (s) => '#' + s.split(',').map((n) => Number(n).toString(16).padStart(2, '0')).join('');
const palette = top.map(([key, count]) => ({ hex: hex(key), count }));
console.log(palette);
await writeFile('brand/palette.json', JSON.stringify({ background: bg, palette }, null, 2) + '\n');

/* ------------------------------------------------------------------ check */
// Two inspection sheets: the logo must read on both brand neutrals.
const sheet = async (bgColour, file) => {
  const sized = await sharp(trimmed).resize({ width: 520 }).png().toBuffer();
  await sharp({ create: { width: 700, height: 460, channels: 4, background: bgColour } })
    .composite([{ input: sized, left: 90, top: 60 }])
    .png()
    .toFile(file);
};
await sheet('#242424', 'brand/_check-dark.png');
await sheet('#F7F4EF', 'brand/_check-light.png');
