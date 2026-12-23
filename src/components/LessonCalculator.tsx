"use client";

import { useState } from "react";
import { calculate, fields, type Calculation } from "@/lib/calculations";

export default function LessonCalculator({ topic }: { topic: Calculation }) {
  const [values, setValues] = useState<string[]>(() => fields[topic].map(() => ""));
  const [submitted, setSubmitted] = useState(false);
  const result = submitted ? calculate(topic, values) : null;
  const whole = topic === "days-supply";
  return (
    <section aria-labelledby="calculator-title" className="rounded-xl border border-slate-200 bg-white p-5 text-slate-900">
      <h2 id="calculator-title" className="text-xl font-bold">Try the calculation</h2>
      <p className="mt-2">For practice only. Use hypothetical numbers and keep patient information out of this exercise.</p>
      <p id="number-format" className="my-3 text-sm text-slate-700">
        Use positive {whole ? "whole numbers" : "numbers with up to three decimal places"} below 1,000,000.
      </p>
      <form autoComplete="off" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
        {fields[topic].map((label, index) => (
          <label key={label} className="mb-3 block font-medium">
            {label}
            <input
              className="mt-1 block w-full rounded-md border border-slate-500 px-3 py-2"
              aria-describedby="number-format"
              inputMode={whole ? "numeric" : "decimal"}
              value={values[index]}
              onChange={event => {
                setSubmitted(false);
                setValues(values.map((value, i) => i === index ? event.target.value : value));
              }}
            />
          </label>
        ))}
        <button className="rounded-lg bg-blue-700 px-4 py-3 font-bold text-white">Calculate</button>
        <button type="button" className="ml-2 p-3 underline" onClick={() => {
          setSubmitted(false);
          setValues(fields[topic].map(() => ""));
        }}>Reset</button>
        <p role="status" className="my-3 font-semibold">
          {submitted && (result ?? "Check each field and use the number format above.")}
        </p>
      </form>
      <a href="#practice" className="text-blue-800 underline">Practice with random values</a>
    </section>
  );
}
