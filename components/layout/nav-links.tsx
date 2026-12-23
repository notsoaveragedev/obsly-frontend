"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useIssues } from "@/components/issues/issues-provider";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { cn } from "@/lib/utils";

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { issues } = useIssues();
  const openCount = issues.filter((issue) => issue.status === "unresolved").length;

  return (
    <nav aria-label="Main">
      <ul className="space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const count = href === "/issues" ? openCount : 0;
          const isActive = pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "ring-focus flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                  isActive ? "bg-(--cobalt-100) text-(--cobalt-700)" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
                )}
              >
                <Icon size={17} />
                {label}
                {count > 0 && (
                  <span className="ml-auto text-sm font-normal tabular-nums">
                    {count}
                    <span className="sr-only"> open</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
