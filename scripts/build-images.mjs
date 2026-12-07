/**
 * Image pipeline: converts the source photography in assets-src/ into the
 * responsive WebP sets served from public/images/.
 *
 * Asset tooling only — not part of the site build. Run: bun add -d sharp
 */
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';

await mkdir('public/images', { recursive: true });

const jobs = [
  ['k-hero.jpg', 'hero', [1600, 1100, 700], 80],
  ['c-kitchens.jpg', 'collection-kitchens', [900, 600], 80],
  ['c-wardrobes.jpg', 'collection-wardrobes', [900, 600], 80],
  ['d-wood.jpg', 'detail-wood', [720, 460], 78],
  ['d-hardware.jpg', 'detail-hardware', [720, 460], 78],
  ['d-storage.jpg', 'detail-storage', [720, 460], 78],
];

let total = 0;
for (const [src, base, widths, quality] of jobs) {
  for (const w of widths) {
    const out = `public/images/${base}-${w}.webp`;
    const info = await sharp(`assets-src/${src}`)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(out);
    const size = (await stat(out)).size;
    total += size;
    console.log(`${out}  ${info.width}x${info.height}  ${(size / 1024).toFixed(1)} kB`);
  }
}
console.log('total', (total / 1024).toFixed(1), 'kB');
