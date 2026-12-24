"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { PaintedPanel } from "@/components/painted-panel";
import { SectionTitle } from "@/components/ui/section-title";
import type { ArtName } from "@/lib/art";
import { cn } from "@/lib/utils";

const THEMES: { value: string; label: string; note: string; art: ArtName[] }[] = [
  { value: "light", label: "Light", note: "White and stone", art: ["storm"] },
  { value: "dark", label: "Dark", note: "Easier at night", art: ["night"] },
  { value: "system", label: "Automatic", note: "Follows your device", art: ["storm", "night"] },
];

const noChanges = () => () => {};

// the server does not know the theme, so nothing is marked until the browser does
const useIsBrowser = () => useSyncExternalStore(noChanges, () => true, () => false);

export function Appearance() {
  const { theme, setTheme } = useTheme();
  const isBrowser = useIsBrowser();

  return (
    <section>
      <SectionTitle note="Only on this device">Appearance</SectionTitle>
      <div role="radiogroup" aria-label="Theme" className="grid gap-4 sm:grid-cols-3">
        {THEMES.map(({ value, label, note, art }) => {
          const isChosen = isBrowser && theme === value;
          return (
            <label key={value} className="group cursor-pointer">
              <input type="radio" name="theme" value={value} checked={isChosen} onChange={() => setTheme(value)} className="peer sr-only" />
              <span
                className={cn(
                  "flex h-36 overflow-hidden rounded-2xl ring-offset-2 ring-offset-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-6 peer-focus-visible:outline-ring sm:h-44",
                  isChosen ? "ring-2 ring-primary" : "group-hover:ring-2 group-hover:ring-border",
                )}
              >
                {art.map((name) => (
                  <span key={name} className="brand min-w-0 flex-1">
                    <PaintedPanel art={name} width={400} height={300} />
                  </span>
                ))}
              </span>
              <span className="mt-3 block font-medium">
                {label} {isChosen && <span className="font-normal text-muted-foreground">(chosen)</span>}
              </span>
              <span className="block text-sm text-muted-foreground">{note}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
