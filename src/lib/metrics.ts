import type { Recorded } from "./study";

const dayMs = 86400000;
export function activity(rows: Recorded[], zone: string, now = new Date()) {
  let format: Intl.DateTimeFormat;
  try {
    format = new Intl.DateTimeFormat("sv-SE", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  } catch {
    format = new Intl.DateTimeFormat("sv-SE", { timeZone: "UTC" });
  }
  // Compare calendar dates, independent of daylight saving transitions.
  const day = (date: Date) => Date.parse(format.format(date)) / dayMs;
  const today = day(now);
  const days = new Map<number, number>();
  const sessions = new Map<string, Recorded[]>();
  const subjects = new Map<string, Recorded[]>();
  for (const row of rows) {
    const d = day(new Date(row.recorded_at));
    days.set(d, (days.get(d) ?? 0) + row.seconds);
    for (const [map, key] of [
      [sessions, row.mode + row.session_id],
      [subjects, row.mode + "/" + row.item],
    ] as const) {
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(row);
    }
  }
  let streak = 0;
  for (let d = days.has(today) ? today : today - 1; days.has(d); d--) streak++;
  const week = Array.from(
    { length: 7 },
    (_, i) => days.get(today - 6 + i) ?? 0,
  );
  const missed = [...subjects.values()]
    .map((group) => ({
      row: group[0],
      count: group.filter((r) => r.correct === false).length,
    }))
    .filter((m) => m.count)
    .sort((a, b) => b.count - a.count);
  const flashcards = [...subjects.values()].filter(
    (group) => group[0].mode === "pharmacology",
  );
  const recalled = flashcards.filter(
    (group) => group.find((r) => r.grading === "self")?.correct,
  ).length;
  return {
    today,
    week,
    streak,
    sessions: [...sessions.values()],
    missed,
    recalled,
    examDays: (date: string) => Date.parse(date) / dayMs - today,
  };
}

export function score(rows: Recorded[], grading: "auto" | "self") {
  const rated = rows.filter((r) => r.grading === grading);
  const correct = rated.filter((r) => r.correct).length;
  return rated.length
    ? Math.round((100 * correct) / rated.length) +
        "% (" +
        correct +
        "/" +
        rated.length +
        ")"
    : "—";
}

// Rows arrive newest first from the signed-in user's paginated progress query.
export function studyPlan(
  setting: string | undefined,
  owner: string,
  rows: (Recorded & { user_id?: string })[],
) {
  if (setting !== "enabled" || !owner) return null;
  const buckets = new Map<Recorded["mode"], boolean[]>();
  for (const row of rows) {
    if (
      row.user_id !== owner ||
      row.grading === "review" ||
      typeof row.correct !== "boolean"
    )
      continue;
    const grades = buckets.get(row.mode) ?? [];
    if (grades.length < 10) grades.push(row.correct);
    buckets.set(row.mode, grades);
  }
  const candidates = [...buckets]
    .filter(([, grades]) => grades.length >= 3)
    .map(([mode, grades]) => ({
      mode,
      total: grades.length,
      correct: grades.filter(Boolean).length,
    }))
    .sort(
      (a, b) =>
        a.correct / a.total - b.correct / b.total ||
        b.total - a.total ||
        a.mode.localeCompare(b.mode, "en"),
    );
  const topic = candidates[0];
  if (!topic)
    return {
      mode: "math" as const,
      reason:
        "Try a short math problem while you build up three graded responses in a topic.",
    };
  const focus =
    topic.correct / topic.total >= 0.8
      ? "All topics with enough responses reached 80% or higher. Refresh the one with the lowest score."
      : "Start with the topic with the lowest recent accuracy.";
  return {
    mode: topic.mode,
    reason:
      focus +
      " You marked or answered " +
      topic.correct +
      " of the last " +
      topic.total +
      " graded responses correctly in this topic.",
  };
}
