"use client";

import { PlotFrame, type Mark } from "@/components/ui/plot-frame";
import { linePath } from "@/lib/chart";
import type { Range } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

const DOT = "absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-background";

type LinePlotProps = {
  label: string;
  range: Range;
  values: number[];
  // the same line one period earlier, drawn behind it
  before: number[];
  min: number;
  max: number;
  // the buckets to shade, and the one that stands out most
  band?: { from: number; to: number; peak: number };
  mark?: Mark;
  className?: string;
  format: (value: number) => string;
  children: (index: number) => React.ReactNode;
};

export function LinePlot({ values, before, min, max, band, format, children, ...frame }: LinePlotProps) {
  const last = values.length - 1;
  const box = { w: last, h: 100, min, max };
  // points sit in the middle of their bucket, so the drawing starts half a bucket in
  const inset = `${50 / values.length}%`;

  const place = (index: number) => ({
    left: `${((index + 0.5) / values.length) * 100}%`,
    bottom: `${((values[index] - min) / (max - min)) * 100}%`,
  });

  return (
    <PlotFrame {...frame} scale={[max, (max + min) / 2, min].map(format)} valueText={(i) => `${format(values[i])}, before ${format(before[i])}`} tooltip={children}>
      {(active) => (
        <div aria-hidden>
          {band && (
            <div
              className="absolute inset-y-0 bg-foreground/5"
              style={{ left: `${(band.from / values.length) * 100}%`, right: `${(1 - (band.to + 1) / values.length) * 100}%` }}
            />
          )}
          <div className="absolute inset-y-0" style={{ left: inset, right: inset }}>
            <svg viewBox={`0 0 ${last} 100`} preserveAspectRatio="none" fill="none" className="size-full overflow-visible">
              <path d={linePath(before, box)} className="stroke-muted-foreground" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
              <path d={linePath(values, box)} stroke="var(--chart-lead)" strokeWidth="2.25" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          {active !== null && <span className="absolute inset-y-0 w-px bg-foreground/30" style={{ left: place(active).left }} />}
          {band && <span className={cn(DOT, "bg-(--vermilion)")} style={place(band.peak)} />}
          {active !== null && <span className={cn(DOT, "bg-(--chart-lead)")} style={place(active)} />}
        </div>
      )}
    </PlotFrame>
  );
}
