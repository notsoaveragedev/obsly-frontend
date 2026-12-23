import type { IssueDetail } from "./types";

export const OBS_4711: IssueDetail = {
  summary: "A helper that copies the cart got stuck in a loop when the cart pointed back at itself. The request ran out of room and crashed.",
  impact: "Saving an item for later failed. It has not happened since the fix two days ago.",
  cause: "`deepClone` called itself for every nested value and had no check for objects it had already copied. A saved item links back to its cart, so it never finished.",
  fix: {
    file: "api/cart/sync.ts",
    lines: ["- const copy = deepClone(cart);", "+ const copy = structuredClone(cart);"],
    note: "structuredClone is built in and handles objects that point to themselves.",
  },
  stack: [
    {
      fn: "deepClone", file: "utils/serialize.ts", line: 17, inApp: true,
      context: [
        { n: 15, t: "export function deepClone(value) {" },
        { n: 16, t: '  if (typeof value !== "object") return value;' },
        { n: 17, t: "  return mapValues(value, deepClone);", err: true },
        { n: 18, t: "}" },
      ],
    },
    { fn: "syncCart", file: "api/cart/sync.ts", line: 27, inApp: true, context: [{ n: 27, t: "  const copy = deepClone(cart);", err: true }] },
    { fn: "mapValues", file: "lodash/mapValues.js", line: 34, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "POST /api/cart/sync received", data: "cart_5512" },
    { t: "+6ms", level: "info", msg: "Loaded the cart with 3 saved items", data: "carts, 5 ms" },
    { t: "+9ms", level: "error", msg: "Exception in deepClone", data: "OBS-4711" },
  ],
  triggers: [{ page: "Cart", route: "/cart", element: "“Save for later” button" }],
  request: { method: "POST", path: "/api/cart/sync", status: "500 Internal Server Error", isFailed: true },
  backend: { service: "checkout-api", file: "utils/serialize.ts", handler: "deepClone", note: "Copies the cart again and again until the stack is full." },
  commit: { hash: "77b20ce", title: "Keep saved items when the cart syncs", author: "mara", when: "9 days ago", file: "api/cart/sync.ts" },
  history: [{ who: "mara", text: "resolved this in 2.13.4", when: "2d ago" }],
  tags: { browser: "Safari 18", os: "macOS 26", device: "desktop", region: "us-east", url: "/api/cart/sync" },
};
