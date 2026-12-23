import type { AnswerChoice } from "../data/types";
import type { Mode } from "./study";

export const topics: Mode[] = [
  "math",
  "sig",
  "pharmacology",
  "case-vignette",
  "federal-law",
];
export type Question = {
  id: string;
  mode: Mode;
  prompt: string;
  choices: AnswerChoice[];
};

export function ready(bank: Question[]) {
  return (
    new Set(bank.map((q) => q.id)).size === bank.length &&
    topics.every((mode) => bank.filter((q) => q.mode === mode).length >= 2) &&
    bank.every(
      (q) =>
        q.id.trim() &&
        q.prompt.trim() &&
        topics.includes(q.mode) &&
        q.choices.length >= 2 &&
        new Set(q.choices.map((c) => c.id)).size === q.choices.length &&
        new Set(q.choices.map((c) => c.text.trim().toLowerCase())).size ===
          q.choices.length &&
        q.choices.filter((c) => c.isCorrect).length === 1 &&
        q.choices.every(
          (c) => c.id.trim() && c.text.trim() && c.explanation.trim(),
        ),
    )
  );
}

function shuffled<T>(entries: T[]) {
  const result = [...entries];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function startTest(bank: Question[]) {
  if (!ready(bank)) throw Error("Insufficient reviewed questions");
  const selected = topics.flatMap((mode) =>
    shuffled(bank.filter((q) => q.mode === mode)).slice(0, 2),
  );
  return {
    questions: shuffled(selected).map((q) => ({
      ...q,
      choices: shuffled(q.choices),
    })),
    answers: [] as AnswerChoice[],
  };
}
export type Run = ReturnType<typeof startTest>;

export function submit(run: Run, id: string, choice: string) {
  const question = run.questions[run.answers.length];
  const answer = question?.choices.find((c) => c.id === choice);
  if (!answer || question.id !== id) return run;
  return { ...run, answers: [...run.answers, answer] };
}
export function grade(run: Run) {
  return run.answers.filter((a) => a.isCorrect).length;
}
