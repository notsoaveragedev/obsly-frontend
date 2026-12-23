"use client";

import { useState } from "react";

export function CopyText({ text }: { text: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="h-9 w-20 shrink-0 rounded-lg bg-(--cobalt) text-sm font-medium text-white transition-colors hover:bg-(--cobalt-700) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cobalt)"
    >
      <span aria-live="polite">{isCopied ? "Copied" : "Copy"}</span>
    </button>
  );
}
