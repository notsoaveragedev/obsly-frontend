"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// the page sheet; when a new page removed whatever had focus, the keyboard continues from here
export function MainPane({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lastPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (document.activeElement === document.body) main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <main
      ref={main}
      tabIndex={-1}
      className="relative flex-1 scroll-pt-6 overflow-y-auto overscroll-contain rounded-t-3xl border-t border-border bg-background px-4 py-6 outline-none sm:scroll-pt-8 sm:px-8 sm:py-8 lg:rounded-tr-none lg:border-l"
    >
      {children}
    </main>
  );
}
