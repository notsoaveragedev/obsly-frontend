import { FileCode, GitPullRequestDraft, Route } from "lucide-react";
import { EXPLAIN_POINTS } from "@/lib/landing/explain";
import { Collage } from "./collage";
import { LastSteps } from "./last-steps";
import "./explain.css";

const ICONS = { line: FileCode, steps: Route, fix: GitPullRequestDraft };

function Intro() {
  return (
    <div className="explain-intro">
      <h2 id="explain-title" className="landing-h2 max-w-[9em]">
        A crash report you can actually read
      </h2>
      <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-(--ink-soft) lg:text-xl">
        This is one crash, twice. First the way the browser reports it, then the way Obsly explains it.
      </p>
      <LastSteps />
    </div>
  );
}

function Points() {
  return (
    <div className="explain-points">
      <h3 className="landing-h3 max-w-[12em]">Every explanation comes with its evidence.</h3>
      <ul className="mt-8 lg:mt-12">
        {EXPLAIN_POINTS.map(({ art, lead, rest }) => {
          const Icon = ICONS[art];
          return (
            <li key={art} className="explain-rule flex items-center gap-5 py-5 lg:min-h-24">
              <Icon aria-hidden size={26} strokeWidth={1.75} className="shrink-0 text-(--cobalt)" />
              <p className="max-w-[38ch] leading-snug text-(--ink-soft)">
                <strong className="font-semibold text-(--ink)">{lead}</strong> {rest}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ExplainSection() {
  return (
    <section
      id="explain"
      aria-labelledby="explain-title"
      className="explain-track relative mx-2 rounded-[2rem] bg-(--stone) sm:mx-4 lg:rounded-[3rem]"
    >
      <div className="explain-stage landing-wrap">
        <div className="explain-copy">
          <Intro />
          <Points />
        </div>
        <Collage />
      </div>
    </section>
  );
}
