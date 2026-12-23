import { cn } from "@/lib/utils";

const TONE = { error: "bg-(--vermilion)", warning: "bg-(--warning)", ok: "bg-(--resolved)", off: "bg-foreground/30" };

type StatusDotProps = { tone: keyof typeof TONE; label: string; className?: string };

// a small still mark; the label says the same thing to screen readers
export function StatusDot({ tone, label, className }: StatusDotProps) {
  return (
    <span className={cn("size-2 shrink-0 rounded-full", TONE[tone], className)}>
      <span className="sr-only">{label}</span>
    </span>
  );
}
