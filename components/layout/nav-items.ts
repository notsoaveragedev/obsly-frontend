import { Bug, ChartSpline, FolderKanban, LayoutGrid, Rocket, Settings } from "lucide-react";
import { APP_HOME } from "@/lib/auth";
import { ISSUES } from "@/lib/mock/issues";

const openIssues = ISSUES.filter((issue) => issue.status === "unresolved").length;

export const NAV_ITEMS = [
  { href: APP_HOME, label: "Overview", icon: LayoutGrid },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/issues", label: "Issues", icon: Bug, count: openIssues },
  { href: "/metrics", label: "Metrics", icon: ChartSpline },
  { href: "/onboarding", label: "Setup", icon: Rocket },
  { href: "/settings", label: "Settings", icon: Settings },
];
