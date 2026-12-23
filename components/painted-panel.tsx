"use client";

import { useEffect } from "react";
import { useInView } from "@/lib/use-in-view";
import { ART, type ArtName } from "@/lib/art";
import { runPainting } from "@/lib/art/run-painting";
import { cn } from "@/lib/utils";

const BASE_COLOR: Record<ArtName, string> = {
  fault: "var(--cobalt)",
  stack: "#dcdbd5",
  trail: "var(--cobalt-700)",
  strata: "var(--cobalt)",
  dusk: "linear-gradient(#fff, var(--cobalt) 40%, var(--night) 90%)",
  valleySky: "linear-gradient(var(--cobalt-200), #f7f4ee 45%)",
  valleyFar: "none",
  valleyNear: "none",
  storm: "var(--cobalt-100)",
  lines: "none",
  paper: "#f7f6f2",
  gather: "none",
  field: "var(--cobalt-deep)",
  path: "none",
  water: "var(--cobalt-400)",
  ink: "none",
  night: "var(--cobalt-deep)",
};

type PaintedPanelProps = {
  art: ArtName;
  width?: number;
  height?: number;
  // how long the strokes take to land; only for the painters that can be paced
  seconds?: number;
  // how far outside (or inside) the viewport the painting starts
  margin?: string;
  className?: string;
};

// painted once at a fixed size, then moved around as a plain bitmap
export function PaintedPanel({ art, width = 480, height = 640, seconds = 0, margin = "600px", className }: PaintedPanelProps) {
  const { ref, seen } = useInView<HTMLCanvasElement>(margin);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!seen || !canvas || !ctx) return;
    const scale = canvas.width / width;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);
    const strokes = ART[art](ctx, width, height);
    if (!strokes) return;
    // people who ask for less motion only get to see the finished picture
    canvas.dataset.painting = "true";
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return runPainting(strokes, isStill ? 0 : seconds, () => delete canvas.dataset.painting);
  }, [art, width, height, seconds, seen, ref]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      width={width * 2}
      height={height * 2}
      style={{ background: BASE_COLOR[art] }}
      className={cn("block size-full object-cover motion-reduce:data-painting:invisible", className)}
    />
  );
}
