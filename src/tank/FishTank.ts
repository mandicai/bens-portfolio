import * as PIXI from 'pixi.js';
import { FISH_TYPES, type FishConfig } from './fish-types';

interface SwimFish {
  container: PIXI.Container;
  config: FishConfig;
  size: number;
  speed: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  wanderTimer: number;
  wanderInterval: number;
  bobOffset: number;
  bobSpeed: number;
  bobAmp: number;
  baseScaleX: number; // positive; negated when flipping direction
}

interface Bubble {
  baseX: number;
  x: number;
  y: number;
  speed: number;
  radius: number;
  wobblePhase: number;
  maxY: number;
  minY: number;
}

interface Seaweed {
  x: number;
  height: number;
  phase: number;
  speed: number;
  amp: number;
  color: number;
}

export class FishTank {
  private app: PIXI.Application;
  private root: HTMLElement;
  private resizeObserver?: ResizeObserver;

  private bgGfx: PIXI.Graphics;
  private seaweedGfx: PIXI.Graphics;
  private fishLayer: PIXI.Container;
  private bubbleGfx: PIXI.Graphics;

  private fishes: SwimFish[] = [];
  private bubbles: Bubble[] = [];
  private seaweeds: Seaweed[] = [];
  private time = 0;
  private paused = false;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;

  private constructor(root: HTMLElement) {
    this.root = root;
    this.app = new PIXI.Application();
    this.bgGfx = new PIXI.Graphics();
    this.seaweedGfx = new PIXI.Graphics();
    this.fishLayer = new PIXI.Container();
    this.bubbleGfx = new PIXI.Graphics();
  }

  static async create(root: HTMLElement): Promise<FishTank> {
    const tank = new FishTank(root);
    await tank.init();
    return tank;
  }

  private async init(): Promise<void> {
    await this.app.init({
      background: 0x150337,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });

    this.root.appendChild(this.app.canvas);

    this.app.stage.addChild(this.bgGfx);
    this.app.stage.addChild(this.seaweedGfx);
    this.app.stage.addChild(this.fishLayer);
    this.app.stage.addChild(this.bubbleGfx);

    this.setupResize();
    this.onResize();

    this.app.ticker.add((ticker) => {
      if (this.paused) return;
      const dt = ticker.deltaMS / 1000;
      this.time += dt;
      this.tickFishes(dt);
      this.tickBubbles(dt);
      this.drawSeaweed();
      this.drawBubbles();
    });

    // Load assets and spawn fish — runs in background; tank background is already visible
    this.spawnAll().catch((err: unknown) => {
      console.error('[FishTank] Failed to spawn fish:', err);
    });
  }

  pause(): void { this.paused = true; }
  resume(): void { this.paused = false; }

  destroy(): void {
    this.resizeObserver?.disconnect();
    if (this.resizeTimer !== null) clearTimeout(this.resizeTimer);
    this.app.destroy(true);
    this.root.innerHTML = '';
  }

  private setupResize(): void {
    this.resizeObserver = new ResizeObserver(() => {
      if (this.resizeTimer !== null) clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        this.resizeTimer = null;
        this.onResize();
      }, 80);
    });
    this.resizeObserver.observe(this.root);
  }

  private onResize = (): void => {
    const w = this.root.clientWidth;
    const h = this.root.clientHeight;
    if (w <= 0 || h <= 0) return;
    this.app.renderer.resize(w, h);
    this.drawBackground();
    this.initSeaweeds(w, h);
    this.initBubbles(h);
  };

  private tankBounds(): { left: number; top: number; right: number; bottom: number } {
    const w = this.app.renderer.width;
    const h = this.app.renderer.height;
    const m = 48;
    return { left: m, top: m, right: w - m, bottom: h - m };
  }

  private drawBackground(): void {
    const w = this.app.renderer.width;
    const h = this.app.renderer.height;
    const om = 24;
    const im = 36;

    this.bgGfx.clear();

    // outer glass frame
    this.bgGfx.roundRect(om, om, w - om * 2, h - om * 2, 22);
    this.bgGfx.fill({ color: 0x070113, alpha: 1 });

    // water body
    this.bgGfx.roundRect(im, im, w - im * 2, h - im * 2, 16);
    this.bgGfx.fill({ color: 0x00b5d1, alpha: 1 });

    // top shimmer (light refraction)
    this.bgGfx.roundRect(im, im, w - im * 2, 52, 16);
    this.bgGfx.fill({ color: 0x2055b0, alpha: 0.12 });

    // sandy bottom
    this.bgGfx.roundRect(im, h - 78, w - im * 2, 42, 12);
    this.bgGfx.fill({ color: 0x747373, alpha: 0.75 });

    // gravel pebbles
    const pebbleXs = [0.1, 0.22, 0.35, 0.47, 0.58, 0.7, 0.82, 0.91];
    for (let i = 0; i < pebbleXs.length; i++) {
      const px = pebbleXs[i]!;
      const x = im + (w - im * 2) * px;
      const r = 3.5 + (i % 3) * 1.5;
      this.bgGfx.circle(x, h - 66, r);
      this.bgGfx.fill({ color: 0x3a4e6a, alpha: 0.85 });
    }

    // glass edge highlight
    this.bgGfx.moveTo(om + 9, om + 14);
    this.bgGfx.lineTo(om + 9, h - om - 14);
    this.bgGfx.stroke({ color: 0xffffff, width: 2, alpha: 0.06 });
  }

  private initSeaweeds(w: number, h: number): void {
    this.seaweeds = [];
    const im = 36;
    const count = Math.max(3, Math.round(w / 160));
    for (let i = 0; i < count; i++) {
      const x = im + (w - im * 2) * ((i + 0.5) / count) + rand(-18, 18);
      this.seaweeds.push({
        x,
        height: rand(50, 115),
        phase: rand(0, Math.PI * 2),
        speed: rand(0.9, 1.6),
        amp: rand(8, 18),
        color: i % 2 === 0 ? 0x1a7a30 : 0x228842,
      });
    }
    // remember the bottom reference for drawSeaweed
    this._seaweedBaseY = h - 36 - 38;
  }

  private _seaweedBaseY = 0;

  private initBubbles(h: number): void {
    this.bubbles = [];
    const im = 36;
    const usableW = this.app.renderer.width - im * 2;
    for (let i = 0; i < 7; i++) {
      const bx = im + 30 + Math.random() * (usableW - 60);
      const startY = h - im - Math.random() * (h * 0.6);
      this.bubbles.push({
        baseX: bx,
        x: bx,
        y: startY,
        speed: rand(28, 58),
        radius: rand(2.5, 5.5),
        wobblePhase: rand(0, Math.PI * 2),
        maxY: h - im - 22,
        minY: im + 45,
      });
    }
  }

  private drawSeaweed(): void {
    this.seaweedGfx.clear();
    const baseY = this._seaweedBaseY;

    for (const sw of this.seaweeds) {
      const segments = 8;
      const pts: { x: number; y: number }[] = [];
      for (let s = 0; s <= segments; s++) {
        const t = s / segments;
        pts.push({
          x: sw.x + Math.sin(this.time * sw.speed + sw.phase + t * Math.PI * 2) * sw.amp * t,
          y: baseY - t * sw.height,
        });
      }

      this.seaweedGfx.moveTo(pts[0]!.x, pts[0]!.y);
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1]!;
        const curr = pts[i]!;
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;
        this.seaweedGfx.quadraticCurveTo(prev.x, prev.y, midX, midY);
      }
      this.seaweedGfx.lineTo(pts[pts.length - 1]!.x, pts[pts.length - 1]!.y);
      this.seaweedGfx.stroke({ color: sw.color, width: 4.5, alpha: 0.88 });
    }
  }

  private tickBubbles(dt: number): void {
    for (const b of this.bubbles) {
      b.y -= b.speed * dt;
      b.wobblePhase += dt * 2.8;
      b.x = b.baseX + Math.sin(b.wobblePhase) * 5;
      if (b.y < b.minY) {
        b.y = b.maxY;
        b.x = b.baseX;
        b.wobblePhase = 0;
      }
    }
  }

  private drawBubbles(): void {
    this.bubbleGfx.clear();
    for (const b of this.bubbles) {
      // bubble body
      this.bubbleGfx.circle(b.x, b.y, b.radius);
      this.bubbleGfx.fill({ color: 0xcfe8ff, alpha: 0.2 });
      // rim
      this.bubbleGfx.circle(b.x, b.y, b.radius);
      this.bubbleGfx.stroke({ color: 0xcfe8ff, width: 0.9, alpha: 0.38 });
      // highlight
      this.bubbleGfx.circle(b.x - b.radius * 0.35, b.y - b.radius * 0.35, b.radius * 0.28);
      this.bubbleGfx.fill({ color: 0xffffff, alpha: 0.5 });
    }
  }

  private async loadAssets(): Promise<void> {
    for (const config of FISH_TYPES) {
      if (config.spritesheet) {
        await PIXI.Assets.load(config.spritesheet);
      } else if (config.sprite) {
        await PIXI.Assets.load(config.sprite);
      }
    }
  }

  private async spawnAll(): Promise<void> {
    await this.loadAssets();
    const b = this.tankBounds();
    for (const config of FISH_TYPES) {
      for (let i = 0; i < config.count; i++) {
        this.spawnFish(config, b);
      }
    }
  }

  private spawnFish(
    config: FishConfig,
    b: { left: number; top: number; right: number; bottom: number },
  ): void {
    const size = rand(config.minSize, config.maxSize);
    const speed = rand(config.minSpeed, config.maxSpeed);

    const container = new PIXI.Container();
    let baseScaleX = 1;

    if (config.spritesheet) {
      const sheet = PIXI.Assets.get(config.spritesheet) as PIXI.Spritesheet;
      const textureMap = sheet.textures as Record<string, PIXI.Texture>;
      const textures = Object.keys(textureMap).sort().map(k => textureMap[k]!);
      const sprite = new PIXI.AnimatedSprite(textures);
      sprite.anchor.set(0.5);
      sprite.animationSpeed = config.animationSpeed ?? 0.18;
      sprite.loop = true;
      sprite.play();
      container.addChild(sprite);
      const naturalW = textures[0]?.width ?? 64;
      baseScaleX = (size * 2) / naturalW;
      container.scale.set(baseScaleX);
    } else if (config.sprite) {
      const texture = PIXI.Assets.get<PIXI.Texture>(config.sprite);
      const sprite = new PIXI.Sprite(texture);
      sprite.anchor.set(0.5);
      container.addChild(sprite);
      baseScaleX = (size * 2) / texture.width;
      container.scale.set(baseScaleX);
    } else if (config.draw) {
      const gfx = new PIXI.Graphics();
      config.draw(gfx, size);
      container.addChild(gfx);
      // baseScaleX stays 1 — Graphics is already drawn at the right size
    } else {
      return; // no rendering source defined
    }

    const x = rand(b.left + 60, b.right - 60);
    const y = rand(b.top + 50, b.bottom - 60);
    container.x = x;
    container.y = y;

    this.fishLayer.addChild(container);

    this.fishes.push({
      container,
      config,
      size,
      speed,
      x,
      y,
      targetX: rand(b.left + 60, b.right - 60),
      targetY: rand(b.top + 50, b.bottom - 60),
      wanderTimer: rand(1.5, 5),
      wanderInterval: rand(4, 9),
      bobOffset: rand(0, Math.PI * 2),
      bobSpeed: rand(1.4, 2.2),
      bobAmp: rand(4, 9),
      baseScaleX,
    });
  }

  private tickFishes(dt: number): void {
    const b = this.tankBounds();
    for (const fish of this.fishes) {
      fish.wanderTimer -= dt;
      if (fish.wanderTimer <= 0) {
        const facingRight = fish.container.scale.x >= 0;
        // Near a wall → natural turnaround, any target is fine.
        // Mid-tank → only pick targets ahead so the fish never U-turns unexpectedly.
        const nearWall = facingRight
          ? fish.x > b.right - 130
          : fish.x < b.left  + 130;
        if (nearWall) {
          fish.targetX = rand(b.left + 60, b.right - 60);
        } else {
          fish.targetX = facingRight
            ? rand(fish.x + 30, b.right - 60)
            : rand(b.left + 60, fish.x - 30);
        }
        fish.targetY = rand(b.top + 55, b.bottom - 70);
        fish.wanderTimer = fish.wanderInterval + rand(-1, 2);
      }

      const dx = fish.targetX - fish.x;
      const dy = fish.targetY - fish.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 4) {
        const spd = Math.min(fish.speed, dist * 2.5);
        fish.x += (dx / dist) * spd * dt;
        fish.y += (dy / dist) * spd * dt;
      }

      fish.x = clamp(fish.x, b.left + fish.size, b.right - fish.size);
      fish.y = clamp(fish.y, b.top + fish.size, b.bottom - fish.size - 30);

      const bob = Math.sin(this.time * fish.bobSpeed + fish.bobOffset) * fish.bobAmp;
      fish.container.x = fish.x;
      fish.container.y = fish.y + bob;

      if (dx > 6) {
        fish.container.scale.x = fish.baseScaleX;
      } else if (dx < -6) {
        fish.container.scale.x = -fish.baseScaleX;
      }
    }
  }
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function clamp(val: number, lo: number, hi: number): number {
  return val < lo ? lo : val > hi ? hi : val;
}
