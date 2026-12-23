import { COLUMNS, IssueRow } from "@/components/issues/issue-row";
import { Checkbox } from "@/components/ui/checkbox";
import type { Issue } from "@/lib/mock/issues";
import { cn } from "@/lib/utils";

type IssueListProps = { issues: Issue[]; selected: string[]; onSelect: (ids: string[]) => void };

export function IssueList({ issues, selected, onSelect }: IssueListProps) {
  const isAll = selected.length === issues.length;
  const toggle = (id: string) => onSelect(selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id]);

  return (
    <div>
      <div className="flex items-center text-sm text-muted-foreground">
        <Checkbox
          label="Select all issues"
          checked={isAll}
          isMixed={selected.length > 0 && !isAll}
          onChange={() => onSelect(isAll ? [] : issues.map(({ id }) => id))}
        />
        <div aria-hidden className={cn("grid flex-1 gap-x-6 pl-1 text-right", COLUMNS)}>
          <span className="text-left">Issue</span>
          <span className="text-left max-xl:hidden">Last 7 days</span>
          <span className="max-md:hidden">Events</span>
          <span className="max-md:hidden">Users</span>
          <span className="max-md:hidden">Last seen</span>
        </div>
        <span aria-hidden className="ml-1 w-10 text-center md:ml-4">
          Who
        </span>
      </div>
      <ul>
        {issues.map((issue) => (
          <IssueRow key={issue.id} issue={issue} isSelected={selected.includes(issue.id)} onSelect={() => toggle(issue.id)} />
        ))}
      </ul>
    </div>
  );
}
