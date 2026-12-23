import type { Issue } from "@/lib/mock/issues";
import { SHARES, type Dimension } from "@/lib/mock/shares";
import { ALL_TIME, timeline, type Range } from "@/lib/overview/timeline";

export type Slice = { name: string; events: number; share: number; lead: string };

// splits a total by percentages without losing an event to rounding
function split(total: number, shares: Record<string, number>) {
  let seen = 0;
  return Object.entries(shares).map(([name, share]) => {
    const before = Math.round((seen / 100) * total);
    seen += share;
    return { name, events: Math.round((seen / 100) * total) - before };
  });
}

// the biggest groups first, each with the issue that adds the most to it
export function breakDown(issues: Issue[], range: Range, dimension: Dimension): Slice[] {
  const parts = issues.flatMap((issue) =>
    split(timeline(issue, range, ALL_TIME).total, SHARES[dimension][issue.id] ?? {}).map((part) => ({ ...part, id: issue.id })),
  );
  const total = parts.reduce((sum, { events }) => sum + events, 0);
  const names = [...new Set(parts.map(({ name }) => name))];

  return names
    .map((name) => {
      const own = parts.filter((part) => part.name === name).sort((a, b) => b.events - a.events);
      const events = own.reduce((sum, part) => sum + part.events, 0);
      return { name, events, share: (events / total) * 100, lead: own[0].id };
    })
    .filter(({ events }) => events > 0)
    .sort((a, b) => b.events - a.events);
}
