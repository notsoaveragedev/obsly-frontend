"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ShrinkingListProps = React.ComponentProps<"ul"> & { count: number };

// takes the keyboard focus when the row that had it is removed, so it is not lost
export function ShrinkingList({ count, className, ...props }: ShrinkingListProps) {
  const list = useRef<HTMLUListElement>(null);
  const shown = useRef(count);

  useEffect(() => {
    if (count < shown.current && document.activeElement === document.body) list.current?.focus();
    shown.current = count;
  }, [count]);

  return <ul ref={list} tabIndex={-1} className={cn("outline-none", className)} {...props} />;
}
