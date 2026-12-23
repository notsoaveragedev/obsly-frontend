import type { IssueDetail } from "./types";

export const OBS_4821: IssueDetail = {
  summary: "When a shopper removes the last item from their cart, the checkout page adds up a total that no longer exists. The page crashes and they cannot pay.",
  impact: "Checkout is blocked for everyone who empties their cart.",
  cause:
    "Removing the last item runs the `REMOVE_LAST_ITEM` reducer, which sets `cart.summary` to `undefined`. `computeTotal` then reads `cart.summary.total` and throws. The reducer is new in 2.14.0, and every crash follows a click on “Remove item”.",
  fix: {
    file: "app/checkout/CartSummary.tsx",
    lines: ["- return subtotal + cart.summary.total * taxRate;", "+ return subtotal + (cart.summary?.total ?? 0) * taxRate;"],
    note: "An empty cart has no summary, so its total counts as zero.",
  },
  stack: [
    {
      fn: "computeTotal", file: "app/checkout/CartSummary.tsx", line: 42, inApp: true,
      context: [
        { n: 39, t: "  const lineItems = cart.items ?? [];" },
        { n: 40, t: "  const subtotal = lineItems.reduce(" },
        { n: 41, t: "    (sum, item) => sum + item.price * item.qty, 0);" },
        { n: 42, t: "  return subtotal + cart.summary.total * taxRate;", err: true },
        { n: 43, t: "}" },
      ],
    },
    {
      fn: "CartSummary", file: "app/checkout/CartSummary.tsx", line: 71, inApp: true,
      context: [
        { n: 69, t: "  const [cart] = useCart();" },
        { n: 70, t: "  // empty cart returns { items: [] } with no summary" },
        { n: 71, t: "  const total = computeTotal(cart);", err: true },
        { n: 72, t: '  return <Row label="Total" value={total} />;' },
      ],
    },
    { fn: "renderWithHooks", file: "react-dom/cjs/react-dom.js", line: 16305, inApp: false },
    { fn: "mountIndeterminateComponent", file: "react-dom/cjs/react-dom.js", line: 20074, inApp: false },
    { fn: "beginWork", file: "react-dom/cjs/react-dom.js", line: 21587, inApp: false },
  ],
  breadcrumbs: [
    { t: "0ms", level: "info", msg: "Navigated to /checkout", data: "from /cart" },
    { t: "+1.2s", level: "info", msg: 'Clicked button "Apply promo code"', data: "#promo-apply" },
    { t: "+1.4s", level: "info", msg: "POST /api/cart/promo returned 200", data: "142 ms" },
    { t: "+2.1s", level: "info", msg: 'Clicked button "Remove item"', data: "sku_8841" },
    { t: "+2.1s", level: "warning", msg: "cart.summary set to undefined", data: "REMOVE_LAST_ITEM" },
    { t: "+2.2s", level: "error", msg: "Exception in CartSummary.computeTotal", data: "OBS-4821" },
  ],
  triggers: [
    { page: "Checkout", route: "/checkout", element: "“Remove item” button" },
    { page: "Cart", route: "/cart", element: "Trash icon on a line item" },
  ],
  request: { method: "DELETE", path: "/api/cart/items/:sku", status: "200 OK", isFailed: false },
  backend: { service: "checkout-api", file: "api/cart/items.ts", handler: "removeItem", note: "Answers normally. The crash comes after, in the browser." },
  commit: { hash: "a91f3c2", title: "Add promo codes to the cart reducer", author: "dev", when: "yesterday", file: "app/checkout/cart-reducer.ts" },
  tags: { browser: "Safari 18", os: "iOS 18", device: "phone", region: "us-east", url: "/checkout" },
};
