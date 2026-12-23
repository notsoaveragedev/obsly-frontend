// the questions the demo assistant can answer until a model is connected
export type Answer = { question: string; projects: string[]; text: string; link: { label: string; href: string } };

export const ANSWERS: Answer[] = [
  {
    question: "Why did errors jump at 14:00?",
    projects: ["web-storefront"],
    text: "Release 2.14.0 went out at 14:00 and broke checkout for people with an empty cart. OBS-4821 alone has 1,248 events from 412 people.",
    link: { label: "Open OBS-4821", href: "/issues/OBS-4821" },
  },
  {
    question: "What is failing on checkout today?",
    projects: ["web-storefront", "checkout-api"],
    text: "Three things: empty carts crash the page (OBS-4821), some card payments are declined (OBS-4815), and database timeouts came back after 2.14.0 (OBS-4790).",
    link: { label: "See all issues", href: "/issues" },
  },
  {
    question: "Which release is the least stable?",
    projects: ["web-storefront"],
    text: "2.14.0. Errors jumped as soon as it went out four hours ago, and 412 people have not been able to check out since.",
    link: { label: "Open OBS-4821", href: "/issues/OBS-4821" },
  },
  {
    question: "Is checkout-api getting slower?",
    projects: ["checkout-api"],
    text: "Yes. Its p95 is 842 ms now, up from 610 ms three days ago, because the database is running out of free connections.",
    link: { label: "See the timings", href: "/metrics?metric=response-time" },
  },
];
