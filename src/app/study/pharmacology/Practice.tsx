"use client";

import { usePracticeRun } from "@/components/usePracticeRun";
import { usePractice } from "@/components/PracticeProvider";

import { useState } from "react";
import { pharmacologyData as source } from "@/data/pharmacology";
import { FlashcardField } from "@/data/types";
import FlipCard from "@/components/FlipCard";
import ProgressBar from "@/components/ProgressBar";

type Screen = "SETUP" | "SESSION" | "COMPLETE";

const FIELD_LABELS: Record<FlashcardField, string> = {
  brandName: "Brand Name",
  genericName: "Generic Name",
  drugClass: "Drug Class",
  indication: "Indication",
};

const ALL_FIELDS: FlashcardField[] = [
  "brandName",
  "genericName",
  "drugClass",
  "indication",
];

export default function PharmacologyPage() {
  const study = usePractice();
  const pharmacologyData = study.ordered(source);
  const [screen, setScreen] = useState<Screen>(
    study.start >= source.length
      ? "COMPLETE"
      : study.start || study.target >= 0
        ? "SESSION"
        : "SETUP",
  );
  const [hiddenField, setHiddenField] = useState<FlashcardField>(
    (study.previous[0]?.part as FlashcardField) || "brandName",
  );
  const [currentIndex, setCurrentIndex] = useState(study.start);
  const [flipped, setFlipped] = useState(false);

  const cards = pharmacologyData;
  const total = cards.length;
  const card = cards[currentIndex];

  const run = usePracticeRun("pharmacology", screen === "SESSION");

  // --- EMPTY STATE ---
  if (pharmacologyData.length === 0) {
    return (
      <main className="max-w-3xl mx-auto py-12 px-6">
        <p className="text-gray-500">No content available. Check back soon!</p>
      </main>
    );
  }

  // --- SETUP screen ---
  if (screen === "SETUP") {
    return (
      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Pharmacology Flashcards
        </h1>
        <p className="text-slate-500 mb-8">
          Select the field you want to practice recalling. All other fields will
          be visible; the chosen field will be hidden until you flip the card.
        </p>

        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Hidden Field
          </label>
          <div className="flex flex-col gap-2">
            {ALL_FIELDS.map((field) => (
              <label
                key={field}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="radio"
                  name="hiddenField"
                  value={field}
                  checked={hiddenField === field}
                  onChange={() => setHiddenField(field)}
                  className="accent-blue-600"
                />
                <span className="text-slate-800">{FIELD_LABELS[field]}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setCurrentIndex(0);
            setFlipped(false);
            run.start();
            study.restart();
            setScreen("SESSION");
          }}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          Start Session
        </button>
      </main>
    );
  }

  // --- COMPLETE screen ---
  if (screen === "COMPLETE") {
    return (
      <main className="max-w-2xl mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Session Complete!
        </h1>
        {study.controls()}
        <p className="text-slate-500 mb-6">
          You reviewed all {total} cards with{" "}
          <span className="font-semibold text-slate-800">
            {FIELD_LABELS[hiddenField]}
          </span>{" "}
          hidden.
        </p>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 mb-8 text-left">
          <h2 className="font-semibold text-slate-700 mb-3">Deck Summary</h2>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>
              <span className="font-medium">Total cards:</span> {total}
            </li>
            <li>
              <span className="font-medium">Hidden field practiced:</span>{" "}
              {FIELD_LABELS[hiddenField]}
            </li>
          </ul>
        </div>

        <button
          onClick={() => {
            setCurrentIndex(0);
            setFlipped(false);
            setScreen("SETUP");
          }}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          Restart
        </button>
      </main>
    );
  }

  // --- SESSION screen ---
  const visibleFields = ALL_FIELDS.filter((f) => f !== hiddenField);

  const front = (
    <div className="w-full space-y-3">
      {visibleFields.map((field) => (
        <div key={field}>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            {FIELD_LABELS[field]}
          </span>
          <p className="text-base font-medium text-slate-800">{card[field]}</p>
        </div>
      ))}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {FIELD_LABELS[hiddenField]}
        </span>
        <p className="text-base font-medium text-slate-400 italic">???</p>
      </div>
    </div>
  );

  const back = (
    <div className="w-full space-y-3">
      {visibleFields.map((field) => (
        <div key={field}>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {FIELD_LABELS[field]}
          </span>
          <p className="text-base font-medium text-slate-800">{card[field]}</p>
        </div>
      ))}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {FIELD_LABELS[hiddenField]}
        </span>
        <p className="text-lg font-bold text-blue-800">{card[hiddenField]}</p>
      </div>
    </div>
  );

  const handleNext = (grade: boolean | null = null) => {
    run.answer();
    if (currentIndex === total - 1) run.complete();
    study.record(
      card.id,
      grade,
      grade === null ? "review" : "self",
      hiddenField,
    );
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      setFlipped(false);
    } else {
      setScreen("COMPLETE");
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setFlipped(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">
          Pharmacology Flashcards
        </h1>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
          Hiding:{" "}
          <span className="font-semibold text-slate-800">
            {FIELD_LABELS[hiddenField]}
          </span>
        </span>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <ProgressBar current={currentIndex + 1} total={total} />
      </div>

      {/* Flip card */}
      <div className="mb-6">
        <FlipCard
          front={front}
          back={back}
          flipped={flipped}
          onFlip={() => setFlipped((f) => !f)}
        />
      </div>

      {study.controls(card.id)}
      {flipped && (
        <div className="flex gap-3 mb-5 justify-center">
          <button
            className="rounded-xl bg-red-50 text-red-800 px-4 py-3"
            onClick={() => handleNext(false)}
          >
            Review again
          </button>
          <button
            className="rounded-xl bg-green-50 text-green-800 px-4 py-3"
            onClick={() => handleNext(true)}
          >
            Got it
          </button>
        </div>
      )}
      <div className="grid grid-cols-2 items-center gap-3 sm:flex sm:justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ← Previous
        </button>

        <button
          onClick={() => setFlipped((f) => !f)}
          className="col-span-2 row-start-1 rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
        >
          {flipped ? "Hide Answer" : "Reveal"}
        </button>

        <button
          onClick={() => handleNext()}
          className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          {currentIndex < total - 1 ? "Next →" : "Finish →"}
        </button>
      </div>
    </main>
  );
}
