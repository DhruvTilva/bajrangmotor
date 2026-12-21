// Builds the favicon set and the social-share image into public/.
//   node scripts/make-icons.mjs
// Sources: public/favicon.svg (brand mark on its dark tile) and the real garage photo.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const svg = await readFile('public/favicon.svg');
const png = (size) => sharp(svg, { density: Math.ceil((72 * size) / 64) * 2 }).resize(size, size).png().toBuffer();

// favicon.ico: an ICO container holding 16, 32 and 48 px PNGs.
async function ico(sizes) {
  const images = await Promise.all(sizes.map(png));
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((size, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e);
    header.writeUInt8(size >= 256 ? 0 : size, e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(images[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += images[i].length;
  });
  return Buffer.concat([header, ...images]);
}

await writeFile('public/favicon.ico', await ico([16, 32, 48]));
await writeFile('public/favicon-32.png', await png(32));
await writeFile('public/apple-touch-icon.png', await png(180));
await writeFile('public/icon-192.png', await png(192));
await writeFile('public/icon-512.png', await png(512));

// Open Graph / Twitter card: 1200 × 630 crop of the real garage front.
await sharp('public/media/garage-front.webp')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og-image.jpg');

// Per-page share images (1200 × 630) from the real workshop photos.
const { mkdir } = await import('node:fs/promises');
await mkdir('public/og', { recursive: true });
const crops = {
  'wheel-alignment': ['public/media/alignment-rig.webp', 'centre'],
  'wheel-balancing': ['public/media/tyre-bay.webp', 'centre'],
  tyres: ['public/media/machine-line.webp', 'centre'],
  'car-repair': ['public/media/engine-bay.webp', 'centre'],
  'oil-change': ['public/media/repair-bay.webp', 'centre'],
};
for (const [name, [src, position]] of Object.entries(crops))
  await sharp(src).resize(1200, 630, { fit: 'cover', position }).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/og/${name}.jpg`);

console.log('Icons and share images written to public/');
