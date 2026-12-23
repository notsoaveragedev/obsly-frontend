import { IssuesProvider } from "@/components/issues/issues-provider";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Toaster } from "@/components/ui/toast";

// a quiet frame, with the page as a rounded sheet in front of it
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <IssuesProvider>
      <div className="flex h-dvh overflow-hidden bg-shell">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 overflow-y-auto overscroll-contain rounded-t-3xl border-t border-border bg-background px-4 py-6 sm:px-8 sm:py-8 lg:rounded-tr-none lg:border-l">
            {children}
          </main>
        </div>
        <Toaster />
      </div>
    </IssuesProvider>
  );
}
