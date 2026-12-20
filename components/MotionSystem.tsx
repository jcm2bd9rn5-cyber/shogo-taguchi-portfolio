// Lucian UX/UI Prompt #212 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#212
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionSystem() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector(".u212");
    const progress = header?.querySelector<HTMLElement>(".u212-pg");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!header || !progress) return;

    let last = window.scrollY;
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - last;
      last = y;
      distance = (delta > 0) === (distance > 0) ? distance + delta : delta;
      header.classList.toggle("is-solid", y > 20);
      if (y < 60 || distance < -6 || reducedMotion.matches) header.classList.remove("is-hide");
      else if (distance > 8) header.classList.add("is-hide");
      const scrollable = Math.max(1, root.scrollHeight - window.innerHeight);
      progress.style.transform = `scaleX(${Math.min(1, y / scrollable)})`;
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", schedule);
    update();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
      header.classList.remove("is-solid", "is-hide");
      progress.style.removeProperty("transform");
    };
  }, [pathname]);

  return null;
}
