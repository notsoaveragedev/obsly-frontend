import type { FooterColumn } from "@/components/site-footer/site-footer";

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#explain" },
      { label: "Features", href: "/#features" },
      { label: "Install", href: "/#install" },
      { label: "Questions", href: "/#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
    ],
  },
];
