"use client";

import { useInView } from "@/components/landing/use-in-view";
import { duskWave } from "@/lib/landing/art/dusk";

const SIZE = { w: 1440, h: 1000 };
// the slice of the painting above the copy
const SKY = { top: 60, height: 440 };
const SIGNALS = [
  { depth: 0.24, color: "#ffffff", seconds: 13, delay: -3 },
  { depth: 0.3, color: "var(--cobalt-200)", seconds: 17, delay: -11 },
  { depth: 0.36, color: "#ffffff", seconds: 11, delay: -6 },
  { depth: 0.42, color: "var(--cobalt-400)", seconds: 21, delay: -15 },
];

function wavePath(depth: number) {
  const points = Array.from({ length: 49 }, (_, i) => {
    const x = i / 48;
    return `${(x * SIZE.w).toFixed(0)} ${((depth + duskWave(x, depth)) * SIZE.h).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
}

// events passing by above the copy, never behind it
export function Signals() {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-paused={!inView} aria-hidden className="relative min-h-0 flex-1">
      <svg viewBox={`0 ${SKY.top} ${SIZE.w} ${SKY.height}`} preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
        {SIGNALS.map(({ depth, color, seconds, delay }) => (
          <path
            key={depth}
            d={wavePath(depth)}
            pathLength="100"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            className="closing-signal"
            style={{ animationDuration: `${seconds}s`, animationDelay: `${delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
