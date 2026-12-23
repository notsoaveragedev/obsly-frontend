import { seeded } from "@/lib/art/brush";

export const FLOW_TABS = [
  { id: "issues", name: "Issues", summary: "One row for each problem, however many times it fired." },
  { id: "detail", name: "Issue detail", summary: "The line that broke, the steps before it and a fix to review." },
  { id: "metrics", name: "Metrics", summary: "See when a number moved, and ask why it did." },
  { id: "setup", name: "Setup", summary: "Install the SDK, send a test error, watch it arrive." },
  { id: "projects", name: "Projects", summary: "Each app gets its own key, repo and people." },
] as const;

export type FlowTabId = (typeof FLOW_TABS)[number]["id"];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SPIKE = { day: 3, from: 14, to: 17 };

// hour-of-day by day-of-week error counts, with one afternoon that went wrong
export const HEATMAP = (() => {
  const random = seeded(8);
  return DAYS.map((day, d) => ({
    day,
    hours: Array.from({ length: 24 }, (_, hour) => {
      const isSpike = d === SPIKE.day && hour >= SPIKE.from && hour <= SPIKE.to;
      const daytime = Math.max(0, Math.sin(((hour - 6) / 24) * Math.PI * 1.4));
      return { isSpike, level: Math.min(4, Math.floor(daytime * 2.6 + random() * 1.7)) };
    }),
  }));
})();
