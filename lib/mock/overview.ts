// what the overview knows besides the issues themselves

export type Traffic = { project: string; environment: string; sessionsPerHour: number; requestsPerHour: number };

export const TRAFFIC: Traffic[] = [
  { project: "web-storefront", environment: "production", sessionsPerHour: 2840, requestsPerHour: 7670 },
  { project: "web-storefront", environment: "staging", sessionsPerHour: 40, requestsPerHour: 120 },
  { project: "checkout-api", environment: "production", sessionsPerHour: 1800, requestsPerHour: 3830 },
  { project: "mobile-ios", environment: "production", sessionsPerHour: 860, requestsPerHour: 1710 },
  { project: "edge-workers", environment: "staging", sessionsPerHour: 110, requestsPerHour: 330 },
];

// when each release was the one running
export type Release = { name: string; environment: string; fromHoursAgo: number; toHoursAgo: number };

export const RELEASES: Release[] = [
  { name: "2.14.0", environment: "production", fromHoursAgo: 4, toHoursAgo: 0 },
  { name: "2.13.4", environment: "production", fromHoursAgo: 400, toHoursAgo: 4 },
  { name: "2.15.0-rc1", environment: "staging", fromHoursAgo: 400, toHoursAgo: 0 },
];

export const LATEST_RELEASE = RELEASES[0];

type Brief = { title: string; body: string };

// Obsly's summary when this issue is the biggest open problem
export const BRIEFS: Record<string, Brief> = {
  "OBS-4821": {
    title: "Checkout breaks when the cart is empty",
    body: "It started at 14:00, as 2.14.0 went out. The page reads a total that an empty cart does not have, and 412 people have run into it.",
  },
  "OBS-4815": {
    title: "Card payments are being declined",
    body: "The bank turns the card down and checkout-api reports it as an error. It began yesterday, before 2.14.0 went out.",
  },
  "OBS-4790": {
    title: "Order pages time out",
    body: "This was resolved, then came back after 2.14.0. The database runs out of free connections, so order pages give up after 30 seconds.",
  },
  "OBS-4760": {
    title: "Page views are not being counted",
    body: "Browsers block the tracking request, usually because of an ad blocker. Shopping still works.",
  },
  "OBS-4772": {
    title: "Staging has one warning worth fixing",
    body: "A table row sits inside a div in Table.tsx. Nothing crashes, but fix it before 2.15.0 ships.",
  },
};

export const CALM_BRIEF: Brief = {
  title: "Nothing is breaking here",
  body: "There are no open issues for this selection.",
};

// smaller things Obsly noticed, each with one next step
export const SUGGESTIONS = [
  {
    project: "checkout-api",
    title: "checkout-api is getting slower",
    body: "A typical slow request (p95) took 610 ms three days ago and takes 842 ms now. The database is running out of free connections.",
    action: "See the timings",
    href: "/metrics?metric=response-time",
  },
  {
    project: "checkout-api",
    title: "Most of OBS-4815 is not a bug",
    body: "Checkout reports ordinary declined cards as crashes. Returning them as a result would quiet the noise.",
    action: "See the suggested fix",
    href: "/issues/OBS-4815",
  },
  {
    project: "checkout-api",
    title: "OBS-4711 has stayed quiet",
    body: "The RangeError has not come back since the 2.13.4 fix two days ago.",
    action: "Check the fix",
    href: "/issues/OBS-4711",
  },
];
