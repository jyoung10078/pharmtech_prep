"use client";

import { usePracticeRun } from "@/components/usePracticeRun";
import { usePractice } from "@/components/PracticeProvider";

import { useState } from "react";
import { mathTemplates as source } from "@/data/math";
import StepSolution from "@/components/StepSolution";
import { selectTemplates } from "@/lib/math-practice";
import { MathStep } from "@/data/types";

interface ActiveProblem {
  id: string;
  statement: string;
  answer: number;
  tolerance: number;
  unit: string;
  steps: MathStep[];
}

export default function MathPage({ templateId }: { templateId?: string }) {
  const study = usePractice();
  const mathTemplates = selectTemplates(study.ordered(source), templateId);
  const [problem, setProblem] = useState<ActiveProblem | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const run = usePracticeRun("math", false);

  function handleGenerate() {
    run.start();
    study.restart();
    const template =
      !problem && study.target >= 0
        ? mathTemplates[0]
        : mathTemplates[Math.floor(Math.random() * mathTemplates.length)];
    setProblem({ ...template.generateProblem(), id: template.id });
    setUserAnswer("");
    setSubmitted(false);
    setShowSolution(false);
    setValidationError(null);
  }

  function handleSubmit() {
    if (userAnswer.trim() === "" || isNaN(parseFloat(userAnswer))) {
      setValidationError("Please enter a valid number before submitting.");
      return;
    }
    setValidationError(null);
    if (!problem || submitted) return;
    run.answer();
    run.complete();
    study.record(
      problem.id,
      Math.abs(parseFloat(userAnswer) - problem.answer) <= problem.tolerance,
    );
    setSubmitted(true);
  }

  const isCorrect =
    submitted && problem !== null
      ? Math.abs(parseFloat(userAnswer) - problem.answer) <= problem.tolerance
      : null;

  if (mathTemplates.length === 0) {
    return (
      <main className="max-w-3xl mx-auto py-12 px-6">
        <p className="text-gray-500">No content available. Check back soon!</p>
      </main>
    );
  }

  const Container = templateId ? "section" : "main";
  const Heading = templateId ? "h2" : "h1";
  return (
    <Container className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <Heading className="text-3xl font-bold text-slate-900 mb-2">
          {templateId ? "Practice this method" : "Pharmacy Math"}
        </Heading>
        <p className="text-slate-500 mb-8">
          Practice randomized pharmacy calculations with step-by-step solutions.
        </p>

        {problem && study.controls(problem.id)}
        {!problem ? (
          /* ── IDLE STATE ── */
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-10 flex flex-col items-center gap-4">
            <p className="text-slate-500 text-center">
              Each problem includes a worked solution you can reveal at any
              time.
            </p>
            <button
              onClick={handleGenerate}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate Problem
            </button>
          </div>
        ) : (
          /* ── PROBLEM ACTIVE ── */
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col gap-5">
            {/* Problem statement */}
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <p className="text-slate-800 text-base leading-relaxed">
                {problem.statement}
              </p>
            </div>

            {/* Answer input */}
            {!submitted && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="answer-input"
                  className="text-sm font-medium text-slate-700"
                >
                  Your answer ({problem.unit})
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    id="answer-input"
                    type="number"
                    step="any"
                    value={userAnswer}
                    onChange={(e) => {
                      setUserAnswer(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder={`Enter value in ${problem.unit}`}
                    className="w-56 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-slate-500 text-sm">{problem.unit}</span>
                </div>
                {validationError && (
                  <p className="text-red-600 text-sm mt-1" role="alert">
                    {validationError}
                  </p>
                )}
              </div>
            )}

            {/* Result feedback */}
            {submitted && (
              <div
                className={`flex items-center gap-2 rounded-lg px-4 py-3 font-semibold text-sm ${
                  isCorrect
                    ? "bg-green-50 border border-green-200 text-green-700"
                    : "bg-red-50 border border-red-200 text-red-700"
                }`}
                role="status"
              >
                {isCorrect ? (
                  <span>✓ Correct!</span>
                ) : (
                  <span>
                    ✗ Incorrect. The answer was {problem.answer} {problem.unit}.
                  </span>
                )}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {!submitted && (
                <button
                  onClick={handleSubmit}
                  className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Submit Answer
                </button>
              )}

              <button
                onClick={() => setShowSolution((v) => !v)}
                className="px-5 py-2 bg-slate-100 text-slate-700 font-semibold rounded-lg hover:bg-slate-200 transition-colors border border-slate-200"
              >
                {showSolution ? "Hide Solution" : "Show Solution"}
              </button>

              {submitted && (
                <button
                  onClick={handleGenerate}
                  className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                >
                  New Problem
                </button>
              )}
            </div>

            {/* Step-by-step solution */}
            {showSolution && <StepSolution steps={problem.steps} />}
          </div>
        )}
      </div>
    </Container>
  );
}
