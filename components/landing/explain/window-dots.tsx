import { cn } from "@/lib/utils";

export function WindowDots({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex gap-1.5", className)}>
      {[1, 2, 3].map((dot) => (
        <span key={dot} className="size-2.5 rounded-full bg-black/12" />
      ))}
    </span>
  );
}
