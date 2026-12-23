import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";

type CodeStepProps = {
  code: string;
  // names the code for the copy button
  what: string;
  // what to pick above the code, such as a package manager
  picker?: React.ReactNode;
  children?: React.ReactNode;
};

// code to copy, with the words that go with it
export function CodeStep({ code, what, picker, children }: CodeStepProps) {
  return (
    <div>
      <div className="mb-2 flex min-h-10 flex-wrap items-center justify-between gap-2">
        {picker || <span className="text-sm text-muted-foreground first-letter:uppercase">{what}</span>}
        <CopyButton text={code} label="Copy" what={what} className="min-h-9 px-2.5 text-sm" />
      </div>
      <CodeBlock code={code} />
      {children}
    </div>
  );
}
