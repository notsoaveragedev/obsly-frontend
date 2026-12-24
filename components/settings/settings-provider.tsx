"use client";

import { createContext, use, useState } from "react";
import { ME, SETTINGS, type Member, type Settings } from "@/lib/mock/settings";

type Patch = Partial<Settings> | ((current: Settings) => Partial<Settings>);

type SettingsStore = Settings & {
  members: Member[];
  me: Member;
  // a function gets the newest settings, for buttons that are pressed later, like Undo
  change: (patch: Patch) => void;
  changeMember: (id: string, patch: Partial<Member>) => void;
};

const SettingsContext = createContext<SettingsStore | null>(null);

// one copy for the whole app, so a new name or a removed person shows on every page
export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState(SETTINGS);

  const change = (patch: Patch) => setSettings((current) => ({ ...current, ...(typeof patch === "function" ? patch(current) : patch) }));
  const changeMember = (id: string, patch: Partial<Member>) =>
    setSettings((current) => ({ ...current, people: current.people.map((person) => (person.id === id ? { ...person, ...patch } : person)) }));

  const members = settings.people.filter((person) => !person.hasLeft);
  const me = settings.people.find(({ id }) => id === ME)!;

  return <SettingsContext value={{ ...settings, members, me, change, changeMember }}>{children}</SettingsContext>;
}

export function useSettings() {
  const store = use(SettingsContext);
  if (!store) throw new Error("useSettings needs a SettingsProvider above it");
  return store;
}
