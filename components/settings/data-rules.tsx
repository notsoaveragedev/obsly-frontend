"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { ScrubTest } from "@/components/settings/scrub-test";
import { SettingRow } from "@/components/settings/setting-row";
import { useSettings } from "@/components/settings/settings-provider";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/input-field";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import { ShrinkingList } from "@/components/ui/shrinking-list";

const PERIODS = ["30", "60", "90"].map((days) => ({ value: days, label: `${days} days` }));

function PrivateFields() {
  const { privateFields, change } = useSettings();
  const [name, setName] = useState("");

  const save = (fields: string[]) => change({ privateFields: fields }, { action: "org.updated", metadata: { privateFields: fields } });

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const field = name.trim().toLowerCase();
    if (field && !privateFields.includes(field)) save([...privateFields, field]);
    setName("");
  };

  return (
    <div className="border-t border-border py-4">
      <p className="font-medium">Your own fields</p>
      <p className="mt-0.5 text-sm text-muted-foreground">The value of any field with this name is removed before the event is saved.</p>
      <ShrinkingList count={privateFields.length} aria-label="Your own fields" className="mt-3 flex flex-wrap gap-2">
        {privateFields.map((field) => (
          <li key={field} className="flex items-center rounded-lg bg-muted pl-3 font-mono text-[0.8125rem]">
            <span className="max-w-60 truncate">{field}</span>
            <button
              type="button"
              aria-label={`Stop removing ${field}`}
              onClick={() => save(privateFields.filter((other) => other !== field))}
              className="ring-focus grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:text-foreground"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ShrinkingList>
      <form onSubmit={add} className="mt-3 flex max-w-90 items-end gap-2">
        <div className="min-w-0 flex-1">
          <InputField aria-label="Field name" placeholder="address" autoCapitalize="none" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <Button type="submit" size="xl" variant="outline" className="h-11" focusableWhenDisabled disabled={!name.trim()}>
          Add field
        </Button>
      </form>
    </div>
  );
}

export function DataRules() {
  const { keepDays, privateFields, change } = useSettings();

  return (
    <>
      <section>
        <SectionTitle note="What never reaches your team, whatever an error carries with it">Private data</SectionTitle>
        <div className="border-t border-border py-4">
          <p className="font-medium">Always removed</p>
          <p className="mt-0.5 text-sm text-muted-foreground">Cookies, sign-in headers, email addresses and card numbers. This happens in your app, before anything is sent.</p>
        </div>
        <PrivateFields />
        <ScrubTest fields={privateFields} />
      </section>
      <section>
        <SectionTitle>How long Obsly keeps it</SectionTitle>
        <SettingRow label="Events" note="Older events are deleted for good. The issue, its history and its counts stay.">
          <MenuPicker label="Keep events for" value={String(keepDays)} onChange={(value) => change({ keepDays: Number(value) }, { action: "org.updated", metadata: { keepDays: value } })} options={PERIODS} />
        </SettingRow>
      </section>
    </>
  );
}
