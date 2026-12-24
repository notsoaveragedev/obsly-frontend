import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = { label: string; checked: boolean; isMixed?: boolean; onChange: () => void; children?: React.ReactNode };

// the hit area is larger than the box, and includes the words beside it when there are any
export function Checkbox({ label, checked, isMixed = false, onChange, children }: CheckboxProps) {
  const Mark = isMixed ? Minus : Check;
  return (
    <label className={cn("flex shrink-0 cursor-pointer items-center", children && "w-full gap-1")}>
      <span className="relative flex size-10 shrink-0 items-center justify-center">
        <input
          type="checkbox"
          aria-label={label}
          checked={checked}
          ref={(input) => {
            if (input) input.indeterminate = isMixed;
          }}
          onChange={onChange}
          className="ring-focus peer size-4.5 cursor-pointer appearance-none rounded-[5px] border border-foreground/45 bg-background checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary"
        />
        <Mark size={13} strokeWidth={3} className="pointer-events-none absolute text-primary-foreground opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-100" />
      </span>
      {children}
    </label>
  );
}
