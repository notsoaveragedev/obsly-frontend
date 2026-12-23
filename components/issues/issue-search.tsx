"use client";

import { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { FILTERS } from "@/lib/issues/query";
import { cn } from "@/lib/utils";

type Suggestion = { text: string; hint?: string };

// suggests filter names first, then the values of the one being typed
function suggestionsFor(word: string): Suggestion[] {
  const [key, value] = word.toLowerCase().split(":");
  if (value === undefined) {
    return FILTERS.filter((filter) => filter.key.startsWith(key)).map((filter) => ({
      text: `${filter.key}:`,
      hint: filter.values.slice(0, 3).join(", "),
    }));
  }
  const values = FILTERS.find((filter) => filter.key === key)?.values ?? [];
  return values.filter((option) => option.startsWith(value) && option !== value).map((option) => ({ text: `${key}:${option}` }));
}

type IssueSearchProps = { value: string; onChange: (value: string) => void };

export function IssueSearch({ value, onChange }: IssueSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const typed = value.split(" ").at(-1) ?? "";
  const suggestions = suggestionsFor(typed);
  const isListShown = isOpen && suggestions.length > 0;

  const type = (text: string) => {
    onChange(text);
    setActive(-1);
    setIsOpen(true);
  };

  const choose = ({ text }: Suggestion) => {
    const isFinished = !text.endsWith(":");
    type(value.slice(0, value.length - typed.length) + text + (isFinished ? " " : ""));
    setIsOpen(!isFinished);
    input.current?.focus();
  };

  const move = (step: number) => {
    const next = active < 0 && step < 0 ? suggestions.length - 1 : (active + step + suggestions.length) % suggestions.length;
    setIsOpen(true);
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && suggestions.length) move(1);
    else if (e.key === "ArrowUp" && suggestions.length) move(-1);
    else if (e.key === "Enter" && isListShown && active >= 0) choose(suggestions[active]);
    else if (e.key === "Enter" || e.key === "Escape") return setIsOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div className="relative min-w-0 flex-1" onBlur={() => setIsOpen(false)}>
      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border bg-background pr-1 pl-3.5 transition-colors focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/15">
        <Search size={17} className="shrink-0 text-muted-foreground" />
        <input
          ref={input}
          role="combobox"
          aria-label="Search issues"
          aria-expanded={isListShown}
          aria-controls="issue-filters"
          aria-activedescendant={isListShown && active >= 0 ? `issue-filter-${active}` : undefined}
          value={value}
          onChange={(e) => type(e.target.value)}
          onKeyDown={onKeyDown}
          onClick={() => setIsOpen(true)}
          placeholder="Search, or filter with release: or browser:"
          spellCheck={false}
          autoCapitalize="none"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent font-mono text-base outline-none placeholder:font-sans placeholder:text-muted-foreground sm:text-sm"
        />
        {value.trim() && (
          <button
            aria-label="Clear search"
            onClick={() => {
              onChange("");
              input.current?.focus();
            }}
            className="ring-focus flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {isListShown && (
        <ul
          ref={list}
          id="issue-filters"
          role="listbox"
          aria-label="Filters"
          // keeps the cursor in the box while a suggestion is clicked
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-xl sm:max-w-lg"
        >
          {suggestions.map((suggestion, i) => (
            <li
              key={suggestion.text}
              id={`issue-filter-${i}`}
              role="option"
              aria-selected={i === active}
              onClick={() => choose(suggestion)}
              onMouseMove={() => setActive(i)}
              className={cn("flex h-10 cursor-default items-center justify-between gap-6 rounded-lg px-3 text-sm", i === active && "bg-accent")}
            >
              <span className="font-mono">{suggestion.text}</span>
              {suggestion.hint && <span className="truncate text-muted-foreground">{suggestion.hint}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
