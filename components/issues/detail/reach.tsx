import { SectionTitle } from "@/components/ui/section-title";
import type { IssueDetail } from "@/lib/mock/issue-details/types";
import { cn } from "@/lib/utils";

function Step({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-border py-4 last:border-b sm:grid-cols-[8rem_minmax(0,1fr)]">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="min-w-0 space-y-2">{children}</dd>
    </div>
  );
}

const Mono = ({ children }: { children: string }) => <span className="font-mono text-[0.8125rem] break-words">{children}</span>;

// the way from a click to the crash: page, request, server
export function Reach({ detail: { triggers, request, backend } }: { detail: IssueDetail }) {
  return (
    <section>
      <SectionTitle note="Use this to make it happen yourself">How people get here</SectionTitle>
      <dl>
        <Step label="On the page">
          {triggers.map(({ page, route, element }) => (
            <p key={route}>
              {page} <Mono>{route}</Mono>
              <span className="block text-sm text-muted-foreground">{element}</span>
            </p>
          ))}
        </Step>
        <Step label="Request">
          {request ? (
            <p>
              <Mono>{`${request.method} ${request.path}`}</Mono>
              <span className={cn("block text-sm", request.isFailed ? "text-danger" : "text-muted-foreground")}>{request.status}</span>
            </p>
          ) : (
            <p className="text-muted-foreground">None. It happens while the page is drawn.</p>
          )}
        </Step>
        <Step label="On the server">
          {backend ? (
            <p>
              {backend.service} <Mono>{`${backend.file}, ${backend.handler}`}</Mono>
              <span className="block text-sm text-muted-foreground">{backend.note}</span>
            </p>
          ) : (
            <p className="text-muted-foreground">Not involved.</p>
          )}
        </Step>
      </dl>
    </section>
  );
}
