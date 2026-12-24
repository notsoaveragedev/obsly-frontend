"use client";

import Link from "next/link";
import { useRouter, useSelectedLayoutSegment } from "next/navigation";
import { useSettings } from "@/components/settings/settings-provider";
import { MenuPicker } from "@/components/ui/menu-picker";
import { ORG_SECTIONS, PERSONAL_SECTIONS, SECTIONS } from "@/lib/settings/sections";
import { cn } from "@/lib/utils";

type SectionLinksProps = { title: string; sections: typeof SECTIONS; current: string | null };

function SectionLinks({ title, sections, current }: SectionLinksProps) {
  return (
    <div>
      <p className="truncate px-3 pb-1.5 text-sm text-muted-foreground">{title}</p>
      <ul>
        {sections.map(({ slug, label }) => (
          <li key={slug}>
            <Link
              href={`/settings/${slug}`}
              aria-current={slug === current ? "page" : undefined}
              className={cn(
                "ring-focus flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors",
                slug === current ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// every settings page: its name, the way to the others, and the page itself
export function SettingsFrame({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const current = useSelectedLayoutSegment();
  const { org } = useSettings();

  return (
    <div className="mx-auto max-w-300">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <div className="xl:hidden">
          <MenuPicker
            label="Section"
            value={current ?? SECTIONS[0].slug}
            onChange={(slug) => router.push(`/settings/${slug}`)}
            options={SECTIONS.map(({ slug, label }) => ({ value: slug, label }))}
          />
        </div>
      </header>
      <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-x-12 xl:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="Settings" className="-ml-3 space-y-6 max-xl:hidden">
          <SectionLinks title={org.name} sections={ORG_SECTIONS} current={current} />
          <SectionLinks title="You" sections={PERSONAL_SECTIONS} current={current} />
        </nav>
        <div className="space-y-10">{children}</div>
      </div>
    </div>
  );
}
