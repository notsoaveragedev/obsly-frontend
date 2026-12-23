import { CodeText } from "@/components/issues/detail/code-text";
import { CopyButton } from "@/components/ui/copy-button";
import { SectionTitle } from "@/components/ui/section-title";
import type { Fix, IssueDetail } from "@/lib/mock/issue-details/types";
import { cn } from "@/lib/utils";

const lineStyle = (line: string) => (line.startsWith("+") ? "bg-(--cobalt-100) text-(--cobalt-700)" : "bg-muted text-muted-foreground");

function SuggestedFix({ fix }: { fix: Fix }) {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-border">
      <div className="flex items-center justify-between gap-4 border-b border-border py-1.5 pr-1.5 pl-4">
        <h3 className="min-w-0 truncate text-sm">
          <span className="font-semibold">Suggested fix</span> <span className="ml-1 font-mono text-xs text-muted-foreground">{fix.file}</span>
        </h3>
        <CopyButton text={fix.lines.join("\n")} label="Copy" what="suggested fix" className="min-h-9 px-2.5 text-sm" />
      </div>
      <pre tabIndex={0} aria-label="The change" className="ring-focus overflow-x-auto font-mono text-[0.8125rem] leading-8">
        <code className="block w-fit min-w-full">
          {fix.lines.map((line) => (
            <span key={line} className={cn("block px-4", lineStyle(line))}>
              {line}
            </span>
          ))}
        </code>
      </pre>
      <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">{fix.note}</p>
    </div>
  );
}

export function Cause({ detail }: { detail: IssueDetail }) {
  return (
    <section>
      <SectionTitle>Why it happens</SectionTitle>
      <p className="max-w-[68ch] leading-relaxed text-pretty">
        <CodeText>{detail.cause}</CodeText>
      </p>
      <SuggestedFix fix={detail.fix} />
    </section>
  );
}
