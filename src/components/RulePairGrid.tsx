'use client';

import React from 'react';
import { LawRulePair } from '@/data/types';

interface BlankIndex {
  rowIndex: number;
  side: 'left' | 'right';
}

interface RulePairGridProps {
  pair: LawRulePair;
  blankIndices: BlankIndex[];
  userAnswers: Record<string, string>;
  prior: Record<string, boolean>;
  submitted: Record<string, boolean>;
  onAnswerChange: (key: string, value: string) => void;
  onSubmitCell: (key: string, correct: string) => void;
}

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

export default function RulePairGrid({
  pair,
  blankIndices,
  userAnswers,
  prior,
  submitted,
  onAnswerChange,
  onSubmitCell,
}: RulePairGridProps) {
  const blankSet = new Set(
    blankIndices.map(({ rowIndex, side }) => `${rowIndex}-${side}`)
  );

  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-600 w-1/4" />
            <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">
              {pair.leftHeading}
            </th>
            <th className="border border-slate-300 px-3 py-2 text-left font-semibold text-slate-700">
              {pair.rightHeading}
            </th>
          </tr>
        </thead>
        <tbody>
          {pair.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="even:bg-slate-50">
              <td className="border border-slate-300 px-3 py-2 font-medium text-slate-600 align-top">
                {row.rowLabel}
              </td>
              {(['left', 'right'] as const).map((side) => {
                const key = `${rowIndex}-${side}`;
                const cell = row[side];
                const isBlank = blankSet.has(key);
                const isSubmitted = submitted[key];
                const userInput = userAnswers[key] ?? '';
                const isCorrect =
                  prior[key] ?? (isSubmitted && normalize(userInput) === normalize(cell.value));

                if (!isBlank) {
                  return (
                    <td
                      key={side}
                      className="border border-slate-300 px-3 py-2 text-slate-700 align-top"
                    >
                      {cell.value}
                    </td>
                  );
                }

                return (
                  <td
                    key={side}
                    className="border border-slate-300 px-3 py-2 align-top"
                  >
                    {isSubmitted ? (
                      <div className="space-y-1">
                        {isCorrect ? (
                          <div className="flex items-start gap-2 text-green-700">
                            <span className="text-lg leading-none">✓</span>
                            <span className="text-sm">{cell.value}</span>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div className="flex items-start gap-2 text-red-600">
                              <span className="text-lg leading-none">✗</span>
                              <span className="text-sm line-through opacity-70">
                                {userInput || "Previously missed"}
                              </span>
                            </div>
                            <div className="text-sm text-slate-700">
                              <span className="font-medium">Correct: </span>
                              {cell.value}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          value={userInput || "Previously missed"}
                          onChange={(e) => onAnswerChange(key, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') onSubmitCell(key, cell.value);
                          }}
                          placeholder={`Enter ${side} answer…`}
                          className="w-full rounded border border-slate-300 px-2 py-1 text-sm focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
                        />
                        <button
                          onClick={() => onSubmitCell(key, cell.value)}
                          disabled={!userInput.trim()}
                          className="self-start rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Check
                        </button>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
