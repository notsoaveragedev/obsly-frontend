import type { Project } from "@/lib/mock/projects";
import { environmentsOf } from "@/lib/projects/health";

export type StepId = "install" | "start" | "test" | "code" | "source-maps" | "releases" | "tracing";

type Step = { id: StepId; title: string; note: string };

export const FIRST_STEPS: Step[] = [
  { id: "install", title: "Install the SDK", note: "One package for the browser and the server" },
  { id: "start", title: "Start it with your app", note: "A few lines, with this project’s key already in them" },
  { id: "test", title: "Check that it works", note: "Send one error on purpose and see it arrive" },
];

export const MORE_STEPS: Step[] = [
  { id: "code", title: "Link your code", note: "Shows the commit and the author behind an error" },
  { id: "source-maps", title: "Upload source maps", note: "Turns minified stack traces back into your own code" },
  { id: "releases", title: "Tell Obsly about releases", note: "Shows which version broke, and which one fixed it" },
  { id: "tracing", title: "Follow a click to the server", note: "Connects a button in the browser to the request that failed" },
];

const ALL_STEPS = [...FIRST_STEPS, ...MORE_STEPS];

// what the backend has seen these projects do so far
const SEEN: Record<string, StepId[]> = {
  "web-storefront": ["source-maps", "releases", "tracing"],
  "checkout-api": ["source-maps", "releases", "tracing"],
  "mobile-ios": ["releases"],
  "edge-workers": ["releases"],
};

export const isLive = ({ id }: Project) => environmentsOf(id).length > 0;

// a real event proves the first three steps; the test error is sent from Setup, so it proves none of them
export function doneSteps(project: Project): StepId[] {
  const done = [...(isLive(project) ? FIRST_STEPS.map(({ id }) => id) : []), ...(project.repo ? ["code"] : []), ...(SEEN[project.id] ?? [])];
  return ALL_STEPS.map(({ id }) => id).filter((id) => done.includes(id));
}

export const nextStep = (done: StepId[]) => ALL_STEPS.find(({ id }) => !done.includes(id));

export const STEP_COUNT = ALL_STEPS.length;
