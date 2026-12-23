"use client";

import { usePracticeRun } from "@/components/usePracticeRun";
import { usePractice } from "@/components/PracticeProvider";

import React, { useState } from "react";
import { caseVignettes as source } from "@/data/case-vignettes";
import VignetteCard from "@/components/VignetteCard";

export default function CaseVignettePage() {
  const study = usePractice();
  const caseVignettes = study.ordered(source);
  const [currentIndex, setCurrentIndex] = useState(study.start);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(
    study.previous.filter((a) => a.correct).length,
  );

  const total = caseVignettes.length;
  const isComplete = currentIndex >= total;

  const run = usePracticeRun("case-vignette", !isComplete);

  function handleSelect(id: string) {
    const vignette = caseVignettes[currentIndex];
    const chosen = vignette?.choices.find((c) => c.id === id);
    if (!chosen || selectedId !== null) return;
    run.answer();
    if (currentIndex === total - 1) run.complete();
    study.record(vignette.id, chosen.isCorrect);
    if (chosen.isCorrect) {
      setScore((s) => s + 1);
    }
    setSelectedId(id);
  }

  function handleNext() {
    setCurrentIndex((i) => i + 1);
    setSelectedId(null);
  }

  function handleRestart() {
    run.start();
    study.restart();
    setCurrentIndex(0);
    setSelectedId(null);
    setScore(0);
  }

  // Summary screen
  if (isComplete) {
    const percentage = total > 0 ? ((score / total) * 100).toFixed(1) : "0.0";
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-10 shadow-sm text-center">
          <h1 className="mb-4 text-3xl font-bold text-slate-800">
            Session Complete!
          </h1>
          <p className="mb-2 text-lg text-slate-600">
            You answered{" "}
            <span className="font-semibold text-green-600">{score}</span> out of{" "}
            <span className="font-semibold">{total}</span> correctly.
          </p>
          <p className="mb-8 text-4xl font-bold text-blue-600">{percentage}%</p>
          {study.controls()}
          <button
            onClick={handleRestart}
            className="rounded-lg bg-blue-600 px-8 py-3 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Restart
          </button>
        </div>
      </main>
    );
  }

  const vignette = caseVignettes[currentIndex]!;

  return (
    <main className="flex min-h-screen flex-col items-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800">Case Vignette</h1>
          <span className="text-sm text-slate-500">
            {currentIndex + 1} / {total}
          </span>
        </div>

        {study.controls(vignette.id)}
        <p className="mb-6 text-sm text-slate-500">
          Score: <span className="font-semibold text-green-600">{score}</span>
        </p>

        {/* Card */}
        <VignetteCard
          vignette={vignette}
          selectedId={selectedId}
          onSelect={handleSelect}
        />

        {/* Next button */}
        {selectedId !== null && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={handleNext}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-white font-semibold hover:bg-blue-700 transition-colors"
            >
              {currentIndex + 1 < total ? "Next" : "See Results"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
