"use client";

import { useRef, useState } from "react";
import { useProjects } from "@/components/projects/projects-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { SearchInput } from "@/components/ui/search-input";
import { IMPORTABLE_REPOS, type Repo } from "@/lib/mock/github";

type RepoRowProps = { repo: Repo; action: string; onPick: () => void };

function RepoRow({ repo, action, onPick }: RepoRowProps) {
  return (
    <li className="flex items-center gap-4 border-t border-border py-3 last:border-b">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{repo.full.split("/")[1]}</p>
        <p className="mt-0.5 truncate text-sm text-muted-foreground">
          {repo.language}, {repo.private ? "private" : "public"}, pushed {repo.pushedAgo}
        </p>
      </div>
      <Button size="xl" variant="outline" aria-label={`${action} ${repo.full}`} onClick={onPick}>
        {action}
      </Button>
    </li>
  );
}

type RepoListProps = { action: string; onPick: (repo: Repo) => void; searchRef: React.Ref<HTMLInputElement> };

function RepoList({ action, onPick, searchRef }: RepoListProps) {
  const { projects } = useProjects();
  const [search, setSearch] = useState("");

  const free = IMPORTABLE_REPOS.filter((repo) => !projects.some((project) => project.repo === repo.full));
  const repos = free.filter((repo) => repo.full.includes(search.trim().toLowerCase()));

  return (
    <>
      <SearchInput ref={searchRef} aria-label="Search repositories" placeholder="Search repositories" value={search} onChange={(e) => setSearch(e.target.value)} />
      <ul className="-mx-1 mt-4 min-h-0 overflow-y-auto px-1">
        {repos.map((repo) => (
          <RepoRow key={repo.full} repo={repo} action={action} onPick={() => onPick(repo)} />
        ))}
      </ul>
      {!repos.length && (
        <p className="rounded-xl bg-muted px-5 py-8 text-center text-sm text-muted-foreground">
          {free.length ? `No repository matches “${search}”.` : "Every repository already belongs to a project."}
        </p>
      )}
    </>
  );
}

type RepoDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  action: string;
  onPick: (repo: Repo) => void;
};

// pick one of the repositories that no project uses yet
export function RepoDialog({ open, onOpenChange, title, description, action, onPick }: RepoDialogProps) {
  const search = useRef<HTMLInputElement>(null);

  const pick = (repo: Repo) => {
    onPick(repo);
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description={description} focusFirst={search}>
      <RepoList action={action} onPick={pick} searchRef={search} />
    </Modal>
  );
}
