"use client";

import { useEffect, useRef, useState } from "react";
import { KoiEngine } from "@/lib/koi/engine";

export function KoiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<KoiEngine | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    const engine = new KoiEngine(canvasRef.current);
    engineRef.current = engine;
    return () => {
      engineRef.current = null;
      engine.destroy();
    };
  }, []);

  function toggleMotion() {
    const next = !paused;
    engineRef.current?.setPaused(next);
    setPaused(next);
  }

  return (
    <figure className="koi-stage">
      <div className="koi-water">
        <canvas ref={canvasRef} className="koi-canvas" aria-hidden="true" />
      </div>
      <figcaption className="koi-caption">
        <span className="koi-label" lang="en"><span className="koi-dot" aria-hidden="true" /> ASCII KOI</span>
        <button className="hero-ascii-toggle" type="button" onClick={toggleMotion} aria-label={paused ? "鯉の動きを再開する" : "鯉の動きを一時停止する"}>
          <span className="koi-control-icon" data-paused={paused} aria-hidden="true" />
          <span>{paused ? "再開" : "一時停止"}</span>
        </button>
      </figcaption>
    </figure>
  );
}
