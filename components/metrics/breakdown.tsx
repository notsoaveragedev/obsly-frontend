"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuPicker } from "@/components/ui/menu-picker";
import { SectionTitle } from "@/components/ui/section-title";
import { breakDown, type Slice } from "@/lib/metrics/breakdown";
import type { Issue } from "@/lib/mock/issues";
import { DIMENSIONS, type Dimension } from "@/lib/mock/shares";
import { formatCount, formatPercent } from "@/lib/overview/format";
import type { Range } from "@/lib/overview/timeline";

const OPTIONS = DIMENSIONS.map((dimension) => ({ value: dimension, label: dimension }));

function SliceRow({ slice: { name, events, share, lead } }: { slice: Slice }) {
  return (
    <li>
      <p className="flex items-baseline justify-between gap-4">
        <span className="min-w-0 truncate font-medium">{name}</span>
        <span className="text-sm text-muted-foreground tabular-nums">
          {formatCount(events)} <b className="ml-1.5 font-semibold text-foreground">{formatPercent(share, 0)}</b>
        </span>
      </p>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-(--chart-lead)" style={{ width: `${share}%` }} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Mostly{" "}
        <Link href={`/issues/${lead}`} className="ring-focus rounded-sm font-mono text-xs underline-offset-4 hover:text-foreground hover:underline">
          {lead}
        </Link>
      </p>
    </li>
  );
}

export function Breakdown({ issues, range }: { issues: Issue[]; range: Range }) {
  const [dimension, setDimension] = useState<Dimension>("Browser");
  const slices = breakDown(issues, range, dimension);

  return (
    <section>
      <SectionTitle
        note={`Errors by ${dimension.toLowerCase()}, ${range.label.toLowerCase()}`}
        action={<MenuPicker label="Group by" value={dimension} onChange={(value) => setDimension(value as Dimension)} options={OPTIONS} />}
      >
        Where they come from
      </SectionTitle>
      {slices.length ? (
        <ul className="space-y-4">
          {slices.slice(0, 5).map((slice) => (
            <SliceRow key={slice.name} slice={slice} />
          ))}
        </ul>
      ) : (
        <p className="rounded-xl bg-muted px-5 py-8 text-sm text-muted-foreground">No errors in this period.</p>
      )}
    </section>
  );
}
