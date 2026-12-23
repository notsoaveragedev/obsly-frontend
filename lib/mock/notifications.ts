// what the bell in the top bar shows, newest first
export type Notification = { id: string; title: string; body: string; time: string; unread: boolean; href: string };

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "New issue on checkout", body: "OBS-4821: the page reads a total that an empty cart does not have.", time: "4h", unread: true, href: "/issues/OBS-4821" },
  { id: "n2", title: "Checkout slowed down", body: "For a few minutes after 14:05, p95 peaked at 2.3 s.", time: "4h", unread: true, href: "/metrics?metric=response-time" },
  { id: "n3", title: "TimeoutError is back", body: "OBS-4790 was resolved. It started again after 2.14.0.", time: "4h", unread: true, href: "/issues/OBS-4790" },
  { id: "n4", title: "Release 2.14.0 is live", body: "It is running in production.", time: "4h", unread: false, href: "/metrics" },
  { id: "n5", title: "Dev Patel mentioned you", body: "“Can you look at the declined cards, Mara?” on OBS-4815", time: "9h", unread: false, href: "/issues/OBS-4815" },
  { id: "n6", title: "OBS-4711 was resolved", body: "The RangeError has not come back since the 2.13.4 fix.", time: "2d", unread: false, href: "/issues/OBS-4711" },
];
