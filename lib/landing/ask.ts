export type AnswerVisual = "chain" | "diff" | "reach" | "release";

export type Question = {
  id: AnswerVisual;
  chip: string;
  question: string;
  answer: string;
  words: string[];
};

export const ASK_ISSUE = "OBS-4790";

// sample answers about the database timeout in the app's own demo data
export const QUESTIONS: Question[] = [
  {
    id: "chain",
    chip: "Why does it happen?",
    question: "Why do order pages never finish loading?",
    answer: "The database runs out of free connections. Each failed query keeps the one it was using, and at busy hours the next request waits 30 seconds and gives up.",
    words: ["why", "cause", "happen", "timeout", "slow"],
  },
  {
    id: "diff",
    chip: "How do I fix it?",
    question: "What is the smallest change that fixes this?",
    answer: "Hand the connection back even when a query fails. The change stays inside withConnection, so nothing that calls it has to move.",
    words: ["fix", "solve", "change", "patch"],
  },
  {
    id: "reach",
    chip: "Who is affected?",
    question: "Who has hit this error so far?",
    answer: "96 users in the last 3 days, mostly at peak hours. Each one was opening an order and got a spinner that never stopped.",
    words: ["who", "affected", "user", "many"],
  },
  {
    id: "release",
    chip: "Did a deploy cause it?",
    question: "Did this start with one of our deploys?",
    answer: "It came back with one. The error first appeared in 2.13.4, was marked resolved, and started again after 2.14.0.",
    words: ["deploy", "release", "start", "when", "version"],
  },
];

export function findQuestion(text: string) {
  const lower = text.toLowerCase();
  return QUESTIONS.findIndex(({ words }) => words.some((word) => lower.includes(word)));
}
