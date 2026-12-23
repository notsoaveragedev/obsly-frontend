import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const RULES = [
  { label: "8 characters", test: (v: string) => v.length >= 8 },
  { label: "Upper and lower case", test: (v: string) => /[A-Z]/.test(v) && /[a-z]/.test(v) },
  { label: "A number", test: (v: string) => /\d/.test(v) },
  { label: "A symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

// says what the password still needs instead of scoring it
export function PasswordRules({ id, value }: { id: string; value: string }) {
  return (
    <ul id={id} className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
      {RULES.map(({ label, test }) => {
        const isMet = test(value);
        return (
          <li key={label} className={cn("flex items-center gap-1.5 transition-colors", isMet ? "text-primary" : "text-muted-foreground")}>
            <span className={cn("flex size-3.5 items-center justify-center rounded-full border", isMet ? "border-primary bg-primary text-primary-foreground" : "border-input")}>
              {isMet && <Check size={9} strokeWidth={4} aria-hidden />}
            </span>
            {label}
            <span className="sr-only">{isMet ? ", done" : ", missing"}</span>
          </li>
        );
      })}
    </ul>
  );
}
