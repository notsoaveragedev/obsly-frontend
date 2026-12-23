import { cn } from "@/lib/utils";

type FieldNoteProps = { id: string; error?: string; hint?: React.ReactNode };

// the line under a field: its error, or else its hint
export function FieldNote({ id, error, hint }: FieldNoteProps) {
  if (!error && !hint) return null;
  return (
    <p id={id} role={error ? "alert" : undefined} className={cn("mt-1.5 text-xs", error ? "font-medium text-danger" : "text-muted-foreground")}>
      {error ?? hint}
    </p>
  );
}
