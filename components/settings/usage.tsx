"use client";

import { BannerScrim } from "@/components/banner-scrim";
import { useIssues } from "@/components/issues/issues-provider";
import { PaintedPanel } from "@/components/painted-panel";
import { useProjects } from "@/components/projects/projects-provider";
import { SettingRow } from "@/components/settings/setting-row";
import { useSettings } from "@/components/settings/settings-provider";
import { BrushMeter } from "@/components/ui/brush-meter";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import { Switch } from "@/components/ui/switch";
import { AI_USE, PLAN } from "@/lib/mock/settings";
import { formatCount } from "@/lib/overview/format";
import { sum } from "@/lib/overview/timeline";
import { forecast, getUsage, PERIOD_START } from "@/lib/settings/usage";

function EventsBanner({ used, today }: { used: number; today: number }) {
  return (
    <section aria-label="Events this month" className="brand relative overflow-hidden rounded-3xl bg-(--cobalt-deep)!">
      <PaintedPanel art="water" width={1200} height={400} className="absolute inset-0" />
      <BannerScrim />
      <div className="relative p-5 text-white sm:p-7">
        <p className="text-white/90">Events since {PERIOD_START}</p>
        <p className="mt-1 text-[2.5rem] leading-tight font-semibold tracking-tight tabular-nums">
          {formatCount(used)} <span className="text-lg font-normal tracking-normal text-white/90">of {formatCount(PLAN.events)}</span>
        </p>
        <BrushMeter label="Events used" value={used} max={PLAN.events} className="mt-4 h-4 max-w-120 text-white" />
        <p className="mt-4 max-w-[46ch] leading-relaxed text-white/90">
          {forecast(used, today)}
        </p>
      </div>
    </section>
  );
}

function ByProject({ rows, used }: Omit<ReturnType<typeof getUsage>, "today">) {
  return (
    <section>
      <SectionTitle note="Which projects the events came from">By project</SectionTitle>
      <ul>
        {rows.map(({ id, name, events }) => (
          <li key={id} className="grid grid-cols-[minmax(0,1fr)_4rem] items-center gap-x-6 border-t border-border py-3.5 last:border-b sm:grid-cols-[10rem_minmax(0,1fr)_4rem]">
            <span className="truncate font-medium">{name}</span>
            <span aria-hidden className="h-1.5 max-sm:hidden">
              <span className="block h-full rounded-full bg-(--chart-lead)" style={{ width: `${used && (events / used) * 100}%` }} />
            </span>
            <span className="text-right tabular-nums">{formatCount(events)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const LIMITS = [250_000, 500_000, 1_000_000].map((limit) => ({ value: String(limit), label: `${formatCount(limit)} tokens` }));

function AiBudget() {
  const { aiLimit, change } = useSettings();
  const used = sum(AI_USE.map(({ tokens }) => tokens));

  return (
    <section>
      <SectionTitle note="Obsly uses the AI only when someone asks, and keeps each explanation">AI budget</SectionTitle>
      <BrushMeter label="AI tokens used" value={used} max={aiLimit} className="h-4 text-primary" />
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="font-medium text-foreground tabular-nums">{formatCount(used)}</span> of {formatCount(aiLimit)} tokens
      </p>
      <div className="mt-5">
        {AI_USE.map(({ name, tokens }) => (
          <SettingRow key={name} label={name}>
            <span className="tabular-nums">{formatCount(tokens)}</span>
          </SettingRow>
        ))}
        <SettingRow label="Monthly limit" note="At the limit, explanations pause until next month. Errors keep arriving.">
          <MenuPicker label="Monthly limit" value={String(aiLimit)} onChange={(value) => change({ aiLimit: Number(value) }, { action: "org.updated", metadata: { aiLimit: value } })} options={LIMITS} />
        </SettingRow>
      </div>
    </section>
  );
}

export function Usage() {
  const { issues } = useIssues();
  const { projects } = useProjects();
  const { eventWarning, change } = useSettings();
  const { rows, used, today } = getUsage(issues, projects);

  return (
    <>
      <h2 className="sr-only">Usage</h2>
      <EventsBanner used={used} today={today} />
      {rows.length > 0 && <ByProject rows={rows} used={used} />}
      <section>
        <SectionTitle>When events run out</SectionTitle>
        <SettingRow label="Warn the owners early" note={`An email at 80%, which is ${formatCount(PLAN.events * 0.8)} events. At the limit, new events are dropped.`}>
          <Switch aria-label="Warn the owners early" checked={eventWarning} onCheckedChange={(checked) => change({ eventWarning: checked }, { action: "org.updated", metadata: { eventWarning: checked } })} />
        </SettingRow>
      </section>
      <AiBudget />
    </>
  );
}
