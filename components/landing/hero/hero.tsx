import { ActionLink } from "@/components/action-link";
import { HeroStage } from "./hero-stage";
import "./hero.css";

const HEADLINE = ["Every crash,", "explained."];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <HeroStage />
      <div className="landing-wrap hero-copy">
        <h1 id="hero-title" className="brand-h1">
          {HEADLINE.map((line, index) => (
            <span key={line} className="hero-line" style={{ "--line": index } as React.CSSProperties}>
              <span>{line} </span>
            </span>
          ))}
        </h1>
        <div className="hero-aside">
          <p className="text-xl leading-[1.35] md:text-2xl">
            Obsly catches the errors in your web app, finds the line that broke and tells you why in plain words.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <ActionLink href="/signup" variant="light">Start free</ActionLink>
            <ActionLink href="/login" variant="ghost">Sign in</ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
