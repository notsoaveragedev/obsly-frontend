export const FAQ = [
  {
    question: "Does the AI run on every error?",
    answer:
      "No. It runs when you ask for an explanation, and the result is saved for that issue and release. A thousand repeats of the same crash do not mean a thousand AI calls.",
  },
  {
    question: "What leaves my users' browsers?",
    answer:
      "The error, its stack trace, recent steps such as clicks and requests, and basic device details. Cookies, auth headers, emails and card-shaped numbers are removed before anything is sent, and you can add your own rules.",
  },
  {
    question: "Can the SDK break my app?",
    answer:
      "It is built around one rule: never throw into the app it is watching. If Obsly cannot be reached, events wait in a queue and your users see nothing.",
  },
  {
    question: "How does it decide two crashes are the same?",
    answer:
      "It compares the error type, the message and the lines of your code involved, and ignores library code. If it gets one wrong, you can merge or split issues by hand.",
  },
  {
    question: "Will it change my code?",
    answer:
      "Not on its own. It can draft a fix as a GitHub pull request for you to review. Obsly never merges and never deploys.",
  },
];
