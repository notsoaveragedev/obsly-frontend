import { Check, Minus } from "lucide-react";

type CheckboxProps = { label: string; checked: boolean; isMixed?: boolean; onChange: () => void };

// the label is the hit area, larger than the box itself
export function Checkbox({ label, checked, isMixed = false, onChange }: CheckboxProps) {
  const Mark = isMixed ? Minus : Check;
  return (
    <label className="relative flex size-10 shrink-0 cursor-pointer items-center justify-center">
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
    </label>
  );
}
