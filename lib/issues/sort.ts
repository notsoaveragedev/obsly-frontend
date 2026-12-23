import type { Issue } from "@/lib/mock/issues";
import { hoursAgo } from "@/lib/overview/timeline";

export const SORTS = [
  { value: "events", label: "Most events" },
  { value: "users", label: "Most users" },
  { value: "recent", label: "Last seen" },
  { value: "newest", label: "Newest first" },
];

const COMPARE: Record<string, (a: Issue, b: Issue) => number> = {
  events: (a, b) => b.events - a.events,
  users: (a, b) => b.users - a.users,
  recent: (a, b) => hoursAgo(a.lastSeen) - hoursAgo(b.lastSeen),
  newest: (a, b) => hoursAgo(a.firstSeen) - hoursAgo(b.firstSeen),
};

export const sortIssues = (issues: Issue[], sort: string) => issues.toSorted(COMPARE[sort]);
