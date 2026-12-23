import type { FeaturePainting } from "./feature-stage";
import { ExplanationProof } from "./proofs/explanation-proof";
import { IssueProof } from "./proofs/issue-proof";
import { RedactionProof } from "./proofs/redaction-proof";
import { TrailProof } from "./proofs/trail-proof";

export type Feature = {
  name: "explain" | "group" | "trail" | "redact";
  title: string;
  titleEnd: string;
  body: string;
  proof: React.ReactNode;
  painting: FeaturePainting;
};

export const FEATURES: Feature[] = [
  {
    name: "explain",
    title: "A crash goes in.",
    titleEnd: "A clear answer comes out.",
    body: "Obsly reads your source, the clicks before the crash and the commit that touched the line. It writes down what broke, the likely cause and a fix to try. Ask it follow-up questions on the same page.",
    proof: <ExplanationProof />,
    painting: {
      ground: "storm",
      strokes: "lines",
      seconds: 2.4,
      label: "A painting. Wild blue strokes with one hot red knot fall out of a storm and settle into neat ruled lines.",
    },
  },
  {
    name: "group",
    title: "1,248 events.",
    titleEnd: "One issue.",
    body: "Crashes with the same error, message and code path are counted together, so your list shows problems instead of noise. If you disagree with a match, merge or split it yourself.",
    proof: <IssueProof />,
    painting: {
      ground: "paper",
      strokes: "gather",
      seconds: 2.2,
      label: "A painting. Hundreds of small blue marks drift together and become one bold brushstroke.",
    },
  },
  {
    name: "trail",
    title: "See the clicks",
    titleEnd: "that led to the crash.",
    body: "The SDK remembers the last 50 or so clicks, page changes and requests. When something breaks they arrive in order with the error, so you can walk the same path.",
    proof: <TrailProof />,
    painting: {
      ground: "field",
      strokes: "path",
      seconds: 2.4,
      label: "A painting. A bright path winds uphill through a deep blue field and stops at a red break in the ground.",
    },
  },
  {
    name: "redact",
    title: "Private data stays",
    titleEnd: "in the browser.",
    body: "Cookies, auth headers, email addresses and card-shaped numbers are removed before an event is sent. Add your own rules for anything else that should never leave.",
    proof: <RedactionProof />,
    painting: {
      ground: "water",
      strokes: "ink",
      seconds: 2.2,
      label: "A painting of sunlit water and reeds. Broad strokes of black ink cover parts of it.",
    },
  },
];
