import { Bug, ChartSpline, FolderKanban, LayoutGrid, Rocket, Settings } from "lucide-react";
import { APP_HOME } from "@/lib/auth";

export const NAV_ITEMS = [
  { href: APP_HOME, label: "Overview", icon: LayoutGrid },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/issues", label: "Issues", icon: Bug },
  { href: "/metrics", label: "Metrics", icon: ChartSpline },
  { href: "/onboarding", label: "Setup", icon: Rocket },
  { href: "/settings", label: "Settings", icon: Settings },
];
