type SettingRowProps = {
  label: string;
  hint?: string;
  children?: React.ReactNode;
};

// label + hint on the left, control on the right; divider between rows
export function SettingRow({ label, hint, children }: SettingRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3.5 last:border-0">
      <div className="min-w-0">
        <div className="text-[0.8125rem] font-medium">{label}</div>
        {hint && <div className="mt-0.5 text-[0.75rem] text-muted-foreground">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
