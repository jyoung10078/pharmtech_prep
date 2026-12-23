"use client";
import { useRef, useEffect, useCallback } from "react";
import { createRun } from "@/lib/traffic";
import { recommendedStart, track } from "@/lib/traffic-client";
import type { Mode } from "@/lib/study";

export function usePracticeRun(mode: Mode | "mixed", active = false) {
  const run = useRef<ReturnType<typeof createRun> | null>(null);
  const start = useCallback(() => {
    const id = crypto.randomUUID();
    run.current = createRun((stage) =>
      track({ action: "practice", id, mode, stage }),
    );
    run.current("start");
    recommendedStart(mode);
  }, [mode]);
  useEffect(() => {
    if (active && !run.current) start();
  }, [active, start]);
  return {
    start,
    answer: () => run.current?.("answer"),
    complete: () => run.current?.("complete"),
  };
}
