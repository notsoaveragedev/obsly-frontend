"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionTitle } from "@/components/ui/section-title";
import type { CodeLine, StackFrame } from "@/lib/mock/issue-details/types";
import { cn } from "@/lib/utils";

const place = ({ file, line }: StackFrame) => `${file}:${line}`;

function Source({ lines }: { lines: CodeLine[] }) {
  return (
    <pre tabIndex={0} aria-label="Source code" className="ring-focus overflow-x-auto border-t border-border py-2 font-mono text-[0.8125rem] leading-7">
      <code className="block w-fit min-w-full">
        {lines.map(({ n, t, err }) => (
          <span key={n} className={cn("flex gap-5 px-4", err && "bg-muted font-medium text-danger")}>
            <span className={cn("w-7 shrink-0 text-right select-none", !err && "text-muted-foreground")}>{n}</span>
            {t}
          </span>
        ))}
      </code>
    </pre>
  );
}

function OwnFrame({ frame, isFirst }: { frame: StackFrame; isFirst: boolean }) {
  return (
    <details open={isFirst} className="group border-b border-border last:border-b-0">
      <summary className="focus-visible:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-2 transition-colors hover:bg-muted [&::-webkit-details-marker]:hidden">
        <ChevronRight size={15} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
        <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3">
          <span className="font-medium">{frame.fn}</span>
          <span className="min-w-0 font-mono text-xs break-all text-muted-foreground">{place(frame)}</span>
        </span>
      </summary>
      {frame.context && <Source lines={frame.context} />}
    </details>
  );
}

function LibraryFrame({ frame }: { frame: StackFrame }) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 border-t border-border px-4 py-3 text-sm text-muted-foreground">
      {frame.fn} <span className="font-mono text-xs break-all">{place(frame)}</span>
    </li>
  );
}

export function StackTrace({ title, stack }: { title: string; stack: StackFrame[] }) {
  const [isLibraryShown, setIsLibraryShown] = useState(false);
  const own = stack.filter((frame) => frame.inApp);
  const library = stack.filter((frame) => !frame.inApp);
  const text = [title, ...stack.map((frame) => `    at ${frame.fn} (${place(frame)})`)].join("\n");

  return (
    <section>
      <SectionTitle note="Your code first, with the line that failed" action={<CopyButton text={text} label="Copy" what="stack trace" className="min-h-9 px-2.5 text-sm" />}>
        Stack trace
      </SectionTitle>
      <div className="overflow-hidden rounded-xl border border-border">
        {own.map((frame, i) => (
          <OwnFrame key={frame.fn} frame={frame} isFirst={i === 0} />
        ))}
      </div>
      <button
        aria-expanded={isLibraryShown}
        onClick={() => setIsLibraryShown((shown) => !shown)}
        className="ring-focus mt-2 min-h-10 rounded-lg px-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        {isLibraryShown ? "Hide" : "Show"} {library.length} library {library.length === 1 ? "frame" : "frames"}
      </button>
      {isLibraryShown && (
        <ul className="mt-1 overflow-hidden rounded-xl border border-border *:first:border-t-0">
          {library.map((frame) => (
            <LibraryFrame key={frame.fn} frame={frame} />
          ))}
        </ul>
      )}
    </section>
  );
}
