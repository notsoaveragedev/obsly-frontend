"use client";

import { useState } from "react";
import { CopyButton } from "@/components/ui/copy-button";

type CopyFieldProps = { label: string; note?: string; value: string; secret?: boolean };

// labelled read-only value with copy, and show/hide for secrets
export function CopyField({ label, note, value, secret }: CopyFieldProps) {
  const [isShown, setIsShown] = useState(!secret);

  return (
    <div className="min-w-0">
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-1.5 flex min-h-11 items-center gap-1 rounded-xl border border-border pr-1.5 pl-3.5">
        <span className="min-w-0 flex-1 truncate font-mono text-[0.8125rem]">{isShown ? value : "•".repeat(24)}</span>
        {secret && (
          <button
            type="button"
            aria-label={`${isShown ? "Hide" : "Show"} ${label}`}
            onClick={() => setIsShown((shown) => !shown)}
            className="ring-focus h-8 rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {isShown ? "Hide" : "Show"}
          </button>
        )}
        <CopyButton text={value} label="Copy" what={label} className="h-8 px-2.5 text-sm" />
      </div>
      {note && <p className="mt-1.5 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}
