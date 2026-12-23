import type { IssueDetail } from "./types";

export const OBS_4760: IssueDetail = {
  summary: "The shop tries to record a page view and the request never leaves the browser, usually because an ad blocker stops it. Shopping still works.",
  impact: "Nobody is stopped from buying. Page view numbers come out too low.",
  cause: "`track` waits for the request and lets a blocked one throw. Losing a page view is fine, so the failure should be swallowed here.",
  fix: {
    file: "lib/analytics.ts",
    lines: ['- await fetch("/api/analytics/track", { method: "POST", body });', '+ navigator.sendBeacon("/api/analytics/track", body);'],
    note: "sendBeacon never throws and does not hold up the page.",
  },
  stack: [
    {
      fn: "track", file: "lib/analytics.ts", line: 24, inApp: true,
      context: [
        { n: 22, t: "export async function track(event: PageEvent) {" },
        { n: 23, t: "  const body = JSON.stringify(event);" },
        { n: 24, t: '  await fetch("/api/analytics/track", { method: "POST", body });', err: true },
        { n: 25, t: "}" },
      ],
    },
    { fn: "PageViews", file: "app/page-views.tsx", line: 12, inApp: true, context: [{ n: 12, t: "  useEffect(() => { track({ path }); }, [path]);", err: true }] },
    { fn: "commitHookEffectListMount", file: "react-dom/cjs/react-dom.js", line: 23150, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "Navigated to /products/boots", data: "from /" },
    { t: "+20ms", level: "warning", msg: "POST /api/analytics/track was blocked", data: "ERR_BLOCKED_BY_CLIENT" },
    { t: "+21ms", level: "error", msg: "Exception in track", data: "OBS-4760" },
  ],
  triggers: [{ page: "Every page", route: "/*", element: "Loads with the page" }],
  request: { method: "POST", path: "/api/analytics/track", status: "Blocked by the browser", isFailed: true },
  backend: null,
  commit: { hash: "19c6d74", title: "Track page views on every route", author: "dev", when: "6 days ago", file: "lib/analytics.ts" },
  tags: { browser: "Firefox 146", os: "Windows 11", device: "desktop", region: "eu-west", url: "/products/:slug" },
};
