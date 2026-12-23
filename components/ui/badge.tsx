import { cn } from "@/lib/utils";

// small status tag used across issues, metrics, and headers
const TONE = {
  muted: "bg-muted text-muted-foreground border-transparent",
  outline: "bg-transparent text-muted-foreground border-border",
  error: "bg-muted text-danger border-transparent",
  warn: "bg-muted text-warn border-transparent",
  ok: "bg-muted text-ok border-transparent",
  brand: "bg-(--cobalt-100) text-(--cobalt-700) border-transparent",
};

type BadgeProps = React.ComponentProps<"span"> & {
  tone?: keyof typeof TONE;
  dot?: boolean;
};

export function Badge({ tone = "muted", dot, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-1.5 py-1 text-xs font-medium leading-none",
        TONE[tone],
        className,
      )}
      {...props}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
