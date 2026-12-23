import TrafficReport from "./TrafficReport";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/accounts";
import { catalog, validItem, type Bookmark, type Mode } from "@/lib/study";

async function Report() {
  const { db } = await requireUser();
  const { data, error } = await db.rpc("usage_report");
  if (error || !data) notFound();
  const { data: traffic } = await db.rpc("traffic_report");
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
