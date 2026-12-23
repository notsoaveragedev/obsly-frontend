import { cn } from "@/lib/utils";

type ChoiceTabsProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

export function ChoiceTabs({ label, options, value, onChange }: ChoiceTabsProps) {
  return (
    <div role="group" aria-label={label} className="flex gap-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-9 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-(--cobalt)",
            option.value === value ? "bg-(--cobalt-100) text-(--cobalt-700)" : "text-(--ink-soft) hover:bg-(--stone)",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
