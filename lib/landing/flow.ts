export const FLOW_TABS = [
  { id: "issues", name: "Issues", summary: "One row for each problem, however many times it fired." },
  { id: "detail", name: "Issue detail", summary: "The line that broke, the steps before it and a fix to review." },
  { id: "metrics", name: "Metrics", summary: "See when a number moved, and ask why it did." },
  { id: "setup", name: "Setup", summary: "Install the SDK, send a test error, watch it arrive." },
  { id: "projects", name: "Projects", summary: "Each app gets its own key, repo and people." },
] as const;

export type FlowTabId = (typeof FLOW_TABS)[number]["id"];
