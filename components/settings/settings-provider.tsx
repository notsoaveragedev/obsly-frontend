"use client";

import { createContext, use, useState } from "react";
import type { AuditEntry } from "@/lib/mock/audit-log";
import { NOW } from "@/lib/mock/now";
import { ME, SETTINGS, type Member, type Settings } from "@/lib/mock/settings";

type Patch = Partial<Settings> | ((current: Settings) => Partial<Settings>);

// what the audit log keeps about a change; the backend will write this itself
type Change = Pick<AuditEntry, "action" | "target" | "metadata">;

type SettingsStore = Settings & {
  members: Member[];
  me: Member;
  // a function gets the newest settings, for buttons that are pressed later, like Undo
  change: (patch: Patch, logged?: Change) => void;
  changeMember: (id: string, patch: Partial<Member>, logged?: Change) => void;
  log: (logged: Change) => void;
};

const SettingsContext = createContext<SettingsStore | null>(null);

// one copy for the whole app, so a new name or a removed person shows on every page
export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState(SETTINGS);

  const change: SettingsStore["change"] = (patch, logged) => {
    const entry = logged && { ...logged, id: crypto.randomUUID(), actor: ME, createdAt: NOW };
    setSettings((current) => {
      const next = { ...current, ...(typeof patch === "function" ? patch(current) : patch) };
      return entry ? { ...next, audit: [entry, ...next.audit] } : next;
    });
  };
  const log: SettingsStore["log"] = (logged) => change({}, logged);
  const changeMember: SettingsStore["changeMember"] = (id, patch, logged) =>
    change(({ people }) => ({ people: people.map((person) => (person.id === id ? { ...person, ...patch } : person)) }), logged);

  const members = settings.people.filter((person) => !person.hasLeft);
  const me = settings.people.find(({ id }) => id === ME)!;

  return <SettingsContext value={{ ...settings, members, me, change, changeMember, log }}>{children}</SettingsContext>;
}

export function useSettings() {
  const store = use(SettingsContext);
  if (!store) throw new Error("useSettings needs a SettingsProvider above it");
  return store;
}
