import { cn } from "@/lib/utils";

// bordered surface used across the app; highlight tints it for what Obsly wrote
type CardProps = React.ComponentProps<"div"> & { highlight?: boolean };

export function Card({ className, highlight, ...props }: CardProps) {
  return (
    <div
      className={cn("rounded-xl border border-border bg-card text-card-foreground", highlight && "bg-(--cobalt-50)", className)}
      {...props}
    />
  );
}
