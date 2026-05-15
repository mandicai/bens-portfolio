import * as PIXI from "pixi.js";

export class Fish extends PIXI.AnimatedSprite {
  speed = 90; // pixels per second
  direction = 1;

  private baseY = 0;
  private bobTime = 0;
  private bobAmplitude = 10;
  private horizontalPadding = 50;

  constructor(textures: PIXI.Texture[]) {
    super(textures);

    this.anchor.set(0.5);
    this.animationSpeed = 0.2;
    this.loop = true;
    this.play();

    this.scale.set(0.6);
    this.alpha = 0.96;
  }

  setHome(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.baseY = y;
  }

  tick(dt: number, bounds: PIXI.Rectangle) {
    this.bobTime += dt;

    this.x += this.speed * this.direction * dt;

    const left = bounds.x + this.horizontalPadding;
    const right = bounds.x + bounds.width - this.horizontalPadding;

    if (this.x >= right) {
      this.x = right;
      this.direction = -1;
      this.scale.x = -Math.abs(this.scale.x);
    } else if (this.x <= left) {
      this.x = left;
      this.direction = 1;
      this.scale.x = Math.abs(this.scale.x);
    }

    this.y = this.baseY + Math.sin(this.bobTime * 2.2) * this.bobAmplitude;
  }
}
