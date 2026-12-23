"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { CodeText } from "@/components/issues/detail/code-text";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { answerFor, QUESTIONS } from "@/lib/issues/ask";
import type { IssueDetail } from "@/lib/mock/issue-details/types";
import type { Issue } from "@/lib/mock/issues";

type AskPanelProps = { open: boolean; onOpenChange: (open: boolean) => void; issue: Issue; detail: IssueDetail };

export function AskPanel({ open, onOpenChange, issue, detail }: AskPanelProps) {
  const [asked, setAsked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [asked]);

  const ask = (question: string) => {
    setAsked([...asked, question]);
    setDraft("");
    input.current?.focus();
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.trim()) ask(draft.trim());
  };

  const form = (
    <form onSubmit={send} className="flex w-full items-center gap-2 rounded-xl border border-border bg-background p-1 pl-3.5 focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/15">
      <input
        ref={input}
        aria-label="Your question"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Ask about this issue"
        className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
      />
      <Button type="submit" size="icon-xl" aria-label="Ask" disabled={!draft.trim()}>
        <ArrowUp />
      </Button>
    </form>
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent initialFocus={input} title="Ask about this issue" subtitle={`${issue.id}, ${issue.type}`} footer={form}>
        <div aria-live="polite" className="space-y-6">
          {asked.map((question, i) => (
            <div key={i}>
              <p className="font-medium">{question}</p>
              <p className="mt-1.5 leading-relaxed break-words text-muted-foreground">
                <CodeText>{answerFor(question, issue, detail)}</CodeText>
              </p>
            </div>
          ))}
        </div>
        <ul className={asked.length ? "mt-8" : ""}>
          {QUESTIONS.filter((question) => !asked.includes(question)).map((question) => (
            <li key={question} className="border-t border-border last:border-b">
              <button onClick={() => ask(question)} className="ring-focus min-h-12 w-full rounded-lg text-left font-medium text-primary underline-offset-4 hover:underline">
                {question}
              </button>
            </li>
          ))}
        </ul>
        <div ref={end} />
      </SheetContent>
    </Sheet>
  );
}
