import Link from "next/link";
import { Logo } from "@/components/logo";
import { Account } from "@/components/layout/account";
import { NavLinks } from "@/components/layout/nav-links";
import { OrgSwitcher } from "@/components/layout/org-switcher";
import { APP_HOME } from "@/lib/auth";

export function Sidebar() {
  return (
    <aside className="hidden w-62 shrink-0 flex-col px-3 pt-4 pb-4 lg:flex">
      <Link href={APP_HOME} aria-label="Obsly, go to overview" className="ring-focus ml-1.5 self-start rounded-md text-primary dark:text-foreground">
        <Logo />
      </Link>
      <div className="mt-5 mb-4">
        <OrgSwitcher />
      </div>
      <NavLinks />
      <div className="mt-auto pt-4">
        <Account />
      </div>
    </aside>
  );
}
