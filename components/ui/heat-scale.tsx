import { cn } from "@/lib/utils";

const SHADES = ["bg-muted", "bg-(--cobalt-100)", "bg-(--cobalt-200)", "bg-(--cobalt-400)", "bg-(--chart-lead)"];
const STEPS = [0, 0.15, 0.35, 0.6];

// empty has its own shade; the rest is a share of the busiest cell
export const shadeOf = (count: number, max: number) => SHADES[count ? STEPS.filter((step) => count / max > step).length : 0];

// for counts with one huge peak: keeps the small ones apart too
export const softShadeOf = (count: number, max: number) => shadeOf(Math.sqrt(count), Math.sqrt(max));

export function HeatScale() {
  return (
    <p aria-hidden className="flex items-center gap-1.5">
      Fewer
      {SHADES.map((shade) => (
        <span key={shade} className={cn("size-3 rounded-[3px]", shade)} />
      ))}
      More
    </p>
  );
}
