"use client";

import { useEffect, useRef, useState } from "react";
import { FLOW_TABS } from "@/lib/landing/flow";
import { nearestTab, tabOffset, wrap } from "@/lib/landing/tab-strip";
import { cn } from "@/lib/utils";
import { useTabWidths } from "./use-tab-widths";

const COUNT = FLOW_TABS.length;
const DRAG_THRESHOLD = 5;

type TabStripProps = { active: number; onSelect: (index: number) => void; panelId: string };

// an endless row: `active` keeps counting up or down and the tabs repeat around it
export function TabStrip({ active, onSelect, panelId }: TabStripProps) {
  const { rowRef, widths } = useTabWidths(COUNT);
  const tabRefs = useRef(new Map<number, HTMLButtonElement>());
  const shouldFocus = useRef(false);
  const dragStart = useRef<number | null>(null);
  const [dragged, setDragged] = useState(0);
  const indexes = Array.from({ length: COUNT * 2 + 1 }, (_, i) => active - COUNT + i);

  useEffect(() => {
    if (shouldFocus.current) tabRefs.current.get(active)?.focus({ preventScroll: true });
    shouldFocus.current = false;
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    shouldFocus.current = true;
    onSelect(active + step);
  };

  const endDrag = (event: React.PointerEvent) => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    setDragged(0);
    if (Math.abs(dragged) > DRAG_THRESHOLD) {
      onSelect(nearestTab(indexes, active, widths, dragged));
      return;
    }
    const tab = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-index]");
    if (tab) onSelect(Number(tab.dataset.index));
  };

  return (
    <div className="flow-strip relative mx-auto h-12 max-w-4xl overflow-hidden">
      <div ref={rowRef} aria-hidden className="invisible absolute flex w-max">
        {FLOW_TABS.map(({ id, name }) => (
          <span key={id} className="flow-tab">
            {name}
          </span>
        ))}
      </div>
      <div
        role="tablist"
        aria-label="Parts of the app"
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (dragStart.current !== null) setDragged(event.clientX - dragStart.current);
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative h-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        {indexes.map((index) => {
          const isActive = index === active;
          const isOriginal = Math.abs(index - active) <= Math.floor(COUNT / 2);
          return (
            <button
              key={index}
              ref={(tab) => {
                if (tab) tabRefs.current.set(index, tab);
                else tabRefs.current.delete(index);
              }}
              type="button"
              role={isOriginal ? "tab" : undefined}
              aria-selected={isOriginal ? isActive : undefined}
              aria-controls={isOriginal ? panelId : undefined}
              aria-hidden={isOriginal ? undefined : true}
              tabIndex={isActive ? 0 : -1}
              data-index={index}
              onClick={(event) => {
                // a mouse click is handled when the pointer lifts; this one is the keyboard
                if (event.detail === 0) onSelect(index);
              }}
              className={cn("flow-tab absolute top-0.5 left-1/2", isActive && "flow-tab-active", dragged !== 0 && "flow-tab-dragging")}
              style={{ transform: `translateX(calc(${tabOffset(index, active, widths) + dragged}px - 50%))` }}
            >
              {FLOW_TABS[wrap(index, COUNT)].name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
