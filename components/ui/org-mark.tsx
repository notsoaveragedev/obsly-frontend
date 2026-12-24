import { PaintedPanel } from "@/components/painted-panel";
import { cn } from "@/lib/utils";

type OrgMarkProps = { name: string; logo?: string; className?: string };

// the logo, or the first letter on a small painting
export function OrgMark({ name, logo, className = "size-8 text-sm" }: OrgMarkProps) {
  return (
    <span
      aria-hidden
      className={cn("relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-cover bg-center font-semibold", className)}
      style={logo ? { backgroundImage: `url(${logo})` } : undefined}
    >
      {!logo && (
        <span className="brand grid size-full place-items-center bg-(--cobalt-deep)! text-white!">
          <PaintedPanel art="field" width={96} height={96} className="absolute inset-0 opacity-60" />
          <span className="relative">{[...name][0].toUpperCase()}</span>
        </span>
      )}
    </span>
  );
}
