"use client";

import { ArrowUp } from "lucide-react";
import { QUESTIONS } from "@/lib/landing/ask";
import { Answer } from "./answer";
import type { useAskDemo } from "./use-ask-demo";

export function AskBox({ demo }: { demo: ReturnType<typeof useAskDemo> }) {
  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (demo.text.trim()) demo.submit();
  };

  return (
    <div className="flex min-w-0 flex-col">
      <form onSubmit={onSubmit} className="ask-field relative border-b border-(--line) p-5 lg:px-8 lg:py-6">
        <label htmlFor="ask-input" className="sr-only">
          Ask about the sample crash
        </label>
        <textarea
          id="ask-input"
          rows={2}
          value={demo.text}
          placeholder="Ask about this crash"
          onFocus={() => {
            if (!demo.isOwn) demo.write("");
          }}
          onChange={(event) => demo.write(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey) return;
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }}
          className="block h-[2lh] w-full resize-none bg-transparent pr-14 text-xl leading-tight font-medium tracking-tight outline-none placeholder:text-(--ink-soft) lg:h-[1lh] lg:pr-16 lg:text-[2rem]"
        />
        <button
          type="submit"
          aria-label="Ask"
          className="absolute top-1/2 right-4 grid -translate-y-1/2 lg:right-6 size-11 place-items-center rounded-xl bg-(--cobalt) text-white transition-colors hover:bg-(--cobalt-700) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cobalt)"
        >
          <ArrowUp size={20} />
        </button>
      </form>
      <div className="flex min-h-[36rem] flex-1 flex-col p-5 lg:min-h-[28rem] lg:p-8" aria-live={demo.isOwn ? "polite" : "off"}>
        <p className="mb-2 text-sm text-(--ink-soft)">Sample answer</p>
        {demo.isAnswered && <Answer key={demo.index} question={QUESTIONS[demo.index]} />}
      </div>
    </div>
  );
}
