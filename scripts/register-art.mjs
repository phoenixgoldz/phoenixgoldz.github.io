// Registers artwork in public/assets/images with src/images.json.
// Usage: drop official artwork into public/assets/images (WebP, AVIF-free JPG or PNG), then run `npm run art`.
// Files named <name>-small.<ext> (about 640 px wide) are used as the mobile version of <name>.
// The script only reads image headers; it never edits, resizes or crops artwork.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, extname, basename } from 'node:path';

const folder = fileURLToPath(new URL('../public/assets/images/', import.meta.url));
const registry = fileURLToPath(new URL('../src/images.json', import.meta.url));

export function dimensions(buffer) {
  if (buffer.toString('ascii', 1, 4) === 'PNG') return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buffer.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    if (chunk === 'VP8L') { const bits = buffer.readUInt32LE(21); return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 }; }
    if (chunk === 'VP8 ') return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) { offset++; continue; }
      const marker = buffer[offset + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      offset += 2 + buffer.readUInt16BE(offset + 2);
    }
  }
  return null;
}

const images = JSON.parse(readFileSync(registry, 'utf8'));
const files = readdirSync(folder).filter((file) => /\.(webp|png|jpe?g)$/i.test(file));
const added = [];
for (const file of files) {
  const ext = extname(file);
  const name = basename(file, ext);
  if (name.endsWith('-small') || name.startsWith('og-')) continue;
  const size = dimensions(readFileSync(join(folder, file)));
  if (!size) { console.warn(`Skipped ${file}: unreadable image header`); continue; }
  const smallFile = files.find((candidate) => basename(candidate, extname(candidate)) === `${name}-small`);
  const entry = { width: size.width, height: size.height };
  if (ext.toLowerCase() !== '.webp') entry.file = file;
  if (smallFile && (entry.file || extname(smallFile).toLowerCase() !== '.webp')) entry.small = smallFile;
  if (!smallFile && size.width > 800) entry.small = false;
  if (JSON.stringify(images[name]) !== JSON.stringify(entry)) added.push(name);
  images[name] = entry;
}
const sorted = Object.fromEntries(Object.keys(images).sort().map((key) => [key, images[key]]));
writeFileSync(registry, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(added.length ? `Registered: ${added.join(', ')}` : 'Artwork registry already up to date.');
