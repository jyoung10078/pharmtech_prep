import Link from "next/link";
import { requireUser } from "@/lib/accounts";
import { activity, score, studyPlan } from "@/lib/metrics";
import {
  catalog,
  parts,
  validItem,
  type Mode,
  type Recorded,
  type Bookmark,
} from "@/lib/study";
import PlanPreview from "./PlanPreview";
import { GuestImport } from "./PracticeProvider";

function duration(seconds: number) {
  return Math.floor(seconds / 60) + "m " + (seconds % 60) + "s";
}

function itemLink({ mode, item }: Bookmark) {
  const label = catalog[mode].items.find((i) => i.id === item)?.label;
  return (
    <Link
      className="underline underline-offset-4"
      href={`/study/${mode}?item=${encodeURIComponent(item)}`}
    >
      {catalog[mode].title} · {label}
    </Link>
  );
}

function sessionLink(group: Recorded[]) {
  const { mode, session_id } = group[0];
  const total = catalog[mode].items.length;
  const done = catalog[mode].items.filter((entry, i) =>
    parts(mode, i).every((part) =>
      group.some(
        (row) => row.item === entry.id && (!part || row.part === part),
      ),
    ),
  ).length;
  const finished = mode === "math" || done === total;
  return (
    <li
      className="flex flex-wrap justify-between gap-2 border-b border-slate-200 py-4"
      key={session_id + mode}
    >
      <span>
        {catalog[mode].title} ·{" "}
        {duration(group.reduce((sum, r) => sum + r.seconds, 0))}
      </span>
      {finished ? (
        "Complete"
      ) : (
        <Link
          className="underline"
          href={`/study/${mode}?resume=${session_id}`}
        >
          Resume · {done}/{total}
        </Link>
      )}
    </li>
  );
}

export default async function Progress({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { db, user } = await requireUser();
  const { data: profile } = await db
    .from("profiles")
    .select("timezone,goal_minutes,exam_date")
    .single();
  const rows: Recorded[] = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await db
      .from("study_attempts")
      .select("*")
      .order("recorded_at", { ascending: false })
      .order("session_id")
      .order("mode")
      .order("item")
      .order("part")
      .range(offset, offset + 499);
    if (error) return <p>Couldn’t load activity. Refresh to retry.</p>;
    rows.push(...data.filter(validItem));
    if (data.length < 500) break;
  }
  const zone = profile?.timezone || "UTC";
  const goal = profile?.goal_minutes;
  const metrics = activity(rows, zone);
  const { week, sessions, missed, recalled, streak } = metrics;
  const exam = profile?.exam_date ? metrics.examDays(profile.exam_date) : null;
  const plan = studyPlan(process.env.STUDY_PLAN_PILOT, user.id, rows);
  const summary = (
    <>
      {plan && (
        <PlanPreview
          mode={plan.mode}
          title={catalog[plan.mode].title}
          reason={plan.reason}
        />
      )}
      <div className="rounded-2xl bg-blue-50 p-5 space-y-2">
        <strong>
          {streak} day streak · {rows.length} responses
        </strong>
        <div>
          Today · {duration(week[6])}
          {goal && ` of ${goal}m`}
        </div>
        {goal && (
          <progress
            aria-label="Daily goal"
            className="w-full"
            value={week[6]}
            max={goal * 60}
          />
        )}
        {exam !== null && exam >= 0 && (
          <div>
            {exam === 0 ? "Exam today" : exam + " days until your exam"}
          </div>
        )}
        {compact && (
          <a className="underline" href="/progress">
            View progress and bookmarks →
          </a>
        )}
      </div>
    </>
  );
  if (compact)
    return (
      <>
        <GuestImport owner={user.id} />
        {summary}
      </>
    );
  const { data: marks, error } = await db.from("bookmarks").select("*");
  const modes = Object.keys(catalog) as Mode[];
  const most = modes
    .map((mode) => ({
      mode,
      count: sessions.filter((g) => g[0].mode === mode).length,
    }))
    .sort((a, b) => b.count - a.count)[0];
  const dateFormat = new Intl.DateTimeFormat("en", {
    timeZone: zone,
    dateStyle: "medium",
    timeStyle: "short",
  });
  return (
    <div className="space-y-8">
      {summary}
      {!rows.length && (
        <p>
          Answer your first question to start tracking activity.{" "}
          <Link href="/study" className="underline">
            Open library →
          </Link>
        </p>
      )}
      <section>
        <h2>Activity</h2>
        <p>
          Last 7 days · {duration(week.reduce((a, b) => a + b, 0))}
          {goal && ` of ${7 * goal}m`}
        </p>
        {rows.length > 0 && (
          <p>
            Last active {dateFormat.format(new Date(rows[0].recorded_at))} ·
            Most sessions in {catalog[most.mode].title}
          </p>
        )}
        <p className="text-sm text-slate-500 mt-2">
          Dates use {zone}. Study time counts active seconds before a recorded
          response. Each math problem is one session.
        </p>
      </section>
      <section>
        <h2>Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                {["Subject", "Auto-scored", "Self-rated", "Ungraded"].map(
                  (t) => (
                    <th key={t} className="py-3 pr-3">
                      {t}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {modes.map((mode) => {
                const subset = rows.filter((r) => r.mode === mode);
                return (
                  <tr key={mode} className="border-t border-slate-200">
                    <td className="py-3">{catalog[mode].title}</td>
                    <td>{score(subset, "auto")}</td>
                    <td>{score(subset, "self")}</td>
                    <td>
                      {subset.filter((r) => r.grading === "review").length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          Flashcards marked “Got it” on the latest rating · {recalled}/
          {catalog.pharmacology.items.length}
        </p>
      </section>
      <section>
        <h2>Review missed items</h2>
        {!missed.length && <p>No missed items yet.</p>}
        {missed.slice(0, 5).map(({ row, count }) => (
          <p className="py-2" key={row.mode + row.item}>
            {itemLink(row)} · {count} missed
          </p>
        ))}
      </section>
      <section>
        <h2>Bookmarks</h2>
        {error
          ? "Couldn’t load bookmarks."
          : marks.length === 0
            ? "Bookmark an item during practice to return to it here."
            : marks.filter(validItem).map((m) => (
                <p key={m.mode + m.item} className="py-2">
                  {itemLink(m)}
                </p>
              ))}
      </section>
      <section>
        <h2>Study sessions</h2>
        <ul>{sessions.map(sessionLink)}</ul>
      </section>
    </div>
  );
}
