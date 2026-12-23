import type { IssueDetail } from "@/lib/mock/issue-details/types";
import type { Issue } from "@/lib/mock/issues";
import { MEMBERS } from "@/lib/mock/settings";
import { formatCount } from "@/lib/overview/format";

type Topic = { question: string; words: string[]; answer: (issue: Issue, detail: IssueDetail) => string };

const TOPICS: Topic[] = [
  {
    question: "Which change caused it?",
    words: ["change", "changed", "caused", "broke", "author", "commit", "release", "deploy"],
    answer: ({ release }, { commit }) => {
      const author = MEMBERS.find(({ id }) => id === commit.author)?.name;
      return `Most likely “${commit.title}” (${commit.hash}) by ${author}, ${commit.when}. It changed ${commit.file}. The latest events come from ${release}.`;
    },
  },
  {
    question: "How do I fix it?",
    words: ["fix", "solve", "repair"],
    answer: (_, { fix }) => `Change ${fix.file}. ${fix.note} The exact lines are under “Suggested fix” on this page.`,
  },
  {
    question: "Who is affected?",
    words: ["affected", "users", "people", "impact"],
    answer: ({ users, events }, { impact }) => `${formatCount(users)} people so far, with ${formatCount(events)} events. ${impact}`,
  },
  {
    question: "Why does this happen?",
    words: ["why", "cause", "reason", "happen"],
    answer: (_, { cause }) => cause,
  },
];

export const QUESTIONS = TOPICS.map((topic) => topic.question).reverse();

const UNKNOWN = "Obsly can’t answer that one yet. It can tell you why this happens, who is affected, how to fix it and which change caused it.";

// stands in for a real model: finds the topic, then answers from this issue's own data
export function answerFor(question: string, issue: Issue, detail: IssueDetail) {
  const words = question.toLowerCase().split(/[^a-z]+/);
  const topic = TOPICS.find((item) => item.question === question) ?? TOPICS.find((item) => item.words.some((word) => words.includes(word)));
  return topic?.answer(issue, detail) ?? UNKNOWN;
}
