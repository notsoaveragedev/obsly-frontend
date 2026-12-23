"use client";

import { cn } from "@/lib/utils";

export const CODE_LENGTH = 6;

type CodeInputProps = {
  ref: React.Ref<HTMLInputElement>;
  readOnly?: boolean;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

// digits always go at the end, where the next box is lit
const CARET_KEYS = ["ArrowLeft", "ArrowUp", "Home"];

// one real input under six drawn boxes, so paste, autofill and backspace just work
export function CodeInput({ ref, readOnly, value, onChange, error }: CodeInputProps) {
  return (
    <div>
      <label htmlFor="code" className="mb-2 block text-sm font-medium">
        {CODE_LENGTH}-digit code
      </label>
      <div className="relative">
        <input
          ref={ref}
          id="code"
          readOnly={readOnly}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))}
          onKeyDown={(e) => CARET_KEYS.includes(e.key) && e.preventDefault()}
          onSelect={(e) => e.currentTarget.setSelectionRange(value.length, value.length)}
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "code-error" : undefined}
          className="peer absolute inset-0 z-1 w-full cursor-text text-base opacity-0"
        />
        <div aria-hidden className="group flex gap-2 sm:gap-2.5" data-invalid={Boolean(error)}>
          {Array.from({ length: CODE_LENGTH }, (_, i) => (
            <span
              key={i}
              data-next={i === Math.min(value.length, CODE_LENGTH - 1)}
              className={cn(
                "code-box flex h-15 flex-1 items-center justify-center rounded-lg border font-mono text-2xl font-medium transition-colors sm:h-17",
                error ? "border-danger" : value[i] ? "border-primary" : "border-input",
              )}
            >
              {value[i]}
            </span>
          ))}
        </div>
      </div>
      {error && (
        <p id="code-error" role="alert" className="mt-2 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
