import { TAU, hash3 } from "./math";
import { paintFish } from "./fish";
import type { KoiWorld } from "./world";

type Brush = CanvasRenderingContext2D;
const extent = 600;

function pond(ctx: Brush) {
  // Broken concentric rings and flecks of ink outside the sun.
  for (let i = 0; i < 96; i++) {
    const radius = 176 + hash3(i, 2, 11) * 118;
    const start = hash3(i, 2, 6) * TAU;
    ctx.beginPath();
    ctx.arc(0, 0, radius, start, start + hash3(i, 3, 1) * 1.7);
    ctx.strokeStyle = i % 4 ? "#eeede821" : "#ff392f56";
    ctx.lineWidth = i % 6 ? .55 : 1;
    ctx.stroke();
  }

  for (let i = 0; i < 1850; i++) {
    const angle = TAU * hash3(i, 6, 2);
    const radius = 140 + Math.pow(hash3(i, 7, 7), 1.9) * 188;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const size = .7 + 2.7 * Math.pow(hash3(i, 8, 6), 6);
    ctx.fillStyle = i % 5 ? "#ff3527" : "#f6e9ce";
    ctx.globalAlpha = .15 + hash3(i, 2, 9) * .84;
    ctx.fillRect(x, y, size, size);
  }

  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 165, 0, TAU);
  const gradient = ctx.createLinearGradient(0, -165, 0, 165);
  gradient.addColorStop(0, "#ff442b");
  gradient.addColorStop(.45, "#e62114");
  gradient.addColorStop(1, "#450705");
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "#090909";
  for (let y = -165; y < 165; y += 2) {
    const darkness = (y + 165) / 330;
    ctx.globalAlpha = .1 + .55 * darkness ** 2;
    ctx.fillRect(-165, y, 330, .65);
    for (let x = -165; x < 165; x += 2) {
      ctx.globalAlpha = hash3(x, y, 1) ** 3 * (.36 + darkness * .75);
      ctx.fillRect(x, y, 2, 2);
    }
  }
  for (let i = 0; i < 155; i++) {
    const y = 165 - hash3(i, 1, 7) ** 2 * 330;
    ctx.globalAlpha = .15 + .8 * hash3(i, 9, 3);
    ctx.fillRect(hash3(i, 1, 1) * 330 - 188, y, hash3(i, 3, 2) * 66, i % 6 ? 1 : 2);
  }
  ctx.restore();
}

export class KoiRenderer {
  private context: Brush;
  private background = document.createElement("canvas");
  private mask = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  private scale = 1;

  constructor(private canvas: HTMLCanvasElement) {
    this.context = canvas.getContext("2d")!;
    this.mask.canvas.width = this.mask.canvas.height = extent;
  }

  resize(width: number, height: number, dpr: number) {
    this.canvas.width = this.background.width = Math.round(width * dpr);
    this.canvas.height = this.background.height = Math.round(height * dpr);
    this.scale = Math.min(this.canvas.height, this.canvas.width) / extent;
    const bg = this.background.getContext("2d")!;
    bg.translate(this.canvas.width / 2, this.canvas.height / 2);
    bg.scale(this.scale, this.scale);
    pond(bg);
  }

  render(world: KoiWorld) {
    const ctx = this.context;
    const { width, height } = this.canvas;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(this.background, 0, 0);
    ctx.setTransform(this.scale, 0, 0, this.scale, width / 2, height / 2);
    for (const ripple of world.ripples) {
      const age = (world.time - ripple.start) / 2.3;
      ctx.strokeStyle = `rgba(255,240,221,${.55 * (1 - age)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ripple.x * width / this.scale, ripple.y * height / this.scale, 155 * Math.sqrt(age), 0, TAU);
      ctx.stroke();
    }

    const mask = this.mask;
    mask.setTransform(1, 0, 0, 1, 0, 0);
    mask.clearRect(0, 0, extent, extent);
    mask.translate(extent / 2, extent / 2);
    paintFish(mask, world.time, world.angle - 1.69, false);
    paintFish(mask, world.time + 1.5, world.angle + 1.43, true);
    ctx.translate(extent * world.drift.x, extent * world.drift.y);
    this.drawCharacters();
  }

  private drawCharacters() {
    const ctx = this.context;
    const pixels = this.mask.getImageData(0, 0, extent, extent).data;
    this.mask.save();
    this.mask.globalCompositeOperation = "source-atop";
    this.mask.fillStyle = "rgba(0,0,0,.67)";
    this.mask.fillRect(-extent / 2, -extent / 2, extent, extent);
    this.mask.restore();
    ctx.drawImage(this.mask.canvas, -extent / 2, -extent / 2);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 7px Menlo, monospace";
    for (let y = 2; y < extent; y += 6) {
      for (let x = 2; x < extent; x += 4) {
        const i = (y * extent + x) * 4;
        if (pixels[i + 3] < 50) continue;
        const red = pixels[i] - pixels[i + 1] > 55;
        const level = red ? pixels[i] : pixels[i + 1];
        const chars = level > 201 ? "@#M%&" : level > 120 ? "+*xX#" : level > 50 ? ":;=?/" : " .";
        const glyph = chars[Math.floor(hash3(x, y, 22) * chars.length)];
        ctx.fillStyle = red ? "#ff3524" : level > 135 ? "#fff9ec" : "#b5ada1";
        ctx.fillText(glyph, x - extent / 2, y - extent / 2);
      }
    }
  }
}
