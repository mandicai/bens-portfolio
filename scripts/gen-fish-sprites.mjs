#!/usr/bin/env node
// Generates PNG fish sprites using only Node.js built-ins (no extra packages).
// Run: node scripts/gen-fish-sprites.mjs

import { deflateSync } from 'zlib';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '../src/assets/fish/sprites');
mkdirSync(OUT, { recursive: true });

// ===== PNG WRITER =====

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (const b of buf) crc = CRC_TABLE[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii');
  const dataBytes = Buffer.from(data);
  const len = Buffer.alloc(4);
  len.writeUInt32BE(dataBytes.length);
  const crcInput = Buffer.concat([typeBytes, dataBytes]);
  const crcBytes = Buffer.alloc(4);
  crcBytes.writeUInt32BE(crc32(crcInput));
  return Buffer.concat([len, typeBytes, dataBytes, crcBytes]);
}

function savePNG(pixels, w, h, outPath) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA

  // Raw scanlines: filter byte 0 (None) + RGBA row
  const stride = w * 4;
  const raw = Buffer.alloc(h * (1 + stride));
  for (let y = 0; y < h; y++) {
    const rowStart = y * (1 + stride);
    raw[rowStart] = 0; // filter: None
    for (let x = 0; x < w; x++) {
      const src = (y * w + x) * 4;
      const dst = rowStart + 1 + x * 4;
      raw[dst]     = pixels[src];
      raw[dst + 1] = pixels[src + 1];
      raw[dst + 2] = pixels[src + 2];
      raw[dst + 3] = pixels[src + 3];
    }
  }

  const idat = deflateSync(raw, { level: 6 });
  const png = Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
  writeFileSync(outPath, png);
  console.log(`  ${outPath} (${w}×${h})`);
}

// ===== 2D PIXEL DRAWING =====

function blend(pixels, w, h, px, py, r, g, b, a) {
  if (px < 0 || py < 0 || px >= w || py >= h) return;
  const i = (py * w + px) * 4;
  const sA = a / 255, dA = pixels[i + 3] / 255;
  const oA = sA + dA * (1 - sA);
  if (oA <= 0) return;
  pixels[i]     = Math.round((r * sA + pixels[i]     * dA * (1 - sA)) / oA);
  pixels[i + 1] = Math.round((g * sA + pixels[i + 1] * dA * (1 - sA)) / oA);
  pixels[i + 2] = Math.round((b * sA + pixels[i + 2] * dA * (1 - sA)) / oA);
  pixels[i + 3] = Math.round(oA * 255);
}

function ellipse(pixels, w, h, cx, cy, rx, ry, color) {
  const [r, g, b, a] = color;
  const x0 = Math.max(0, Math.floor(cx - rx));
  const x1 = Math.min(w - 1, Math.ceil(cx + rx));
  const y0 = Math.max(0, Math.floor(cy - ry));
  const y1 = Math.min(h - 1, Math.ceil(cy + ry));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx, dy = y - cy;
      if (dx * dx / (rx * rx) + dy * dy / (ry * ry) <= 1) blend(pixels, w, h, x, y, r, g, b, a);
    }
  }
}

function circle(pixels, w, h, cx, cy, rad, color) {
  ellipse(pixels, w, h, cx, cy, rad, rad, color);
}

function poly(pixels, w, h, pts, color) {
  const [r, g, b, a] = color;
  const ys = pts.map(p => p[1]);
  const minY = Math.max(0, Math.floor(Math.min(...ys)));
  const maxY = Math.min(h - 1, Math.ceil(Math.max(...ys)));
  const n = pts.length;
  for (let y = minY; y <= maxY; y++) {
    const xs = [];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const [x1, y1] = pts[i], [x2, y2] = pts[j];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) xs.push(x1 + (y - y1) * (x2 - x1) / (y2 - y1));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const xa = Math.max(0, Math.ceil(xs[k]));
      const xb = Math.min(w - 1, Math.floor(xs[k + 1]));
      for (let x = xa; x <= xb; x++) blend(pixels, w, h, x, y, r, g, b, a);
    }
  }
}

// ===== FISH DESIGNS =====
// All face RIGHT: head = high x, tail = low x. Background = transparent.

// Blue Tang  (128×64)
function blueTang() {
  const W = 128, H = 64;
  const p = new Uint8Array(W * H * 4);

  const blue   = [30,  128, 200, 255];
  const yellow = [245, 200,  20, 255];
  const white  = [255, 255, 255, 255];
  const black  = [15,   15,  15, 255];
  const dkBlue = [18,   80, 150, 255];

  // forked tail
  poly(p, W, H, [[32,32],[8,10],[22,32]], yellow);
  poly(p, W, H, [[32,32],[8,54],[22,32]], yellow);

  // body
  ellipse(p, W, H, 72, 32, 48, 22, blue);

  // yellow belly stripe
  ellipse(p, W, H, 76, 43, 36, 10, yellow);

  // dark body outline stripe (lateral line)
  ellipse(p, W, H, 72, 32, 48, 3, dkBlue);

  // dorsal fin
  poly(p, W, H, [[50,10],[60,1],[84,10]], blue);

  // pectoral fin
  poly(p, W, H, [[68,42],[58,56],[80,48]], dkBlue);

  // eye
  circle(p, W, H, 108, 24, 8, white);
  circle(p, W, H, 109, 24, 4, black);
  // eye shine
  circle(p, W, H, 106, 22, 2, white);

  return { p, W, H };
}

// Koi  (128×64)
function koi() {
  const W = 128, H = 64;
  const p = new Uint8Array(W * H * 4);

  const orange  = [240, 140,  25, 255];
  const dkOrng  = [200, 100,   8, 255];
  const white   = [255, 255, 255, 255];
  const red     = [215,  45,  10, 255];
  const black   = [15,   15,  15, 255];

  // fan tail — two lobes
  poly(p, W, H, [[26,30],[6, 9],[19,32]], dkOrng);
  poly(p, W, H, [[26,34],[6,55],[19,32]], dkOrng);

  // pectoral fin
  poly(p, W, H, [[60,52],[48,64],[76,58]], orange);

  // body
  ellipse(p, W, H, 68, 32, 50, 26, orange);

  // white patch upper-left body
  ellipse(p, W, H, 55, 24, 24, 16, white);

  // red/sumi patch overlapping
  ellipse(p, W, H, 70, 37, 20, 14, red);

  // dorsal fin
  poly(p, W, H, [[46,7],[58,0],[78,8]], dkOrng);

  // eye
  circle(p, W, H, 106, 23, 7, white);
  circle(p, W, H, 107, 23, 4, black);
  circle(p, W, H, 104, 21, 2, white);

  return { p, W, H };
}

// Fancy Guppy  (96×64)
function guppy() {
  const W = 96, H = 64;
  const p = new Uint8Array(W * H * 4);

  const purple  = [120, 60, 210, 255];
  const magenta = [210, 55, 230, 255];
  const teal    = [28, 185, 165, 255];
  const yellow  = [230, 205,  15, 255];
  const white   = [255, 255, 255, 255];
  const black   = [15,   15,  15, 255];

  // elaborate layered fan tail (back to front)
  poly(p, W, H, [[32,32],[4, 5],[20,32]], magenta);
  poly(p, W, H, [[32,32],[4,59],[20,32]], magenta);
  poly(p, W, H, [[30,32],[8,16],[18,32]], teal);
  poly(p, W, H, [[30,32],[8,48],[18,32]], teal);
  poly(p, W, H, [[28,32],[12,32],[20,22]], yellow);
  poly(p, W, H, [[28,32],[12,32],[20,42]], yellow);

  // small body
  ellipse(p, W, H, 60, 32, 26, 15, purple);

  // iridescent mid-body spot
  ellipse(p, W, H, 58, 36, 13, 8, magenta);

  // dorsal fin
  poly(p, W, H, [[44,18],[54,7],[68,18]], purple);

  // eye
  circle(p, W, H, 80, 27, 5, white);
  circle(p, W, H, 81, 27, 3, black);
  circle(p, W, H, 79, 25, 1, white);

  return { p, W, H };
}

// Zebra Danio  (112×48)
function zebraDanio() {
  const W = 112, H = 48;
  const p = new Uint8Array(W * H * 4);

  const silver  = [200, 215, 230, 255];
  const stripe  = [ 30,  70, 160, 255];
  const fin     = [160, 180, 210, 255];
  const white   = [255, 255, 255, 255];
  const black   = [15,   15,  15, 255];

  // narrow forked tail
  poly(p, W, H, [[26,24],[6, 8],[18,24]], fin);
  poly(p, W, H, [[26,24],[6,40],[18,24]], fin);

  // slim body — torpedo shape
  ellipse(p, W, H, 60, 24, 44, 14, silver);

  // horizontal blue stripes (4 stripes)
  for (let i = 0; i < 4; i++) {
    const y = 16 + i * 4;
    ellipse(p, W, H, 58, y, 40, 1.2, stripe);
  }

  // small dorsal fin
  poly(p, W, H, [[40,10],[50,4],[64,10]], fin);

  // eye
  circle(p, W, H, 96, 20, 6, white);
  circle(p, W, H, 97, 20, 3, black);
  circle(p, W, H, 94, 18, 2, white);

  return { p, W, H };
}

// ===== GENERATE =====

console.log('Generating fish sprites...');
const fish = [
  ['blue-tang.png',  blueTang()],
  ['koi.png',        koi()],
  ['guppy.png',      guppy()],
  ['zebra-danio.png',zebraDanio()],
];
for (const [name, { p, W, H }] of fish) {
  savePNG(p, W, H, join(OUT, name));
}
console.log('Done.');
