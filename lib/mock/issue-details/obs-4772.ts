import type { IssueDetail } from "./types";

export const OBS_4772: IssueDetail = {
  summary: "The orders table in the admin pages is built with HTML in the wrong order. It still shows up, but some browsers may move rows around.",
  impact: "Shoppers never see it. Only the admin orders table on staging is affected.",
  cause: "`TableRow` renders a `<tr>` inside a `<div>`. Browsers only allow a `<tr>` inside a table section, so React warns about it on every render.",
  fix: {
    file: "components/Table.tsx",
    lines: ['- <div className="rows">{rows.map(renderRow)}</div>', "+ <tbody>{rows.map(renderRow)}</tbody>"],
    note: "Move the spacing from the div to the table itself.",
  },
  stack: [
    {
      fn: "TableRow", file: "components/Table.tsx", line: 34, inApp: true,
      context: [
        { n: 32, t: "function TableRow({ cells }: RowProps) {" },
        { n: 33, t: "  return (" },
        { n: 34, t: "    <tr>{cells.map(renderCell)}</tr>", err: true },
        { n: 35, t: "  );" },
        { n: 36, t: "}" },
      ],
    },
    { fn: "Table", file: "components/Table.tsx", line: 58, inApp: true, context: [{ n: 58, t: '  <div className="rows">{rows.map(renderRow)}</div>', err: true }] },
    { fn: "validateDOMNesting", file: "react-dom/cjs/react-dom.js", line: 10683, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "Navigated to /admin", data: "from /login" },
    { t: "+0.4s", level: "info", msg: "GET /api/admin/orders returned 200", data: "88 ms" },
    { t: "+0.5s", level: "warning", msg: "React warned about invalid HTML", data: "OBS-4772" },
  ],
  triggers: [{ page: "Admin orders", route: "/admin", element: "Loads with the page" }],
  request: null,
  backend: null,
  commit: { hash: "e8830ad", title: "Add spacing between table rows", author: "tom", when: "3 days ago", file: "components/Table.tsx" },
  tags: { browser: "Chrome 143", os: "macOS 26", device: "desktop", region: "us-east", url: "/admin" },
};
