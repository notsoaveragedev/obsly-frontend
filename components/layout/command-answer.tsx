import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { Answer } from "@/lib/mock/assistant";

export type AnswerState = { phase: "idle" } | { phase: "thinking" } | { phase: "done"; answer?: Answer };

type CommandAnswerProps = { state: AnswerState; onOpen: (href: string) => void; onBack: () => void };

export function CommandAnswer({ state, onOpen, onBack }: CommandAnswerProps) {
  const answer = state.phase === "done" ? state.answer : undefined;

  return (
    <div aria-live="polite" className="min-h-40 p-5">
      {state.phase === "thinking" ? (
        <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <Spinner size={15} /> Reading your last 24 hours
        </p>
      ) : (
        <>
          <p className="text-base leading-relaxed">
            {answer?.text ?? "Obsly can’t answer that one yet. Try one of the suggested questions, or search for an issue by name."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {answer && (
              <Button size="lg" onClick={() => onOpen(answer.link.href)}>
                {answer.link.label}
              </Button>
            )}
            <Button size="lg" variant="secondary" onClick={onBack}>
              Ask something else
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
