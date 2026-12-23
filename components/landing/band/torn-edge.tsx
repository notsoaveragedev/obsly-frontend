import { cn } from "@/lib/utils";
import { tornPath } from "@/lib/landing/torn-edge";

const HEIGHT = 44;
const FIBRES = tornPath(4, 15, 7, HEIGHT);
const SHEET = tornPath(4, 22, 9, HEIGHT);

// pale paper fibres show along the rip, then the dark sheet
export function TornEdge({ side }: { side: "top" | "bottom" }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 1440 ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn("absolute inset-x-0 h-8 w-full lg:h-11", side === "top" ? "bottom-[calc(100%-1px)]" : "top-[calc(100%-1px)] rotate-180")}
    >
      <path d={FIBRES} fill="#c9c9c4" />
      <path d={SHEET} fill="var(--night)" />
    </svg>
  );
}
