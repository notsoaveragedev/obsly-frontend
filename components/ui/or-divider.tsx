import { Separator } from "@/components/ui/separator";

// labelled divider: line — text — line
export function OrDivider({ label = "or use your email" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3">
      <Separator className="flex-1" />
      <span className="text-sm text-muted-foreground">
        {label}
      </span>
      <Separator className="flex-1" />
    </div>
  );
}
