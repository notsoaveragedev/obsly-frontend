import Link from "next/link";
import { Logo } from "@/components/logo";
import { LightTrails } from "./light-trails";
import "./site-footer.css";

export type FooterColumn = { title: string; links: { label: string; href: string }[] };

export function SiteFooter({ columns }: { columns: FooterColumn[] }) {
  return (
    <footer className="site-footer">
      <LightTrails />
      <div className="relative z-10 mx-auto max-w-300 px-6 pt-16 pb-104 sm:pb-0">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          <div>
            <Link href="/" aria-label="Obsly home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-(--footer-muted)">
              Obsly explains every crash your app has, so you can get on with the fix.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-10 lg:gap-x-22">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="mb-3 text-sm font-semibold">{column.title}</p>
                <ul className="space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-11 flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-(--footer-muted)">
          <span>Designed and built by Nilay Singh</span>
          <span>Obsly © 2026. All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
