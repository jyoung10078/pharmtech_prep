"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { usePracticeRun } from "@/components/usePracticeRun";
import {
  grade,
  startTest,
  submit,
  type Question,
  type Run,
} from "@/lib/mixed-test";
import { catalog } from "@/lib/study";

export default function Test({ bank }: { bank: Question[] }) {
  const [run, setRun] = useState<Run | null>(null);
  const tracker = usePracticeRun("mixed");
  const heading = useRef<HTMLHeadingElement>(null);
  function focus() {
    requestAnimationFrame(() => heading.current?.focus());
  }
  function begin() {
    setRun(startTest(bank));
    tracker.start();
    focus();
  }
  const style = "rounded-lg bg-blue-800 px-5 py-3 text-white";
  if (!run)
    return (
      <button className={style} onClick={begin}>
        Start practice test
      </button>
    );
  const index = run.answers.length;
  const question = run.questions[index];
  if (!question)
    return (
      <section className="space-y-5">
        <h2 ref={heading} tabIndex={-1}>
          Your score · {grade(run)} out of {run.questions.length}
        </h2>
        {run.questions.map((q, i) => {
          const answer = run.answers[i];
          const correct = q.choices.find((c) => c.isCorrect)!;
          return (
            <article className="space-y-2 border-t pt-4" key={q.id}>
              <h3 className="font-semibold">
                {i + 1}. {q.prompt}
              </h3>
              <p>
                {answer.isCorrect ? "Correct" : "Incorrect"} · You chose{" "}
                {answer.text}
              </p>
              {!answer.isCorrect &&
                answer.explanation !== correct.explanation && (
                  <p>{answer.explanation}</p>
                )}
              <p>Answer · {correct.text}</p>
              <p>{correct.explanation}</p>
              <Link className="underline" href={"/study/" + q.mode}>
                Practice {catalog[q.mode].title}
              </Link>
            </article>
          );
        })}
        <button className={style} onClick={begin}>
          Try again
        </button>
      </section>
    );
  return (
    <form
      key={question.id}
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const choice = new FormData(event.currentTarget).get("choice");
        if (typeof choice !== "string") return;
        const next = submit(run, question.id, choice);
        if (next === run) return;
        tracker.answer();
        if (next.answers.length === next.questions.length) tracker.complete();
        setRun(next);
        focus();
      }}
    >
      <h2 ref={heading} tabIndex={-1}>
        Question {index + 1} of {run.questions.length}
      </h2>
      <fieldset className="space-y-3">
        <legend className="font-semibold">{question.prompt}</legend>
        {question.choices.map((c) => (
          <label className="block rounded-lg border p-3" key={c.id}>
            <input type="radio" name="choice" required value={c.id} /> {c.text}
          </label>
        ))}
      </fieldset>
      <button className={style} type="submit">
        {index + 1 === run.questions.length ? "See results" : "Next question"}
      </button>
    </form>
  );
}
