"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BannerScrim } from "@/components/banner-scrim";
import { PaintedPanel } from "@/components/painted-panel";
import type { Project } from "@/lib/mock/projects";
import { isLive, STEP_COUNT } from "@/lib/setup/steps";

const TRAVEL_MS = 900;

function wordsFor(project: Project) {
  if (isLive(project)) return { title: `${project.name} is sending events`, body: "Nothing you have to do. The steps below are here when you want to change something." };
  if (project.hasTested) return { title: `Obsly is ready for ${project.name}`, body: "The test error arrived. It was sent from this page, so your app still needs the first two steps." };
  return { title: "Waiting for the first event", body: `Add the first two steps to ${project.name}. This page changes as soon as its first event lands.` };
}

function Progress({ done }: { done: number }) {
  return (
    <div className="mt-6">
      <div aria-hidden className="flex max-w-72 gap-1">
        {Array.from({ length: STEP_COUNT }, (_, i) => (
          <span key={i} className={i < done ? "h-1.5 flex-1 rounded-full bg-white" : "h-1.5 flex-1 rounded-full bg-white/30"} />
        ))}
      </div>
      <p className="mt-2 text-sm text-white/90">
        {done} of {STEP_COUNT} steps done
      </p>
    </div>
  );
}

type SetupBannerProps = { project: Project; done: number; onArrive: () => void };

// dark while nothing has arrived, a lit path once something has
export function SetupBanner({ project, done, onArrive }: SetupBannerProps) {
  const [isSending, setIsSending] = useState(false);
  const sendRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLAnchorElement>(null);
  const { title, body } = wordsFor(project);
  const hasEvent = isLive(project) || project.hasTested;
  const art = hasEvent ? "trail" : "night";

  // stands in for the trip to the server and back
  useEffect(() => {
    if (!isSending) return;
    const timer = window.setTimeout(() => {
      // the button is about to go, so whoever is on it lands on the next one
      if (document.activeElement === sendRef.current) openRef.current?.focus();
      setIsSending(false);
      onArrive();
    }, TRAVEL_MS);
    return () => window.clearTimeout(timer);
  }, [isSending, onArrive]);

  return (
    <section aria-label="Status" className="brand relative flex min-h-72 items-end overflow-hidden rounded-3xl bg-(--cobalt-deep)!">
      <PaintedPanel key={art} art={art} width={1200} height={400} seconds={1.2} className="absolute inset-0" />
      <BannerScrim />
      <div className="relative p-5 text-white sm:p-7">
        <div aria-live="polite">
          <h2 className="max-w-[20ch] text-3xl leading-tight font-semibold tracking-tight break-words sm:text-[2.5rem]">{title}</h2>
          <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-white/90">{body}</p>
          <p className="sr-only">{isSending && "The test error is on its way to Obsly"}</p>
        </div>
        <Progress done={done} />
        <div className="mt-6 flex flex-wrap gap-2.5">
          {!hasEvent && (
            <button ref={sendRef} type="button" aria-disabled={isSending} onClick={() => setIsSending(true)} className="brand-button brand-button-light aria-disabled:opacity-80">
              {isSending ? "Sending" : "Send a test error"}
            </button>
          )}
          <Link ref={openRef} href={`/projects/${project.id}`} className={hasEvent ? "brand-button brand-button-light" : "brand-button brand-button-ghost"}>
            Open project
          </Link>
        </div>
      </div>
    </section>
  );
}
