"use client";

import { useEffect, useRef, useState } from "react";

// reads the natural width of each tab from a hidden copy of the row
export function useTabWidths(count: number) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [widths, setWidths] = useState<number[]>(() => Array(count).fill(110));

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(() => {
      setWidths(Array.from(row.children, (tab) => (tab as HTMLElement).offsetWidth));
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return { rowRef, widths };
}
