import * as PIXI from "pixi.js";
import { Fish } from "./Fish";

export class TankApp {
  private app: PIXI.Application;
  private root: HTMLElement;
  private resizeObserver?: ResizeObserver;

  private world: PIXI.Container;
  private bg: PIXI.Graphics;
  private fish?: Fish;

  constructor(root: HTMLElement) {
    this.root = root;
    this.app = new PIXI.Application();
    this.world = new PIXI.Container();
    this.bg = new PIXI.Graphics();
  }

  async start() {
    await this.app.init({
      background: 0x0b1020,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      autoDensity: true,
    });

    this.root.appendChild(this.app.canvas);

    this.app.stage.addChild(this.bg);
    this.app.stage.addChild(this.world);

    this.drawBackground();

    const textures = await this.loadFishTextures(
      new URL("../assets/fish/chompy/chompy.json", import.meta.url).href
    );

    this.fish = new Fish(textures);
    this.world.addChild(this.fish);

    this.setupResize();
    this.resize();

    this.app.ticker.add((ticker) => {
      if (!this.fish) return;

      const dt = ticker.deltaMS / 1000;
      this.fish.tick(dt, this.getTankBounds());
    });
  }

  destroy() {
    this.resizeObserver?.disconnect();
    window.removeEventListener("resize", this.resize);
    this.app.destroy(true);
    this.root.innerHTML = "";
  }

  private async loadFishTextures(sheetJsonUrl: string): Promise<PIXI.Texture[]> {
    const sheet = await PIXI.Assets.load(sheetJsonUrl);

    const texturesMap = (sheet as any)?.textures as Record<string, PIXI.Texture> | undefined;

    if (!texturesMap) {
      throw new Error(
        `No textures found in spritesheet: ${sheetJsonUrl}. Check that the JSON points to the image correctly and that Vite can serve both files.`
      );
    }

    const keys = Object.keys(texturesMap).sort((a, b) => a.localeCompare(b));
    return keys.map((k) => texturesMap[k]);
  }

  private setupResize() {
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.root);
    window.addEventListener("resize", this.resize);
  }

  private resize = () => {
    const w = this.root.clientWidth;
    const h = this.root.clientHeight;
    if (w <= 0 || h <= 0) return;

    this.app.renderer.resize(w, h);
    this.drawBackground();

    if (this.fish) {
      const bounds = this.getTankBounds();
      this.fish.setHome(bounds.x + bounds.width * 0.5, bounds.y + bounds.height * 0.52);
    }
  };

  private getTankBounds(): PIXI.Rectangle {
    const w = this.app.renderer.width;
    const h = this.app.renderer.height;

    const margin = 32;
    const innerInset = 12;

    return new PIXI.Rectangle(
      margin + innerInset,
      margin + innerInset,
      w - (margin + innerInset) * 2,
      h - (margin + innerInset) * 2
    );
  }

  private drawBackground() {
    const w = this.app.renderer.width;
    const h = this.app.renderer.height;

    const outerMargin = 24;
    const innerMargin = 32;

    this.bg.clear();

    // outer glass
    this.bg.roundRect(outerMargin, outerMargin, w - outerMargin * 2, h - outerMargin * 2, 24);
    this.bg.fill({ color: 0x0f1a33, alpha: 1 });

    // inner water
    this.bg.roundRect(innerMargin, innerMargin, w - innerMargin * 2, h - innerMargin * 2, 20);
    this.bg.fill({ color: 0x13244a, alpha: 0.95 });

    // top glow
    this.bg.roundRect(innerMargin, innerMargin, w - innerMargin * 2, 46, 20);
    this.bg.fill({ color: 0x1b3b7a, alpha: 0.18 });

    // bottom gravel strip
    this.bg.roundRect(innerMargin, h - 90, w - innerMargin * 2, 58, 16);
    this.bg.fill({ color: 0x20304d, alpha: 0.55 });

    // subtle bubble columns
    for (let i = 0; i < 3; i++) {
      const x = w * (0.2 + i * 0.28);
      for (let j = 0; j < 5; j++) {
        this.bg.circle(x, h - 120 - j * 55, 4 + ((i + j) % 3));
        this.bg.fill({ color: 0xcfe8ff, alpha: 0.08 });
      }
    }
  }
}
