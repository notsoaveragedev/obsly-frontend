import { linePath } from "@/lib/landing/chart";

const SIZE = { w: 92, h: 26 };

type TrendProps = { values: number[]; isError?: boolean };

export function Trend({ values, isError }: TrendProps) {
  const box = { ...SIZE, min: Math.min(...values), max: Math.max(...values) };
  return (
    <svg width={SIZE.w} height={SIZE.h + 4} viewBox={`0 -2 ${SIZE.w} ${SIZE.h + 4}`} fill="none" aria-hidden>
      <path d={linePath(values, box)} stroke={isError ? "var(--vermilion)" : "var(--cobalt-400)"} strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
