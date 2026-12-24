import { IssuesProvider } from "@/components/issues/issues-provider";
import { MainPane } from "@/components/layout/main-pane";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { ProjectsProvider } from "@/components/projects/projects-provider";
import { SettingsProvider } from "@/components/settings/settings-provider";
import { Toaster } from "@/components/ui/toast";

// a quiet frame, with the page as a rounded sheet in front of it
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SettingsProvider>
      <ProjectsProvider>
        <IssuesProvider>
          <div className="flex h-dvh overflow-hidden bg-shell">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <Topbar />
              <MainPane>{children}</MainPane>
            </div>
            <Toaster />
          </div>
        </IssuesProvider>
      </ProjectsProvider>
    </SettingsProvider>
  );
}
