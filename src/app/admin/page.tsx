import TrafficReport from "./TrafficReport";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/accounts";
import { catalog, validItem, type Bookmark, type Mode } from "@/lib/study";

type SearchRow = {
  page: string;
  visits: number;
  starts: number;
  answers: number;
  completions: number;
  returns: number;
  eligible: number;
};

async function Report() {
  const { db } = await requireUser();
  const { data, error } = await db.rpc("usage_report");
  if (error || !data) notFound();
  const { data: traffic } = await db.rpc("traffic_report");
  const { data: funnel } = await db.rpc("search_practice_report");
  const { usage, activated, returning } = data;
  const stats = [
    ["Accounts", usage.registered],
    ["Active · 24 hours", usage.active_24h],
    ["Active · 7 days", usage.active_7d],
    ["Active · 30 days", usage.active_30d],
    ["Practiced at least once", activated],
    ["Returned after 7+ days", returning],
    [
      "Average session",
      usage.avg_session_seconds === null
        ? "—"
        : Math.round(usage.avg_session_seconds) + "s",
    ],
  ];
  return (
    <main className="shell py-10 space-y-8">
      <h1>Study Buddy usage</h1>
      <TrafficReport data={traffic} />
      <section className="space-y-3">
        <h2 className="text-2xl">Search arrivals · last 30 days</h2>
        <p>
          Each consenting search visit counts once per milestone. Returns show a
          new visit within seven days among visits at least seven days old.
        </p>
        {!funnel ? (
          <p>Search reporting unavailable.</p>
        ) : !funnel.length ? (
          <p>No search visits yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr>
                  {[
                    "Landing page",
                    "Visits",
                    "Starts",
                    "First responses",
                    "Completions",
                    "7-day returns",
                  ].map((label) => (
                    <th key={label} className="p-2">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {funnel.map((r: SearchRow) => (
                  <tr key={r.page}>
                    <th scope="row" className="p-2">
                      {r.page}
                    </th>
                    {[
                      r.visits,
                      r.starts,
                      r.answers,
                      r.completions,
                      r.returns + " / " + r.eligible,
                    ].map((value, i) => (
                      <td key={i} className="p-2">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <h2 className="text-3xl tracking-tight">Account activity</h2>
      <p>
        Activity counts accounts with recorded responses. Return visits span at
        least seven days from first to last response.
      </p>
      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div className="p-5 bg-blue-50 rounded-xl" key={label}>
            <dt>{label}</dt>
            <dd className="text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
      <section>
        <h2 className="text-2xl mb-3">Sessions by subject</h2>
        {(Object.keys(catalog) as Mode[]).map((mode) => (
          <p key={mode}>
            {catalog[mode].title} · {data.modes?.[mode] ?? 0}
          </p>
        ))}
      </section>
      <section>
        <h2 className="text-2xl mb-3">Most missed · automatically scored</h2>
        {data.missed
          ?.filter(validItem)
          .map(({ mode, item, misses }: Bookmark & { misses: number }) => (
            <p key={mode + item}>
              {catalog[mode].title} ·{" "}
              {catalog[mode].items.find((i) => i.id === item)?.label} · {misses}
            </p>
          )) ?? "No misses yet."}
      </section>
    </main>
  );
}

export const metadata = { robots: { index: false } };

export default function AdminPage() {
  return (
    <Suspense fallback={null}>
      <Report />
    </Suspense>
  );
}
