import type { AnswerVisual } from "@/lib/landing/ask";
import { Chain } from "./chain";
import { Diff } from "./diff";
import { Reach } from "./reach";
import { Release } from "./release";

export const VISUALS: Record<AnswerVisual, React.ComponentType> = { chain: Chain, diff: Diff, reach: Reach, release: Release };
