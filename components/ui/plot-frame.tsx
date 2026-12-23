"use client";

import { useState } from "react";
import { axisTicks, bucketLabel } from "@/lib/overview/axis";
import { rangeHours, type Range } from "@/lib/overview/timeline";
import { cn } from "@/lib/utils";

export type Mark = { label: string; hoursAgo: number };

function MarkLine({ label, hoursAgo, hours }: Mark & { hours: number }) {
  return (
    <div className="pointer-events-none absolute -top-1.5 bottom-0 border-l border-foreground/45" style={{ left: `${(1 - hoursAgo / hours) * 100}%` }}>
      <span className="absolute -top-5 right-0 text-xs whitespace-nowrap text-muted-foreground">{label}</span>
    </div>
  );
}

// sits beside the bucket, on whichever side has more room, and never leaves the chart; 11rem is its own width
function tooltipPosition(index: number, buckets: number) {
  const beside = (percent: number) => `clamp(0px, ${percent}% + 0.5rem, 100% - 11rem)`;
  return index < buckets / 2 ? { left: beside(((index + 1) / buckets) * 100) } : { right: beside((1 - index / buckets) * 100) };
}

type PlotFrameProps = {
  label: string;
  range: Range;
  // the value axis, from the top line to the bottom one
  scale: string[];
  mark?: Mark;
  // on a narrow chart only every second label fits
  isNarrow?: boolean;
  className?: string;
  // the same reading for screen readers and for the tooltip
  valueText: (index: number) => string;
  tooltip: (index: number) => React.ReactNode;
  children: (active: number | null) => React.ReactNode;
};

// everything around a chart over time: axes, release mark, tooltip and arrow keys
export function PlotFrame({ label, range, scale, mark, isNarrow, className = "h-60", valueText, tooltip, children }: PlotFrameProps) {
  const [active, setActive] = useState<number | null>(null);
  const last = range.buckets - 1;
  const ticks = axisTicks(range).filter((_, i) => !isNarrow || i % 2 === 0);

  const readAt = (e: React.PointerEvent) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(((e.clientX - left) / width) * range.buckets);
    setActive(Math.min(last, Math.max(0, index)));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setActive(null);
    const current = active ?? last;
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(Math.min(last, Math.max(0, next)));
  };

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
      <div className={cn("flex flex-col justify-between text-right text-xs text-muted-foreground tabular-nums", className)}>
        {scale.map((value, i) => (
          <span key={i} className="-my-2 leading-4">
            {value}
          </span>
        ))}
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label={`${label}, use the arrow keys to read each point`}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active ?? last}
        aria-valuetext={`${bucketLabel(active ?? last, range)}: ${valueText(active ?? last)}`}
        onKeyDown={onKeyDown}
        onFocus={() => setActive((current) => current ?? last)}
        onBlur={() => setActive(null)}
        onPointerDown={readAt}
        onPointerMove={readAt}
        onPointerLeave={() => setActive(null)}
        className={cn("ring-focus relative touch-pan-y rounded-md", className)}
      >
        <div aria-hidden className="absolute inset-0 flex flex-col justify-between">
          {scale.map((_, line) => (
            <span key={line} className="h-px bg-[hsl(var(--grid))]" />
          ))}
        </div>
        {children(active)}
        {mark && <MarkLine {...mark} hours={rangeHours(range)} />}

        {active !== null && (
          <div
            className="pointer-events-none absolute top-3 z-10 w-44 rounded-xl border border-border bg-popover p-3 text-sm shadow-lg"
            style={tooltipPosition(active, range.buckets)}
          >
            <p className="mb-1.5 text-xs text-muted-foreground">{bucketLabel(active, range)}</p>
            {tooltip(active)}
          </div>
        )}
      </div>

      <div className="relative col-start-2 mt-2.5 h-4 text-xs whitespace-nowrap text-muted-foreground">
        {ticks.map(({ label: tick, position }) => (
          <span key={tick} className="absolute -translate-x-1/2 last:data-end:-translate-x-full" data-end={position === 100 || undefined} style={{ left: `${position}%` }}>
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}

export function PlotRow({ label, value }: { label: string; value: string }) {
  return (
    <p className="mt-1 flex justify-between gap-3">
      {label} <b className="font-semibold tabular-nums">{value}</b>
    </p>
  );
}
