import { cn } from "@/lib/utils";

const TONES = {
  neutral: "bg-(--stone) text-(--ink-soft)",
  selected: "bg-(--cobalt-100) text-(--cobalt-700)",
};

type TagProps = { tone?: keyof typeof TONES; className?: string; children: React.ReactNode };

export function Tag({ tone = "neutral", className, children }: TagProps) {
  return (
    <span className={cn("inline-block rounded-md px-1.5 py-0.5 font-mono text-xs whitespace-nowrap", TONES[tone], className)}>{children}</span>
  );
}
