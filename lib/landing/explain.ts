// the same crash told twice: as the raw trace, then as Obsly explains it
export const RAW_TRACE = [
  "TypeError: Cannot read properties of",
  "undefined (reading 'total')",
  "    at r (main.8f3c1a.js:1:48213)",
  "    at Ne (main.8f3c1a.js:1:48977)",
  "    at Qa (vendor.41bd07.js:9:30512)",
  "    at Ol (vendor.41bd07.js:9:72604)",
  "    at Ml (vendor.41bd07.js:9:61247)",
  "    at xl (vendor.41bd07.js:9:58120)",
  "    at pl (vendor.41bd07.js:9:49033)",
  "    at S (vendor.41bd07.js:2:18811)",
  "    at MessagePort.T (vendor.41bd07.js:2:19204)",
];

export type ExplainedLine = {
  kind: "heading" | "text" | "code" | "removed" | "added";
  text: string;
};

export const EXPLAINED: ExplainedLine[] = [
  { kind: "heading", text: "What broke" },
  { kind: "text", text: "Checkout crashes when a shopper removes the last item from their cart." },
  { kind: "heading", text: "Why" },
  { kind: "text", text: "Emptying the cart also clears its summary. The next line still reads a total from it." },
  { kind: "heading", text: "Where" },
  { kind: "code", text: "app/checkout/CartSummary.tsx:42" },
  { kind: "heading", text: "Who it hit" },
  { kind: "text", text: "412 shoppers in the last 4 hours." },
  { kind: "heading", text: "Suggested fix" },
  { kind: "removed", text: "- cart.summary.total * taxRate" },
  { kind: "added", text: "+ (cart.summary?.total ?? 0) * taxRate" },
];

export const EXPLAIN_POINTS = [
  { art: "line", lead: "The real line of code.", rest: "Source maps turn main.8f3c1a.js:1:48213 back into the file you wrote." },
  { art: "steps", lead: "The steps before it.", rest: "Clicks, page changes and requests, in the order they happened." },
  { art: "fix", lead: "A fix to review.", rest: "Obsly drafts the change. You decide whether it ships." },
] as const;

export const LAST_STEPS = [
  { at: "0.0s", text: "Opened checkout" },
  { at: "1.2s", text: "Applied a promo code" },
  { at: "2.1s", text: "Removed the last item" },
  { at: "2.2s", text: "Page crashed", isCrash: true },
];
