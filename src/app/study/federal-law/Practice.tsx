"use client";

import { usePracticeRun } from "@/components/usePracticeRun";
import { usePractice } from "@/components/PracticeProvider";

import React, { useState, useCallback } from "react";
import { lawRulePairs as source } from "@/data/federal-law";
import RulePairGrid from "@/components/RulePairGrid";

import { blanks } from "@/lib/study";

export default function FederalLawDrillPage() {
  const study = usePractice();
  const lawRulePairs = study.ordered(source);
  const [currentIndex, setCurrentIndex] = useState(study.start);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [prior, setPrior] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      study.previous
        .filter((a) => a.item === lawRulePairs[study.start]?.id)
        .map((a) => [a.part, a.correct === true]),
    ),
  );
  const [submitted, setSubmitted] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(Object.keys(prior).map((key) => [key, true])),
  );

  const pair = lawRulePairs[currentIndex];
  const blankIndices = pair
    ? blanks(pair.rows.length, source.indexOf(pair))
    : [];
  const isComplete = currentIndex >= lawRulePairs.length;

  const run = usePracticeRun("federal-law", !isComplete);

  /** All blanked cells for this pair have been submitted. */
  const allChecked =
    blankIndices.length > 0 &&
    blankIndices.every(
      ({ rowIndex, side }) => submitted[`${rowIndex}-${side}`],
    );

  const handleAnswerChange = useCallback((key: string, value: string) => {
    setUserAnswers((prev) => ({ ...prev, [key]: value }));
  }, []);

  function handleSubmitCell(key: string, correct: string) {
    const answer = userAnswers[key]?.trim();
    if (!answer || submitted[key]) return;
    run.answer();
    if (
      currentIndex === lawRulePairs.length - 1 &&
      blankIndices.every(({ rowIndex, side }) => {
        const cell = rowIndex + "-" + side;
        return cell === key || submitted[cell];
      })
    )
      run.complete();
    study.record(
      pair.id,
      answer.toLowerCase() === correct.trim().toLowerCase(),
      "auto",
      key,
    );
    setSubmitted((prev) => ({ ...prev, [key]: true }));
  }

  function handleNext() {
    const nextIndex = currentIndex + 1;
    setPrior({});
    setCurrentIndex(nextIndex);
    if (nextIndex < lawRulePairs.length) {
      setUserAnswers({});
      setSubmitted({});
    }
  }

  function handleRestart() {
    run.start();
    study.restart();
    setPrior({});
    setCurrentIndex(0);

    setUserAnswers({});
    setSubmitted({});
  }

  if (isComplete) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <h1 className="text-2xl font-bold text-slate-800">
          All drills complete!
        </h1>
        <p className="text-slate-600 text-center max-w-md">
          You have reviewed all {lawRulePairs.length} federal law comparison
          drills.
        </p>
        {study.controls()}
        <button
          onClick={handleRestart}
          className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 transition-colors"
        >
          Restart
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-800">
            Federal Law Drills
          </h1>
          <span className="text-sm text-slate-500">
            {currentIndex + 1} / {lawRulePairs.length}
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full transition-all"
            style={{
              width: `${((currentIndex + 1) / lawRulePairs.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {study.controls(pair.id)}
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">{pair.title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Blanked cells are marked for you to fill in. Type your answer and
          press{" "}
          <kbd className="rounded bg-slate-100 px-1 py-0.5 text-xs font-mono">
            Check
          </kbd>{" "}
          (or Enter) to verify.
        </p>
      </div>

      {/* Grid */}
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <RulePairGrid
          pair={pair}
          blankIndices={blankIndices}
          userAnswers={userAnswers}
          submitted={submitted}
          prior={prior}
          onAnswerChange={handleAnswerChange}
          onSubmitCell={handleSubmitCell}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={!allChecked}
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 transition-colors"
        >
          {currentIndex + 1 < lawRulePairs.length ? "Next Drill →" : "Finish"}
        </button>
      </div>
    </main>
  );
}
