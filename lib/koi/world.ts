import { clamp } from "./math";

export class KoiWorld {
  width = 0;
  height = 0;
  time = 0;
  angle = 0;
  pointer = { x: 0, y: 0, active: false };
  drift = { x: 0, y: 0 };
  ripples: { x: number; y: number; start: number }[] = [];

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.pointer.active = false;
    this.ripples = [];
  }

  ripple() {
    const x = clamp(this.pointer.x / this.width - .5, -.5, .5);
    const y = clamp(this.pointer.y / this.height - .5, -.5, .5);
    this.ripples.push({ x, y, start: this.time });
    if (this.ripples.length > 6) this.ripples.shift();
  }

  step(dt: number) {
    this.time += dt;
    const x = this.pointer.x / this.width - 0.5;
    const y = this.pointer.y / this.height - 0.5;
    const pull = this.pointer.active ? 0.14 : 0;
    this.drift.x += (pull * x - this.drift.x) * dt * 2;
    this.drift.y += (pull * y - this.drift.y) * dt * 2;
    this.angle += dt * (0.106 + 0.025 * Math.sin(this.time * 1.6) + pull * 0.5);

    const last = this.ripples.at(-1);
    if (this.pointer.active && (!last || this.time - last.start > 0.65)) {
      this.ripple();
    }
    if (this.ripples.length && this.time - this.ripples[0].start > 2.3) this.ripples.shift();
  }
}
