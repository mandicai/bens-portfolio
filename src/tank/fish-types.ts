import * as PIXI from 'pixi.js';

export interface FishConfig {
  id: string;
  name: string;
  count: number;
  minSize: number;  // controls display width: sprite scales to size*2, draw receives size as radius
  maxSize: number;
  minSpeed: number; // pixels per second
  maxSpeed: number;
  animationSpeed?: number; // spritesheet playback speed (default 0.18)
  // Provide exactly one rendering source:
  spritesheet?: string; // URL to Pixi-format spritesheet JSON (animated)
  sprite?: string;      // URL to a single PNG (static)
  draw?: (g: PIXI.Graphics, size: number) => void; // procedural fallback
}

// To add a new fish type, append an entry here. No other changes needed.
export const FISH_TYPES: FishConfig[] = [
  // {
  //   id: 'goldfish',
  //   name: 'Goldfish',
  //   count: 3,
  //   minSize: 20,
  //   maxSize: 30,
  //   minSpeed: 40,
  //   maxSpeed: 65,
  //   draw(g, size) {
  //     const body = 0xf4a237;
  //     const fin  = 0xcc6808;

  //     // forked fan tail (drawn first — behind body)
  //     g.moveTo(-size * 0.85, -size * 0.12);
  //     g.lineTo(-size * 1.9,  -size * 0.88);
  //     g.lineTo(-size * 1.5,   0);
  //     g.closePath();
  //     g.fill(fin);

  //     g.moveTo(-size * 0.85, size * 0.12);
  //     g.lineTo(-size * 1.9,  size * 0.88);
  //     g.lineTo(-size * 1.5,  0);
  //     g.closePath();
  //     g.fill(fin);

  //     // pectoral fin
  //     g.moveTo(-size * 0.05, size * 0.38);
  //     g.lineTo( size * 0.32, size * 0.85);
  //     g.lineTo( size * 0.52, size * 0.45);
  //     g.closePath();
  //     g.fill(fin);

  //     // body
  //     g.ellipse(0, 0, size, size * 0.68);
  //     g.fill(body);

  //     // dorsal fin (on top)
  //     g.moveTo(-size * 0.22, -size * 0.62);
  //     g.lineTo( size * 0.08, -size * 1.08);
  //     g.lineTo( size * 0.48, -size * 0.62);
  //     g.closePath();
  //     g.fill(fin);

  //     // eye
  //     g.circle(size * 0.56,  -size * 0.1, size * 0.2);
  //     g.fill(0xffffff);
  //     g.circle(size * 0.585, -size * 0.1, size * 0.11);
  //     g.fill(0x111111);
  //   },
  // },

  // {
  //   id: 'tetra',
  //   name: 'Neon Tetra',
  //   count: 4,
  //   minSize: 11,
  //   maxSize: 17,
  //   minSpeed: 68,
  //   maxSpeed: 98,
  //   draw(g, size) {
  //     const body   = 0xb8ccd8;
  //     const fin    = 0x8aaabb;
  //     const stripe = 0x00d8b8;

  //     // narrow forked tail
  //     g.moveTo(-size * 0.88, -size * 0.06);
  //     g.lineTo(-size * 1.72, -size * 0.56);
  //     g.lineTo(-size * 1.35, 0);
  //     g.closePath();
  //     g.fill(fin);

  //     g.moveTo(-size * 0.88, size * 0.06);
  //     g.lineTo(-size * 1.72, size * 0.56);
  //     g.lineTo(-size * 1.35, 0);
  //     g.closePath();
  //     g.fill(fin);

  //     // slim torpedo body
  //     g.ellipse(0, 0, size * 1.1, size * 0.38);
  //     g.fill(body);

  //     // neon lateral stripe
  //     g.moveTo(-size * 0.88, -size * 0.02);
  //     g.lineTo( size * 0.58, -size * 0.07);
  //     g.lineTo( size * 0.58,  size * 0.07);
  //     g.lineTo(-size * 0.88,  size * 0.02);
  //     g.closePath();
  //     g.fill(stripe);

  //     // small dorsal fin
  //     g.moveTo(-size * 0.18, -size * 0.34);
  //     g.lineTo( size * 0.08, -size * 0.62);
  //     g.lineTo( size * 0.35, -size * 0.34);
  //     g.closePath();
  //     g.fill(fin);

  //     // eye
  //     g.circle(size * 0.66,  -size * 0.05, size * 0.15);
  //     g.fill(0xffffff);
  //     g.circle(size * 0.675, -size * 0.05, size * 0.08);
  //     g.fill(0x111111);
  //   },
  // },

  // {
  //   id: 'angelfish',
  //   name: 'Angelfish',
  //   count: 2,
  //   minSize: 22,
  //   maxSize: 34,
  //   minSpeed: 25,
  //   maxSpeed: 45,
  //   draw(g, size) {
  //     const body   = 0xe0e4f2;
  //     const fin    = 0xc8cce0;
  //     const stripe = 0x1a1a2e;

  //     // small tail
  //     g.moveTo(-size * 0.68, -size * 0.28);
  //     g.lineTo(-size * 1.3,  -size * 0.38);
  //     g.lineTo(-size * 1.05,  0);
  //     g.lineTo(-size * 1.3,   size * 0.38);
  //     g.lineTo(-size * 0.68,  size * 0.28);
  //     g.closePath();
  //     g.fill(fin);

  //     // long ventral fin trailing behind
  //     g.moveTo(-size * 0.25, size * 0.58);
  //     g.lineTo(-size * 0.72, size * 1.85);
  //     g.lineTo( size * 0.12, size * 0.72);
  //     g.closePath();
  //     g.fill(fin);

  //     // tall diamond body
  //     g.moveTo( size * 0.88,  0);
  //     g.lineTo( size * 0.22, -size * 1.1);
  //     g.lineTo(-size * 0.62, -size * 0.32);
  //     g.lineTo(-size * 0.62,  size * 0.32);
  //     g.lineTo( size * 0.22,  size * 1.1);
  //     g.closePath();
  //     g.fill(body);

  //     // black vertical stripes
  //     const sw = size * 0.08;
  //     g.rect(size * 0.42 - sw / 2, -size * 0.78, sw, size * 1.56);
  //     g.fill(stripe);
  //     g.rect(-size * 0.08 - sw / 2, -size * 0.88, sw, size * 1.76);
  //     g.fill(stripe);

  //     // tall dorsal fin
  //     g.moveTo(-size * 0.28, -size * 0.52);
  //     g.lineTo(-size * 0.65, -size * 1.82);
  //     g.lineTo( size * 0.12, -size * 0.92);
  //     g.closePath();
  //     g.fill(fin);

  //     // eye
  //     g.circle(size * 0.58,  -size * 0.12, size * 0.18);
  //     g.fill(0xffffff);
  //     g.circle(size * 0.598, -size * 0.12, size * 0.1);
  //     g.fill(0x111111);
  //   },
  // },

  // {
  //   id: 'blobfish',
  //   name: 'Blobfish',
  //   count: 1,
  //   minSize: 20,
  //   maxSize: 26,
  //   minSpeed: 16,
  //   maxSpeed: 28,
  //   draw(g, size) {
  //     const body = 0xf0a898;
  //     const pale = 0xf8cac0;
  //     const dark = 0xc07868;

  //     // tiny droopy tail
  //     g.moveTo(-size * 0.78, -size * 0.05);
  //     g.lineTo(-size * 1.42, -size * 0.32);
  //     g.lineTo(-size * 1.18,  0);
  //     g.lineTo(-size * 1.42,  size * 0.32);
  //     g.lineTo(-size * 0.78,  size * 0.05);
  //     g.closePath();
  //     g.fill(dark);

  //     // main round body
  //     g.ellipse(0, size * 0.05, size * 1.05, size * 0.82);
  //     g.fill(body);

  //     // droopy nose blob
  //     g.ellipse(size * 0.66, size * 0.22, size * 0.4, size * 0.32);
  //     g.fill(pale);

  //     // belly highlight
  //     g.ellipse(size * 0.1, size * 0.3, size * 0.52, size * 0.35);
  //     g.fill(pale);

  //     // sad angled eyebrow
  //     g.moveTo( size * 0.28, -size * 0.38);
  //     g.lineTo( size * 0.72, -size * 0.26);
  //     g.lineTo( size * 0.72, -size * 0.2);
  //     g.lineTo( size * 0.28, -size * 0.32);
  //     g.closePath();
  //     g.fill(dark);

  //     // big droopy eye
  //     g.circle(size * 0.5,  -size * 0.1, size * 0.24);
  //     g.fill(0xffffff);
  //     g.circle(size * 0.5,  -size * 0.08, size * 0.13);
  //     g.fill(0x222222);

  //     // frown
  //     g.moveTo(size * 0.65,  size * 0.16);
  //     g.lineTo(size * 0.86,  size * 0.08);
  //     g.stroke({ color: dark, width: Math.max(1, size * 0.055) });
  //   },
  // },

  {
    id: 'clownfish',
    name: 'Clownfish',
    count: 2,
    minSize: 16,
    maxSize: 22,
    minSpeed: 45,
    maxSpeed: 72,
    draw(g, size) {
      const orange = 0xf06418;
      const white  = 0xfaf8f4;
      const dark   = 0x1a1210;

      // fan tail
      g.moveTo(-size * 0.78, -size * 0.06);
      g.lineTo(-size * 1.65, -size * 0.72);
      g.lineTo(-size * 1.28,  0);
      g.lineTo(-size * 1.65,  size * 0.72);
      g.lineTo(-size * 0.78,  size * 0.06);
      g.closePath();
      g.fill(orange);

      // dark tail base band
      g.rect(-size * 0.85, -size * 0.56, size * 0.12, size * 1.12);
      g.fill(dark);

      // body
      g.ellipse(0, 0, size, size * 0.65);
      g.fill(orange);

      // white stripe 1 (near tail)
      g.rect(-size * 0.38, -size * 0.62, size * 0.18, size * 1.24);
      g.fill(white);
      g.rect(-size * 0.38, -size * 0.62, size * 0.025, size * 1.24);
      g.fill(dark);
      g.rect(-size * 0.19, -size * 0.62, size * 0.025, size * 1.24);
      g.fill(dark);

      // white stripe 2 (mid body)
      g.rect(size * 0.2, -size * 0.6, size * 0.18, size * 1.2);
      g.fill(white);
      g.rect(size * 0.2,   -size * 0.6, size * 0.025, size * 1.2);
      g.fill(dark);
      g.rect(size * 0.355, -size * 0.6, size * 0.025, size * 1.2);
      g.fill(dark);

      // dorsal fin
      g.moveTo(-size * 0.22, -size * 0.6);
      g.lineTo( size * 0.08, -size * 1.08);
      g.lineTo( size * 0.35, -size * 0.6);
      g.closePath();
      g.fill(orange);

      // eye
      g.circle(size * 0.62,  -size * 0.1, size * 0.19);
      g.fill(0xffffff);
      g.circle(size * 0.638, -size * 0.1, size * 0.1);
      g.fill(0x111111);
    },
  },

  {
    id: 'testfish',
    name: 'Test Fish',
    count: 3,
    minSize: 20,
    maxSize: 32,
    minSpeed: 40,
    maxSpeed: 65,
    animationSpeed: 0.18,
    spritesheet: new URL('../assets/fish/testfish/testfish.json', import.meta.url).href,
  },

  // {
  //   id: 'chompy',
  //   name: 'Chompy',
  //   count: 2,
  //   minSize: 28,
  //   maxSize: 40,
  //   minSpeed: 48,
  //   maxSpeed: 75,
  //   animationSpeed: 0.2,
  //   spritesheet: new URL('../assets/fish/chompy/chompy.json', import.meta.url).href,
  // },

  {
    id: 'blue-tang',
    name: 'Blue Tang',
    count: 2,
    minSize: 22,
    maxSize: 32,
    minSpeed: 38,
    maxSpeed: 60,
    sprite: new URL('../assets/fish/sprites/blue-tang.png', import.meta.url).href,
  },

  {
    id: 'koi',
    name: 'Koi',
    count: 2,
    minSize: 30,
    maxSize: 44,
    minSpeed: 28,
    maxSpeed: 48,
    sprite: new URL('../assets/fish/sprites/koi.png', import.meta.url).href,
  },

  {
    id: 'guppy',
    name: 'Fancy Guppy',
    count: 3,
    minSize: 14,
    maxSize: 20,
    minSpeed: 50,
    maxSpeed: 78,
    sprite: new URL('../assets/fish/sprites/guppy.png', import.meta.url).href,
  },

  {
    id: 'zebra-danio',
    name: 'Zebra Danio',
    count: 4,
    minSize: 12,
    maxSize: 18,
    minSpeed: 65,
    maxSpeed: 95,
    sprite: new URL('../assets/fish/sprites/zebra-danio.png', import.meta.url).href,
  },
];
