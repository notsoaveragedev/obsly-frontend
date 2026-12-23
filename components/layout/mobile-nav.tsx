"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Account } from "@/components/layout/account";
import { NavLinks } from "@/components/layout/nav-links";
import { OrgSwitcher } from "@/components/layout/org-switcher";

const ICON_BUTTON =
  "ring-focus flex size-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";

// the sidebar, as a drawer for small screens
export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger aria-label="Open menu" className={`${ICON_BUTTON} lg:hidden`}>
        <Menu size={20} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/40 transition-opacity duration-250 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto rounded-r-3xl bg-shell p-4 outline-none transition-transform duration-300 ease-(--ease-out) data-ending-style:-translate-x-full data-starting-style:-translate-x-full motion-reduce:transition-none">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex items-center justify-between text-primary dark:text-foreground">
            <Logo />
            <Dialog.Close aria-label="Close menu" className={ICON_BUTTON}>
              <X size={20} />
            </Dialog.Close>
          </div>
          <div className="mt-4 mb-4">
            <OrgSwitcher />
          </div>
          <NavLinks onNavigate={() => setIsOpen(false)} />
          <div className="mt-auto pt-6">
            <Account />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
