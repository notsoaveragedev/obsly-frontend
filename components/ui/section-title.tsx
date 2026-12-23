import type { LucideIcon } from "lucide-react";

// card/section heading with an optional note and right-aligned action
type SectionTitleProps = {
  icon?: LucideIcon;
  note?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function SectionTitle({ icon: Icon, note, action, children }: SectionTitleProps) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-lg leading-tight font-semibold tracking-tight">
          {Icon && <Icon size={16} className="text-muted-foreground" />}
          {children}
        </h2>
        {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      </div>
      {action}
    </div>
  );
}
