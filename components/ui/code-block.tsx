import { cn } from "@/lib/utils";

// strings in cobalt, everything else in ink
const highlight = (line: string) =>
  line.split(/("[^"]*")/).map((part, i) =>
    part.startsWith('"') ? (
      <span key={i} className="text-primary">
        {part}
      </span>
    ) : (
      part
    ),
  );

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  return (
    <pre tabIndex={0} aria-label="Code" className={cn("ring-focus overflow-x-auto rounded-xl bg-muted p-4 font-mono text-[0.8125rem] leading-relaxed", className)}>
      {code.split("\n").map((line, i) => (
        <span key={i} className={cn("block min-h-[1lh]", line.trim().startsWith("//") && "text-muted-foreground")}>
          {highlight(line)}
        </span>
      ))}
    </pre>
  );
}
