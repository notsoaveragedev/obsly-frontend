"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchInputProps = React.ComponentProps<"input">;

// icon + input row for toolbar-style search fields
export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className="flex h-11 shrink-0 items-center gap-2.5 rounded-xl border border-border bg-background px-3.5 transition-colors focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/15">
      <Search size={17} className="shrink-0 text-muted-foreground" />
      <input
        className={cn("h-full w-full bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm", className)}
        {...props}
      />
    </div>
  );
}
