import type { IssueDetail } from "./types";

export const OBS_4790: IssueDetail = {
  summary: "At busy hours the database runs out of free connections. Requests wait, then give up, and people see a spinner that never finishes when they open an order.",
  impact: "Order pages do not load, mostly at peak hours.",
  cause:
    "`withConnection` only calls `client.release()` when the query succeeds. Every failed query keeps its connection, so the pool slowly empties. Once it is empty, `pool.connect()` waits 30 seconds and times out.",
  fix: {
    file: "lib/db/pool.ts",
    lines: [
      "- const result = await run(client);",
      "- client.release();",
      "- return result;",
      "+ try {",
      "+   return await run(client);",
      "+ } finally {",
      "+   client.release();",
      "+ }",
    ],
    note: "The connection goes back even when a query fails. Nothing that calls withConnection has to change.",
  },
  stack: [
    {
      fn: "withConnection", file: "lib/db/pool.ts", line: 51, inApp: true,
      context: [
        { n: 50, t: "export async function withConnection<T>(run: Run<T>) {" },
        { n: 51, t: "  const client = await pool.connect();", err: true },
        { n: 52, t: "  const result = await run(client);" },
        { n: 53, t: "  client.release();" },
        { n: 54, t: "  return result;" },
        { n: 55, t: "}" },
      ],
    },
    {
      fn: "getOrder", file: "api/orders/get-order.ts", line: 18, inApp: true,
      context: [
        { n: 17, t: "export function getOrder(id: string) {" },
        { n: 18, t: "  return withConnection((db) => db.query(ORDER_BY_ID, [id]));", err: true },
        { n: 19, t: "}" },
      ],
    },
    { fn: "Timeout._onTimeout", file: "pg-pool/index.js", line: 45, inApp: false },
    { fn: "listOnTimeout", file: "node:internal/timers", line: 581, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "GET /api/orders/20391 received", data: "order history" },
    { t: "+3ms", level: "info", msg: "Asked the pool for a connection", data: "20 of 20 in use" },
    { t: "+10s", level: "warning", msg: "Still waiting for a connection", data: "14 requests in line" },
    { t: "+30s", level: "error", msg: "Exception in withConnection", data: "OBS-4790" },
  ],
  triggers: [
    { page: "Order history", route: "/orders", element: "“View order” button" },
    { page: "Order confirmation", route: "/checkout/success", element: "Loads with the page" },
  ],
  request: { method: "GET", path: "/api/orders/:id", status: "504 Gateway Timeout", isFailed: true },
  backend: { service: "checkout-api", file: "lib/db/pool.ts", handler: "withConnection", note: "Waits for a free connection and gives up after 30 seconds." },
  commit: { hash: "c42b9f0", title: "Share one database pool between handlers", author: "sara", when: "4 days ago", file: "lib/db/pool.ts" },
  history: [{ who: "sara", text: "resolved this", when: "yesterday" }],
  tags: { browser: "Chrome 143", os: "macOS 26", device: "desktop", region: "eu-west", url: "/api/orders/:id" },
};
