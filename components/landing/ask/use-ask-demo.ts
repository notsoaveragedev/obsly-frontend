"use client";

import { useEffect, useState } from "react";
import { findQuestion, QUESTIONS } from "@/lib/landing/ask";

const TYPE_MS = 36;
const PAUSE_MS = 450;
const READ_MS = 6500;

type Mode = "auto" | "picked" | "own";

// plays the questions in turn until someone picks a chip or writes their own
export function useAskDemo(running: boolean, isStill: boolean) {
  const [mode, setMode] = useState<Mode>("auto");
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(QUESTIONS[0].question.length);
  const [isAnswered, setIsAnswered] = useState(true);
  const [ownText, setOwnText] = useState("");

  const full = QUESTIONS[index]?.question ?? "";
  const canPlay = mode === "picked" || (mode === "auto" && running);

  useEffect(() => {
    if (!canPlay || isStill) return;
    const next = () => {
      if (length < full.length) return setLength(length + 1);
      if (!isAnswered) return setIsAnswered(true);
      if (mode !== "auto") return;
      setIndex((index + 1) % QUESTIONS.length);
      setLength(0);
      setIsAnswered(false);
    };
    const wait = length < full.length ? TYPE_MS : isAnswered ? READ_MS : PAUSE_MS;
    const timer = setTimeout(next, wait);
    return () => clearTimeout(timer);
  }, [canPlay, isStill, length, full, isAnswered, mode, index]);

  return {
    index,
    isAnswered,
    isOwn: mode === "own",
    text: mode === "own" ? ownText : full.slice(0, length),
    pick(next: number) {
      setMode("picked");
      setIndex(next);
      setLength(isStill ? QUESTIONS[next].question.length : 0);
      setIsAnswered(isStill);
    },
    write(text: string) {
      setMode("own");
      setOwnText(text);
      setIsAnswered(false);
    },
    submit() {
      if (mode === "own") setIndex(findQuestion(ownText));
      setIsAnswered(true);
    },
  };
}
