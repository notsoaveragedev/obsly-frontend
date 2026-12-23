"use client";

import { FLOW_TABS } from "@/lib/landing/flow";
import { PaintedPanel } from "@/components/landing/painted-panel";
import { MOCKS } from "./mocks";

type StageProps = { id: string; active: number };

export function Stage({ id, active }: StageProps) {
  return (
    <div id={id} role="tabpanel" aria-label={`${FLOW_TABS[active].name} in the app, with sample data`} className="flow-stage">
      <div aria-hidden className="flow-slab">
        <PaintedPanel art="strata" width={1280} height={460} />
      </div>
      <div className="flow-scale">
        {FLOW_TABS.map(({ id: tabId }, i) => {
          const Mock = MOCKS[tabId];
          return (
            <div key={tabId} data-on={i === active} aria-hidden={i !== active} inert={i !== active} className="flow-mock">
              <Mock />
            </div>
          );
        })}
      </div>
    </div>
  );
}
