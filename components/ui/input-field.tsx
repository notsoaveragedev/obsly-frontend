"use client";

import { useId, useState } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldNote } from "@/components/ui/field-note";

// reusable labeled input with optional icon, password toggle, hint, and error
type InputFieldProps = React.ComponentProps<"input"> & {
  label?: string;
  icon?: LucideIcon;
  right?: React.ReactNode;
  hint?: React.ReactNode;
  error?: string;
  containerClassName?: string;
};

export function InputField({
  label,
  icon: Icon,
  right,
  hint,
  error,
  type = "text",
  id,
  className,
  containerClassName,
  "aria-describedby": describedBy,
  ...props
}: InputFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const noteId = `${inputId}-note`;
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && show ? "text" : type;

  return (
    <div>
      {(label || right) && (
        <div className="mb-1.5 flex items-center justify-between gap-3">
          {label && (
            <label htmlFor={inputId} className="text-sm font-medium text-foreground">
              {label}
            </label>
          )}
          {right}
        </div>
      )}
      <div
        className={cn(
          "flex h-11 items-center gap-2.5 rounded-lg border bg-card px-3 transition focus-within:ring-2",
          error
            ? "border-danger focus-within:ring-danger/25"
            : "border-input focus-within:border-primary focus-within:ring-ring/25",
          containerClassName,
        )}
      >
        {Icon && <Icon size={16} className="shrink-0 text-muted-foreground" />}
        <input
          id={inputId}
          type={inputType}
          aria-invalid={Boolean(error)}
          aria-describedby={cn((error || hint) && noteId, describedBy) || undefined}
          spellCheck={type === "email" || isPassword ? false : undefined}
          className={cn(
            "h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm",
            className,
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow((s) => !s)}
            className="ring-focus -mr-2.5 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      <FieldNote id={noteId} error={error} hint={hint} />
    </div>
  );
}
