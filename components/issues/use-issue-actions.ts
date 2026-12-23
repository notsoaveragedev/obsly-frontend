import { useIssues } from "@/components/issues/issues-provider";
import { toast } from "@/components/ui/toast";
import type { Member } from "@/lib/mock/settings";

const nameOf = (ids: string[]) => (ids.length === 1 ? ids[0] : `${ids.length} issues`);

type Action = {
  patch: Parameters<ReturnType<typeof useIssues>["change"]>[1];
  // follows the issue in the message: "OBS-4821 resolved"
  done: string;
  detail: string;
  // follows the person in the activity list: "Mara Reyes resolved this"
  log: string;
};

// everything you can do to one or many issues; each one can be undone from its message
export function useIssueActions() {
  const { change } = useIssues();

  const run = (ids: string[], { patch, done, detail, log }: Action) => {
    const undo = change(ids, patch, log);
    toast.success(`${nameOf(ids)} ${done}`, detail, { label: "Undo", onClick: undo });
  };

  return {
    resolve: (ids: string[]) =>
      run(ids, {
        patch: { status: "resolved", statusNote: "Resolved" },
        done: "resolved",
        detail: "Obsly reopens it if it happens again.",
        log: "resolved this",
      }),
    resolveInNextRelease: (ids: string[]) =>
      run(ids, {
        patch: { status: "resolved", statusNote: "Resolved in the next release" },
        done: "resolved in the next release",
        detail: "Events from older releases will not reopen it.",
        log: "resolved this in the next release",
      }),
    ignore: (ids: string[], until: string) =>
      run(ids, {
        patch: { status: "ignored", statusNote: `Ignored ${until}` },
        done: `ignored ${until}`,
        detail: "No alerts, but events are still counted.",
        log: `ignored this ${until}`,
      }),
    reopen: (ids: string[]) =>
      run(ids, {
        patch: { status: "unresolved", statusNote: undefined },
        done: "reopened",
        detail: "Back in the open list.",
        log: "reopened this",
      }),
    assign: (ids: string[], member: Member | null) =>
      run(ids, {
        patch: { assignee: member?.id ?? null },
        done: member ? `assigned to ${member.name}` : "unassigned",
        detail: member ? "Shown next to the issue in the list." : "Nobody is working on it now.",
        log: member ? `assigned this to ${member.name}` : "removed the assignee",
      }),
  };
}
