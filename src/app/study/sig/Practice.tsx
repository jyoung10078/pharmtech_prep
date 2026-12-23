"use client";

import { usePracticeRun } from "@/components/usePracticeRun";
import { usePractice } from "@/components/PracticeProvider";

import { useState } from "react";
import { sigEntries as source } from "@/data/sig";
import SigLabel from "@/components/SigLabel";

type SelfGrade = "correct" | "incorrect" | null;

export default function SigPage() {
  const study = usePractice();
  const sigEntries = study.ordered(source);
  const [currentIndex, setCurrentIndex] = useState(study.start);
  const [userTranslation, setUserTranslation] = useState("");
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [selfGrade, setSelfGrade] = useState<SelfGrade>(null);

  const isDone = currentIndex >= sigEntries.length;
  const entry = isDone ? null : sigEntries[currentIndex];

  const run = usePracticeRun("sig", !isDone);

  // --- EMPTY STATE ---
  if (sigEntries.length === 0) {
    return (
      <main className="max-w-3xl mx-auto py-12 px-6">
        <p className="text-gray-500">No content available. Check back soon!</p>
      </main>
    );
  }

  function advance() {
    setCurrentIndex((i) => i + 1);
    setUserTranslation("");
    setSelectedField(null);
    setRevealed(false);
    setSelfGrade(null);
  }

  function restart() {
    run.start();
    study.restart();
    setCurrentIndex(0);
    setUserTranslation("");
    setSelectedField(null);
    setRevealed(false);
    setSelfGrade(null);
  }

  // ── All done ──────────────────────────────────────────────────────────────
  if (isDone) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">All done!</h1>
          <p className="text-slate-500">
            You reviewed all {sigEntries.length} sig entries.
          </p>
          {study.controls()}
          <button
            onClick={restart}
            className="mt-4 px-6 py-2 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 transition-colors"
          >
            Restart
          </button>
        </div>
      </main>
    );
  }

  // ── Entry guard (should never be null here, but narrows the type) ─────────
  if (!entry) return null;

  // ── Progress indicator ────────────────────────────────────────────────────
  const progress = `${currentIndex + 1} / ${sigEntries.length}`;

  // ── Decode variant ────────────────────────────────────────────────────────
  if (entry.variant === "decode") {
    const canSubmit = userTranslation.trim().length > 0;

    return (
      <main className="min-h-screen bg-slate-50 p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {study.controls(entry.id)}
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-slate-900">Sig Decoder</h1>
            <span className="text-sm text-slate-500">{progress}</span>
          </div>

          {/* Label */}
          <SigLabel
            sig={entry.sig}
            variant="decode"
            selectedField={null}
            onFieldClick={() => {}}
          />

          {/* Input phase */}
          {!revealed && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-700">
                Type your plain-English translation:
              </label>
              <textarea
                value={userTranslation}
                onChange={(e) => setUserTranslation(e.target.value)}
                rows={3}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400 resize-none"
                placeholder="e.g. Take 1 tablet by mouth twice daily…"
              />
              <button
                onClick={() => setRevealed(true)}
                disabled={!canSubmit}
                className="px-5 py-2 rounded-lg bg-slate-800 text-white font-medium text-sm hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Submit
              </button>
            </div>
          )}

          {/* Revealed phase */}
          {revealed && (
            <div className="space-y-5">
              {/* Side-by-side comparison */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-600 mb-1">
                    Your answer
                  </p>
                  <p className="text-sm text-slate-800">
                    {userTranslation.trim()}
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-600 mb-1">
                    Correct answer
                  </p>
                  <p className="text-sm text-slate-800">{entry.plainEnglish}</p>
                </div>
              </div>

              {/* Abbreviation glossary */}
              <div className="bg-slate-100 rounded-lg p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                  Abbreviation Glossary
                </p>
                <ul className="space-y-1">
                  {entry.abbreviations.map(({ abbr, meaning }) => (
                    <li key={abbr} className="text-sm text-slate-700">
                      <span className="font-semibold font-mono">{abbr}</span>
                      {" — "}
                      {meaning}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Self-grade buttons */}
              {selfGrade === null && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      run.answer();
                      if (currentIndex === sigEntries.length - 1)
                        run.complete();
                      study.record(entry.id, true, "self");
                      setSelfGrade("correct");
                    }}
                    className="flex-1 py-2 rounded-lg bg-green-600 text-white font-medium text-sm hover:bg-green-500 transition-colors"
                  >
                    Got it ✓
                  </button>
                  <button
                    onClick={() => {
                      run.answer();
                      if (currentIndex === sigEntries.length - 1)
                        run.complete();
                      study.record(entry.id, false, "self");
                      setSelfGrade("incorrect");
                    }}
                    className="flex-1 py-2 rounded-lg bg-red-500 text-white font-medium text-sm hover:bg-red-400 transition-colors"
                  >
                    Missed it ✗
                  </button>
                </div>
              )}

              {/* After self-grade */}
              {selfGrade !== null && (
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    {selfGrade === "correct"
                      ? "Marked as correct."
                      : "Marked as missed — review the glossary above."}
                  </p>
                  <button
                    onClick={advance}
                    className="px-5 py-2 rounded-lg bg-slate-800 text-white font-medium text-sm hover:bg-slate-700 transition-colors"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    );
  }

  // ── Spot-error variant ────────────────────────────────────────────────────
  const canSubmitSpot = selectedField !== null;

  // Map errorField value back to our field key for comparison.
  // The sig entries store the erroneous abbreviation text in errorField (e.g. "QD").
  // Our field keys are: pharmacy | patient | prescriber | drug | qty | sig.
  // For these entries the error is always in the sig field.
  const correctFieldKey = "sig";

  const userWasCorrect =
    revealed && selectedField !== null && selectedField === correctFieldKey;

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {study.controls(entry.id)}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-900">Spot the Error</h1>
          <span className="text-sm text-slate-500">{progress}</span>
        </div>

        {/* Label */}
        <SigLabel
          sig={entry.sig}
          variant="spot-error"
          selectedField={selectedField}
          onFieldClick={(field) => !revealed && setSelectedField(field)}
        />

        {/* Prompt */}
        {!revealed && (
          <div className="space-y-3">
            <p className="text-sm text-slate-700">
              Click the field that contains a dangerous or erroneous
              abbreviation.
            </p>
            <button
              onClick={() => {
                run.answer();
                if (currentIndex === sigEntries.length - 1) run.complete();
                study.record(entry.id, selectedField === correctFieldKey);
                setRevealed(true);
              }}
              disabled={!canSubmitSpot}
              className="px-5 py-2 rounded-lg bg-slate-800 text-white font-medium text-sm hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Submit
            </button>
          </div>
        )}

        {/* Revealed phase */}
        {revealed && (
          <div className="space-y-4">
            {/* Result banner */}
            <div
              className={`rounded-lg px-4 py-3 text-sm font-medium ${
                userWasCorrect
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-800"
              }`}
            >
              {userWasCorrect
                ? "Correct! You identified the right field."
                : `Not quite. The error was in the Sig field (you selected: ${selectedField ?? "nothing"}).`}
            </div>

            {/* Explanation */}
            {entry.errorExplanation && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-600 mb-1">
                  Why it&rsquo;s dangerous
                </p>
                <p className="text-sm text-slate-800">
                  {entry.errorExplanation}
                </p>
              </div>
            )}

            {/* Abbreviation glossary */}
            <div className="bg-slate-100 rounded-lg p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                Abbreviation Glossary
              </p>
              <ul className="space-y-1">
                {entry.abbreviations.map(({ abbr, meaning }) => (
                  <li key={abbr} className="text-sm text-slate-700">
                    <span className="font-semibold font-mono">{abbr}</span>
                    {" — "}
                    {meaning}
                  </li>
                ))}
              </ul>
            </div>

            {/* Next button */}
            <div className="flex justify-end">
              <button
                onClick={advance}
                className="px-5 py-2 rounded-lg bg-slate-800 text-white font-medium text-sm hover:bg-slate-700 transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
