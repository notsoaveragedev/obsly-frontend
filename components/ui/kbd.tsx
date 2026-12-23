import { cn } from "@/lib/utils";

export function Kbd({ className, children }: { className?: string; children: React.ReactNode }) {
  return <kbd className={cn("rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground", className)}>{children}</kbd>;
}
