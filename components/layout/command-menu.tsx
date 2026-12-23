"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Search } from "lucide-react";
import { CommandPanel } from "@/components/layout/command-panel";
import { Kbd } from "@/components/ui/kbd";

// search and questions in one place, from anywhere with ⌘K or Ctrl K
export function CommandMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      setIsOpen((open) => !open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger className="ring-focus flex h-10 w-full max-w-md min-w-0 items-center gap-2.5 rounded-xl border border-border bg-background px-3 text-left text-sm text-muted-foreground transition-colors hover:border-foreground/25">
        <Search size={16} className="shrink-0" />
        <span className="truncate">
          Search<span className="max-sm:hidden"> or ask a question</span>
        </span>
        <Kbd className="ml-auto max-sm:hidden">⌘K</Kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-90 bg-black/40" />
        <Dialog.Popup className="fixed top-[10vh] left-1/2 z-100 w-[calc(100vw-1.5rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl outline-none">
          <Dialog.Title className="sr-only">Search or ask a question</Dialog.Title>
          <CommandPanel onClose={() => setIsOpen(false)} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
