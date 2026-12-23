import type { CSSProperties } from "react";
import type { Question } from "@/lib/landing/ask";
import { VISUALS } from "./visuals";

const UNKNOWN = "This demo only knows four answers about one sample crash. Try one of the questions on this page.";

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="ask-word" style={{ "--i": i } as CSSProperties}>
      {word}{" "}
    </span>
  ));
}

export function Answer({ question }: { question?: Question }) {
  const Visual = question && VISUALS[question.id];
  return (
    <>
      <p className="max-w-[62ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
        <Words text={question?.answer ?? UNKNOWN} />
      </p>
      {Visual && (
        <div className="ask-visual mt-5 flex min-w-0 flex-1 rounded-2xl bg-(--cobalt-50) p-4 lg:mt-7 lg:p-7">
          <Visual />
        </div>
      )}
    </>
  );
}
