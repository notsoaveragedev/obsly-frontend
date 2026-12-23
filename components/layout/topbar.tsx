import { CommandMenu } from "@/components/layout/command-menu";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Notifications } from "@/components/layout/notifications";
import { ThemeToggle } from "@/components/theme-toggle";

export function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-1 px-3 sm:gap-2 lg:pr-5 lg:pl-0">
      <MobileNav />
      <CommandMenu />
      <div className="ml-auto flex shrink-0 items-center">
        <Notifications />
        <ThemeToggle />
      </div>
    </header>
  );
}
