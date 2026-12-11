// Generates labelled placeholder images into public/images. Run: node scripts/make-placeholders.mjs
// Replace any file with a real photo of the same name/size (or update the path in the data files).
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

mkdirSync('public/images', { recursive: true });
const hues = ['#8a3b2a', '#a8672a', '#5d6b3a', '#3f5a63', '#7a4a63', '#6b5a3a'];

function svg(name, w, h, label, i) {
  const c = hues[i % hues.length];
  const fs = Math.round(w / 22);
  writeFileSync(`public/images/${name}.svg`,
`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
<rect width="100%" height="100%" fill="${c}"/>
<rect x="${w*0.04}" y="${h*0.06}" width="${w*0.92}" height="${h*0.88}" fill="none" stroke="#faf3e6" stroke-opacity=".5" stroke-width="3" stroke-dasharray="14 10"/>
<text x="50%" y="48%" text-anchor="middle" font-family="sans-serif" font-size="${fs}" fill="#faf3e6">[REPLACE: ${label}]</text>
<text x="50%" y="58%" text-anchor="middle" font-family="sans-serif" font-size="${Math.round(fs*0.7)}" fill="#faf3e6" fill-opacity=".8">${w} x ${h}</text>
</svg>`);
}

svg('hero', 1920, 1080, 'hero photo', 0);
for (let i = 1; i <= 5; i++) svg(`dish-${i}`, 800, 600, `dish photo ${i}`, i);
for (let i = 1; i <= 12; i++) svg(`gallery-${i}`, 800, 600, `gallery photo ${i}`, i + 2);
for (let i = 1; i <= 2; i++) svg(`team-${i}`, 600, 600, `team photo ${i}`, i + 3);
svg('logo-placeholder', 400, 120, 'logo', 1);

// 1200x630 solid PNG for Open Graph (social sites do not accept SVG)
function png(w, h, [r, g, b]) {
  const crc = (buf) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    let x = 0xffffffff; for (const byte of buf) x = t[(x ^ byte) & 255] ^ (x >>> 8); return (x ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const row = Buffer.concat([Buffer.from([0]), Buffer.from(Array.from({ length: w }, () => [r, g, b]).flat())]);
  const raw = Buffer.concat(Array.from({ length: h }, () => row));
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
writeFileSync('public/images/og.png', png(1200, 630, [0x1f, 0x1b, 0x18])); // [REPLACE: branded 1200x630 share image]
console.log('placeholders written');
