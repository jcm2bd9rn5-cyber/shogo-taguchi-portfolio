import { KoiRenderer } from "./renderer";
import { KoiWorld } from "./world";

const FRAME_INTERVAL = 1 / 30;

export class KoiEngine {
  private world = new KoiWorld();
  private renderer: KoiRenderer;
  private animationFrame = 0;
  private previousTime = 0;
  private visible = true;
  private paused = false;
  private disposed = false;
  private reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  private resizeObserver: ResizeObserver;
  private intersectionObserver: IntersectionObserver;

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new KoiRenderer(canvas);
    this.resizeObserver = new ResizeObserver(this.resize);
    this.resizeObserver.observe(canvas);
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.schedule();
    });
    this.intersectionObserver.observe(canvas);
    this.reducedMotion.addEventListener("change", this.onMotionPreference);
    canvas.addEventListener("pointermove", this.onPointerMove, { passive: true });
    canvas.addEventListener("pointerdown", this.onPointerMove, { passive: true });
    canvas.addEventListener("pointerup", this.onPointerLeave);
    canvas.addEventListener("pointercancel", this.onPointerLeave);
    window.addEventListener("blur", this.onPointerLeave);
    canvas.addEventListener("pointerleave", this.onPointerLeave);
    this.resize();
    this.schedule();
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.schedule();
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.animationFrame);
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    this.reducedMotion.removeEventListener("change", this.onMotionPreference);
    this.canvas.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerdown", this.onPointerMove);
    this.canvas.removeEventListener("pointerup", this.onPointerLeave);
    this.canvas.removeEventListener("pointercancel", this.onPointerLeave);
    window.removeEventListener("blur", this.onPointerLeave);
    this.canvas.removeEventListener("pointerleave", this.onPointerLeave);
  }

  private resize = () => {
    const bounds = this.canvas.getBoundingClientRect();
    if (bounds.width < 1 || bounds.height < 1) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.resize(bounds.width, bounds.height, dpr);
    this.world.resize(bounds.width, bounds.height);
    this.renderer.render(this.world);
  };

  private schedule() {
    cancelAnimationFrame(this.animationFrame);
    if (this.disposed || !this.visible || this.paused || this.reducedMotion.matches) return;
    this.previousTime = performance.now();
    this.animationFrame = requestAnimationFrame(this.frame);
  }

  private frame = (time: number) => {
    const elapsed = Math.min(0.1, (time - this.previousTime) / 1000);
    if (elapsed >= FRAME_INTERVAL) {
      this.previousTime = time - (elapsed % FRAME_INTERVAL) * 1000;
      this.world.step(elapsed - elapsed % FRAME_INTERVAL);
      this.renderer.render(this.world);
    }
    this.animationFrame = requestAnimationFrame(this.frame);
  };

  private onMotionPreference = () => {
    if (this.reducedMotion.matches) {
      cancelAnimationFrame(this.animationFrame);
      this.renderer.render(this.world);
    } else this.schedule();
  };

  private onPointerMove = (event: PointerEvent) => {
    const bounds = this.canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
    this.world.pointer.x = x;
    this.world.pointer.y = y;
    if (event.type === "pointerdown" && inside && !this.paused && !this.reducedMotion.matches) {
      this.world.ripple();
    }
    this.world.pointer.active = inside && (event.pointerType !== "touch" || event.buttons > 0);
  };

  private onPointerLeave = () => {
    this.world.pointer.active = false;
  };
}
