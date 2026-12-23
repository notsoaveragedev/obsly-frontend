import { Bug, ChartSpline, FolderKanban, LayoutGrid, Rocket } from "lucide-react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const PAGES = [
  { name: "Overview", icon: LayoutGrid },
  { name: "Projects", icon: FolderKanban },
  { name: "Issues", icon: Bug },
  { name: "Metrics", icon: ChartSpline },
  { name: "Setup", icon: Rocket },
];

function Sidebar({ page }: { page: string }) {
  return (
    <div className="w-44 shrink-0 border-r border-(--line) bg-[#fafaf8] p-4">
      <div className="text-(--cobalt)">
        <Logo />
      </div>
      <ul className="mt-6 space-y-1">
        {PAGES.map(({ name, icon: Icon }) => (
          <li
            key={name}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium",
              name === page ? "bg-(--cobalt-100) text-(--cobalt-700)" : "text-(--ink-soft)",
            )}
          >
            <Icon size={16} /> {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

type AppShellProps = { page: string; title: string; note: string; children: React.ReactNode };

// the app window at the back of every tab
export function AppShell({ page, title, note, children }: AppShellProps) {
  return (
    <div data-layer className="absolute max-lg:hidden top-0 left-[8.5rem] flex h-[33.5rem] w-[63rem] overflow-hidden rounded-2xl border border-(--line) bg-white shadow-[0_30px_60px_-24px_rgb(10_14_50/0.5)]">
      <Sidebar page={page} />
      <div className="min-w-0 flex-1 px-7 pt-6">
        <p className="text-2xl font-semibold tracking-tight">{title}</p>
        <p className="mt-0.5 text-sm text-(--ink-soft)">{note}</p>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
