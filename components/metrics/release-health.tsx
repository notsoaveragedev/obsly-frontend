import Link from "next/link";
import { SectionTitle } from "@/components/ui/section-title";
import { StatusDot } from "@/components/ui/status-dot";
import type { ReleaseHealth as Release } from "@/lib/metrics/releases";
import { formatCount, formatPercent } from "@/lib/overview/format";

const COLUMNS = "md:grid-cols-[minmax(0,1fr)_7rem_8rem_6rem_6rem]";

function runningFor({ fromHoursAgo, toHoursAgo }: Release) {
  const age = (hours: number) => (hours < 48 ? `${hours} hours` : `${Math.round(hours / 24)} days`);
  return toHoursAgo ? `Replaced ${age(toHoursAgo)} ago` : `Running for ${age(fromHoursAgo)}`;
}

const perHour = (events: number) => (events > 0 && events < 10 ? events.toFixed(1) : formatCount(Math.round(events)));

function Figure({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="tabular-nums md:text-right">
      <span className="block text-xs text-muted-foreground md:sr-only">{label}</span>
      {children}
    </span>
  );
}

function ReleaseRow({ release }: { release: Release }) {
  const { name, environment, crashFree, eventsPerHour, isNew, cameBack, worseThan } = release;
  return (
    <li className="border-t border-border last:border-b">
      <Link
        href={`/issues?q=release:${name}`}
        className={`ring-focus group grid grid-cols-2 items-center gap-x-6 gap-y-3 rounded-lg py-4 sm:grid-cols-4 ${COLUMNS}`}
      >
        <span className="col-span-full min-w-0 md:col-span-1">
          <span className="flex items-center gap-2.5">
            <StatusDot tone={worseThan ? "error" : "ok"} label={worseThan ? "Worse" : "Fine"} />
            <span className="font-medium underline-offset-4 group-hover:underline">{name}</span>
            <span className="text-sm text-muted-foreground">{environment}</span>
          </span>
          <span className="mt-0.5 block pl-4.5 text-sm text-muted-foreground">
            {worseThan ? `Crashes more often than ${worseThan}` : runningFor(release)}
          </span>
        </span>
        <Figure label="Crash-free">
          <span className="text-lg font-semibold tracking-tight">{formatPercent(crashFree, 1)}</span>
        </Figure>
        <Figure label="Errors an hour">{perHour(eventsPerHour)}</Figure>
        <Figure label="New issues">{isNew}</Figure>
        <Figure label="Came back">{cameBack}</Figure>
      </Link>
    </li>
  );
}

export function ReleaseHealth({ releases }: { releases: Release[] }) {
  return (
    <section>
      <SectionTitle note="How each version behaved while it was running">Releases</SectionTitle>
      <div aria-hidden className={`hidden gap-x-6 pb-2.5 text-right text-sm text-muted-foreground md:grid ${COLUMNS}`}>
        <span className="text-left">Release</span>
        <span>Crash-free</span>
        <span>Errors an hour</span>
        <span>New issues</span>
        <span>Came back</span>
      </div>
      <ul>
        {releases.map((release) => (
          <ReleaseRow key={release.name} release={release} />
        ))}
      </ul>
    </section>
  );
}
