"use client";

import { useEffect, useRef } from "react";
import { drawTrails, paintGround, paintTree, type Ctx } from "./scene";

const MAX_PIXEL_RATIO = 2;

function prepare(canvas: HTMLCanvasElement, w: number, h: number): Ctx {
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

// three stacked canvases: still ground, moving trails, still tree
export function LightTrails() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLCanvasElement>(null);
  const trailsRef = useRef<HTMLCanvasElement>(null);
  const treeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let size = { w: 0, h: 0 };
    let trails: Ctx | null = null;
    let visible = false;
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (!trails) return;
      trails.clearRect(0, 0, size.w, size.h);
      drawTrails(trails, size.w, size.h, (performance.now() - start) / 1000);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      if (!w || !h || (w === size.w && h === size.h)) return;
      size = { w, h };
      paintGround(prepare(groundRef.current!, w, h), w, h);
      paintTree(prepare(treeRef.current!, w, h), w, h);
      trails = prepare(trailsRef.current!, w, h);
      if (!frame) draw();
    });

    // the trails only move while the footer is near the screen
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !still && !frame) frame = requestAnimationFrame(draw);
      },
      { rootMargin: "120px" },
    );

    resize.observe(wrap);
    watch.observe(wrap);
    return () => {
      resize.disconnect();
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label="Red, white and blue light trails circling a lone tree at night"
      className="absolute inset-x-0 bottom-0 h-110 sm:h-full *:absolute *:inset-0 *:size-full"
    >
      <canvas ref={groundRef} />
      <canvas ref={trailsRef} />
      <canvas ref={treeRef} />
    </div>
  );
}
