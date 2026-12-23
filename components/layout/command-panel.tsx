"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bug, CornerDownLeft, FolderKanban, MessageCircleQuestion, Search, type LucideIcon } from "lucide-react";
import { useIssues } from "@/components/issues/issues-provider";
import { CommandAnswer, type AnswerState } from "@/components/layout/command-answer";
import { NAV_ITEMS } from "@/components/layout/nav-items";
import { useProjects } from "@/components/projects/projects-provider";
import { Kbd } from "@/components/ui/kbd";
import { ANSWERS } from "@/lib/mock/assistant";
import { cn } from "@/lib/utils";

type Option = { group: string; label: string; detail?: string; icon: LucideIcon; run: () => void };

const THINKING_MS = 700;

export function CommandPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { issues } = useIssues();
  const { projects } = useProjects();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [answer, setAnswer] = useState<AnswerState>({ phase: "idle" });
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (answer.phase !== "thinking") return;
    const timer = window.setTimeout(() => {
      setAnswer({ phase: "done", answer: ANSWERS.find((item) => item.question === query) });
    }, THINKING_MS);
    return () => window.clearTimeout(timer);
  }, [answer.phase, query]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const ask = (question: string) => {
    setQuery(question);
    setAnswer({ phase: "thinking" });
  };

  const type = (text: string) => {
    setQuery(text);
    setActive(0);
    setAnswer({ phase: "idle" });
  };

  const startOver = () => {
    type("");
    input.current?.focus();
  };

  const matches = (text: string) => text.toLowerCase().includes(query.trim().toLowerCase());
  const exists = (id: string) => projects.some((project) => project.id === id);
  const questions = ANSWERS.filter((item) => item.projects.every(exists))
    .map((item) => item.question)
    .filter(matches);

  const options: Option[] = [
    ...questions.map((question) => ({
      group: "Ask Obsly",
      label: question,
      icon: MessageCircleQuestion,
      run: () => ask(question),
    })),
    ...NAV_ITEMS.filter(({ label }) => matches(label)).map(({ label, href, icon }) => ({
      group: "Go to",
      label,
      icon,
      run: () => go(href),
    })),
    ...projects.filter(({ name }) => query && matches(name)).map(({ id, name, platform }) => ({
      group: "Projects",
      label: name,
      detail: platform,
      icon: FolderKanban,
      run: () => go(`/projects/${id}`),
    })),
    ...issues.filter(({ id, title }) => query && matches(`${id} ${title}`)).map(({ id, type }) => ({
      group: "Issues",
      label: type,
      detail: id,
      icon: Bug,
      run: () => go(`/issues/${id}`),
    })),
  ];
  // anything else is a question of its own
  if (!options.length) {
    options.push({ group: "Ask Obsly", label: query, icon: MessageCircleQuestion, run: () => ask(query) });
  }

  const move = (step: number) => {
    const next = (active + step + options.length) % options.length;
    setActive(next);
    list.current?.querySelector(`#command-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (answer.phase !== "idle") return;
    if (e.key === "ArrowDown") move(1);
    else if (e.key === "ArrowUp") move(-1);
    else if (e.key === "Enter") options[active].run();
    else return;
    e.preventDefault();
  };

  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-4">
        <Search size={18} className="shrink-0 text-muted-foreground" />
        <input
          ref={input}
          autoFocus
          role="combobox"
          aria-label="Search or ask a question"
          aria-expanded={answer.phase === "idle"}
          aria-controls="command-list"
          aria-activedescendant={answer.phase === "idle" ? `command-${active}` : undefined}
          value={query}
          onChange={(e) => type(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search issues and pages, or ask a question"
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <Kbd>esc</Kbd>
      </div>

      {answer.phase !== "idle" ? (
        <CommandAnswer state={answer} onOpen={go} onBack={startOver} />
      ) : (
        <ul ref={list} id="command-list" role="listbox" aria-label="Results" className="max-h-[60vh] overflow-y-auto p-2">
          {options.map(({ group, label, detail, icon: Icon, run }, i) => (
            <li key={`${group}-${detail ?? label}`} role="presentation">
              {group !== options[i - 1]?.group && <p className="px-3 pt-3 pb-1.5 text-xs text-muted-foreground">{group}</p>}
              <button
                id={`command-${i}`}
                role="option"
                aria-selected={i === active}
                tabIndex={-1}
                onClick={run}
                onMouseMove={() => setActive(i)}
                className={cn("flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm", i === active && "bg-accent")}
              >
                <Icon size={16} className="shrink-0 text-muted-foreground" />
                <span className="truncate">{label}</span>
                {detail && <span className="font-mono text-xs text-muted-foreground">{detail}</span>}
                {i === active && <CornerDownLeft size={14} className="ml-auto shrink-0 text-muted-foreground" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
