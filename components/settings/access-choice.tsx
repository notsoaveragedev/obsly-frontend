"use client";

import { useProjects } from "@/components/projects/projects-provider";
import { Checkbox } from "@/components/ui/checkbox";
import type { Access } from "@/lib/mock/settings";

type OptionProps = { label: string; note?: string; checked: boolean; onChange: () => void };

function Option({ label, note, checked, onChange }: OptionProps) {
  return (
    <li className="border-t border-border py-1 last:border-b">
      <Checkbox label={label} checked={checked} onChange={onChange}>
        <span className="min-w-0 text-sm">
          <span className="font-medium">{label}</span> {note && <span className="text-muted-foreground">{note}</span>}
        </span>
      </Checkbox>
    </li>
  );
}

type AccessChoiceProps = { value: Access; onChange: (value: Access) => void };

// every project, or a list of them
export function AccessChoice({ value, onChange }: AccessChoiceProps) {
  const { projects } = useProjects();
  const chosen = value === "all" ? projects.map(({ id }) => id) : value;
  const toggle = (id: string) => onChange(chosen.includes(id) ? chosen.filter((other) => other !== id) : [...chosen, id]);

  return (
    <ul>
      <Option label="All projects" note="and the ones you add later" checked={value === "all"} onChange={() => onChange(value === "all" ? [] : "all")} />
      {projects.map(({ id, name, platform }) => (
        <Option key={id} label={name} note={platform} checked={chosen.includes(id)} onChange={() => toggle(id)} />
      ))}
    </ul>
  );
}
