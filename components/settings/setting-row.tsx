type SettingRowProps = { label: string; note?: React.ReactNode; children: React.ReactNode };

// what a setting is on the left, how to change it on the right
export function SettingRow({ label, note, children }: SettingRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border py-4 last:border-b">
      <div className="min-w-0 flex-1 basis-60">
        <p className="font-medium">{label}</p>
        {note && <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{note}</p>}
      </div>
      {children}
    </div>
  );
}
