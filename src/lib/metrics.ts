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
