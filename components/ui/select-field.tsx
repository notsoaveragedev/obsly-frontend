"use client";

import { useId } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldNote } from "@/components/ui/field-note";

type Option = { value: string; label: string };

// reusable labeled select with optional icon and error
type SelectFieldProps = React.ComponentProps<"select"> & {
  label?: string;
  icon?: LucideIcon;
  error?: string;
  placeholder?: string;
  options: Option[];
  containerClassName?: string;
};

export function SelectField({
  label,
  icon: Icon,
  error,
  placeholder,
  options,
  className,
  containerClassName,
  value,
  ...props
}: SelectFieldProps) {
  const id = useId();
  const noteId = `${id}-note`;

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <div
        className={cn(
          "relative flex h-11 items-center gap-2.5 rounded-lg border bg-card px-3 transition focus-within:ring-2",
          error
            ? "border-danger focus-within:ring-danger/25"
            : "border-input focus-within:border-primary focus-within:ring-ring/25",
          containerClassName,
        )}
      >
        {Icon && <Icon size={16} className="shrink-0 text-muted-foreground" />}
        <select
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? noteId : undefined}
          className={cn(
            "h-full w-full cursor-pointer appearance-none bg-transparent text-base outline-none sm:text-sm",
            value ? "text-foreground" : "text-muted-foreground",
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-foreground">
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="pointer-events-none shrink-0 text-muted-foreground" />
      </div>
      <FieldNote id={noteId} error={error} />
    </div>
  );
}
