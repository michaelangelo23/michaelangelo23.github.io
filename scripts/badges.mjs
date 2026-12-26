// scripts/badges.mjs : saves the Credly badge images once, at twice the size the page shows them.
//   npm install --no-save sharp
//   npx tsx scripts/badges.mjs
// Run it again only after you add a badge to src/data/profile.ts. The page itself never talks to Credly.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { certificates } from '../src/data/profile.ts';

const from = process.argv[2] ?? 'https://images.credly.com/images/';
const to = 'src/assets/badges/';

await mkdir(to, { recursive: true });
for (const { title, badge } of certificates) {
  if (!badge) continue;
  const res = await fetch(from + badge.image);
  if (!res.ok) throw new Error(`${title}: ${res.status} from ${res.url}`);
  const { size } = await sharp(Buffer.from(await res.arrayBuffer()))
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 86 })
    .toFile(`${to}${badge.name}.webp`);
  console.log(`${badge.name}.webp  ${(size / 1024).toFixed(1)} kB  ${title}`);
}
