/**
 * Generates the PWA icons from the master logo:
 *   ../Logo/iPray Logo.png  →  public/*.png
 * Run once, or after the logo changes:  npm run icons
 *
 * The logo file is never changed. It is an amber tile with rounded corners on
 * a white square, with no transparency, so two things are done to the COPIES:
 *
 *  - The white outside the tile is made transparent (a flood fill from the
 *    four corners through near-white pixels, then the edge pulled in by a
 *    couple of pixels so no white rim is left). Without this the icon would
 *    sit on a white square on a dark home screen.
 *  - Where an icon must fill its whole square (the maskable icon, which the
 *    phone crops to its own shape, and the iPhone icon, which has no
 *    transparency), the tile is placed on a field of the tile's own amber.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', 'Logo', 'iPray Logo.png');
const out = (name) => join(here, '..', 'public', name);

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// 1. Flood fill from the corners through near-white pixels.
const nearWhite = (i) => data[i] >= 238 && data[i + 1] >= 238 && data[i + 2] >= 238;
const outside = new Uint8Array(W * H);
const stack = [0, W - 1, (H - 1) * W, H * W - 1];
while (stack.length) {
  const p = stack.pop();
  if (outside[p] || !nearWhite(p * 4)) continue;
  outside[p] = 1;
  const x = p % W;
  const y = (p - x) / W;
  if (x > 0) stack.push(p - 1);
  if (x < W - 1) stack.push(p + 1);
  if (y > 0) stack.push(p - W);
  if (y < H - 1) stack.push(p + W);
}

// 2. Pull the edge in: anything within R pixels of the outside goes too, so
//    the anti-aliased rim (white blended into amber) does not survive.
const R = 3;
const mask = Buffer.alloc(W * H, 255);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    let gone = false;
    for (let dy = -R; dy <= R && !gone; dy++) {
      const yy = y + dy;
      if (yy < 0 || yy >= H) { gone = true; break; }
      for (let dx = -R; dx <= R; dx++) {
        const xx = x + dx;
        if (xx < 0 || xx >= W || outside[yy * W + xx]) { gone = true; break; }
      }
    }
    if (gone) mask[y * W + x] = 0;
  }
}
// A light blur so the new edge is smooth, not stepped.
const alpha = await sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(1.2).raw().toBuffer();
for (let p = 0; p < W * H; p++) data[p * 4 + 3] = alpha[p];

const tile = sharp(data, { raw: { width: W, height: H, channels: 4 } }).png();
const tilePng = await tile.toBuffer();

// The tile's own amber, sampled at the middle of its left edge (inside the rim).
const sample = (x, y) => {
  const i = (y * W + x) * 4;
  return { r: data[i], g: data[i + 1], b: data[i + 2] };
};
const amber = sample(Math.round(W * 0.03), H >> 1);
const field = (size) => sharp({ create: { width: size, height: size, channels: 4, background: { ...amber, alpha: 1 } } });

// Transparent-corner icons: Android, desktop, the browser tab.
await sharp(tilePng).resize(512, 512).png().toFile(out('pwa-512.png'));
await sharp(tilePng).resize(192, 192).png().toFile(out('pwa-192.png'));
await sharp(tilePng).resize(64, 64).png().toFile(out('favicon.png'));

// iPhone / iPad: no transparency there, and iOS rounds the corners itself.
const full180 = await sharp(tilePng).resize(180, 180).png().toBuffer();
await field(180).composite([{ input: full180 }]).png().toFile(out('apple-touch-icon.png'));

// Maskable: the tile inside the 80% safe zone, the amber field out to the edge.
const inner = await sharp(tilePng).resize(420, 420).png().toBuffer();
await field(512).composite([{ input: inner, gravity: 'center' }]).png().toFile(out('maskable-512.png'));

// The logo as the app itself shows it (splash, header, install card).
await sharp(tilePng).resize(256, 256).png().toFile(out('logo-256.png'));

console.log(`Icons written to public/ (tile amber sampled as rgb(${amber.r}, ${amber.g}, ${amber.b}))`);
