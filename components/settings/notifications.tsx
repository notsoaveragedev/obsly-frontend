"use client";

import { AccessChoice } from "@/components/settings/access-choice";
import { SettingRow } from "@/components/settings/setting-row";
import { useSettings } from "@/components/settings/settings-provider";
import { Checkbox } from "@/components/ui/checkbox";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import type { Alert } from "@/lib/mock/settings";

const PACES = [
  { value: "now", label: "Right away" },
  { value: "hour", label: "Once an hour" },
  { value: "day", label: "Once a day" },
];

const CHANNELS = [
  { key: "email", label: "Email" },
  { key: "app", label: "In Obsly" },
] as const;

function AlertRow({ alert, onToggle }: { alert: Alert; onToggle: (channel: "email" | "app") => void }) {
  return (
    <li className="flex items-center border-t border-border py-2.5 last:border-b">
      <div className="min-w-0 flex-1 pr-4">
        <p className="font-medium">{alert.name}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{alert.note}</p>
      </div>
      {CHANNELS.map(({ key, label }) => (
        <span key={key} className="grid w-16 place-items-center">
          <Checkbox label={`${alert.name}: ${label}`} checked={alert[key]} onChange={() => onToggle(key)} />
        </span>
      ))}
    </li>
  );
}

export function Notifications() {
  const { alerts, alertProjects, emailPace, change } = useSettings();
  const hasEmail = alerts.some(({ email }) => email);

  const toggle = (id: string, channel: "email" | "app") =>
    change({ alerts: alerts.map((alert) => (alert.id === id ? { ...alert, [channel]: !alert[channel] } : alert)) });

  return (
    <>
      <section>
        <SectionTitle note="Only for you, your team chooses for themselves">Notifications</SectionTitle>
        <div aria-hidden className="flex justify-end pb-2 text-sm text-muted-foreground">
          {CHANNELS.map(({ key, label }) => (
            <span key={key} className="w-16 text-center whitespace-nowrap">
              {label}
            </span>
          ))}
        </div>
        <ul>
          {alerts.map((alert) => (
            <AlertRow key={alert.id} alert={alert} onToggle={(channel) => toggle(alert.id, channel)} />
          ))}
        </ul>
      </section>
      {hasEmail && (
        <section>
          <SectionTitle>Emails</SectionTitle>
          <SettingRow label="How often" note="An error that happens 500 times is still one line in one email.">
            <MenuPicker label="How often" value={emailPace} onChange={(value) => change({ emailPace: value })} options={PACES} />
          </SettingRow>
        </section>
      )}
      <section>
        <SectionTitle note="Mentions and assignments do not depend on this list">Projects you follow</SectionTitle>
        <AccessChoice value={alertProjects} onChange={(value) => change({ alertProjects: value })} />
      </section>
    </>
  );
}
