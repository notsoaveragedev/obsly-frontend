import { cn } from "@/lib/utils";

type BrushMeterProps = { label: string; value: number; max: number; className?: string };

// how much is used, as one brush stroke in the text colour
export function BrushMeter({ label, value, max, className }: BrushMeterProps) {
  const percent = Math.min(100, (value / max) * 100);
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(value, max)} className={cn("relative", className)}>
      <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-current opacity-20" />
      <span className="brush-stroke absolute inset-y-0 left-0 bg-current" style={{ width: `${percent}%` }} />
    </div>
  );
}
