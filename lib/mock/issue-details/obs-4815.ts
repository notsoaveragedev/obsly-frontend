import type { IssueDetail } from "./types";

export const OBS_4815: IssueDetail = {
  summary: "The shopper’s bank turned their card down. Checkout stops the order, which is right, but it reports every declined card as a crash.",
  impact: "Most of these are ordinary declined cards. The noise hides real payment errors.",
  cause:
    "`chargeCard` throws a `PaymentDeclinedError` when the bank says no. A declined card is an expected answer, so it should be returned to the page as a result instead of thrown.",
  fix: {
    file: "api/checkout/charge.ts",
    lines: ["- throw new PaymentDeclinedError(charge.code);", '+ return { status: "declined", code: charge.code };'],
    note: "The page already knows how to show a declined card. Real failures still throw.",
  },
  stack: [
    {
      fn: "chargeCard", file: "api/checkout/charge.ts", line: 88, inApp: true,
      context: [
        { n: 86, t: "  const charge = await gateway.charge(order);" },
        { n: 87, t: '  if (charge.status === "declined") {' },
        { n: 88, t: "    throw new PaymentDeclinedError(charge.code);", err: true },
        { n: 89, t: "  }" },
        { n: 90, t: "  return charge;" },
      ],
    },
    {
      fn: "POST", file: "api/checkout/route.ts", line: 31, inApp: true,
      context: [
        { n: 30, t: "  const order = await getOrder(orderId);" },
        { n: 31, t: "  const charge = await chargeCard(order);", err: true },
        { n: 32, t: "  return Response.json(charge);" },
      ],
    },
    { fn: "handleRequest", file: "express/lib/router/layer.js", line: 95, inApp: false },
    { fn: "processTicksAndRejections", file: "node:internal/process/task_queues", line: 105, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "POST /api/checkout/charge received", data: "order_20418" },
    { t: "+12ms", level: "info", msg: "Loaded the order", data: "orders, 9 ms" },
    { t: "+640ms", level: "warning", msg: "Payment gateway answered: declined", data: "card_declined" },
    { t: "+641ms", level: "error", msg: "Exception in chargeCard", data: "OBS-4815" },
  ],
  triggers: [{ page: "Checkout", route: "/checkout", element: "“Pay now” button" }],
  request: { method: "POST", path: "/api/checkout/charge", status: "402 Payment Required", isFailed: true },
  backend: { service: "checkout-api", file: "api/checkout/charge.ts", handler: "chargeCard", note: "Throws where it should return a declined result." },
  commit: { hash: "5d07e1b", title: "Report payment gateway errors", author: "mara", when: "2 days ago", file: "api/checkout/charge.ts" },
  history: [{ who: "dev", text: "Can you look at the declined cards, Mara?", when: "9h ago", isComment: true }],
  tags: { browser: "Chrome 143", os: "Windows 11", device: "desktop", region: "us-east", url: "/api/checkout/charge" },
};
