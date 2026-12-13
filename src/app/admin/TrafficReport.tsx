type Page = {
  page: string;
  hits: number;
  browsers: number;
  entries: number;
  exits: number;
  seconds: number;
  depth: number;
};
type TrafficData = {
  browsers: number;
  returning: number;
  views: number;
  visits: number;
  single: number;
  study: number;
  pages: Page[] | null;
  sources: Record<string, number> | null;
  screens: Record<string, number> | null;
  days: { visit_date: string; hits: number; browsers: number }[] | null;
  paths: { journey: string[]; total: number }[] | null;
};

export default function TrafficReport({ data }: { data: TrafficData | null }) {
  if (!data) return <p>Traffic report unavailable.</p>;
  const cards = [
    ["Unique browsers", data.browsers],
    ["Returning browsers", data.returning],
    ["Visits", data.visits],
    ["Page views", data.views],
    ["Single-page visits", data.single],
    ["Reached a study mode", data.study],
  ];
  return (
    <section className="space-y-6">
      <h2 className="text-3xl tracking-tight">
        Website traffic · Last 30 days
      </h2>
      <p className="text-slate-600">
        Includes visitors who opted in, with or without an account. Each browser
        can represent multiple people. Visits expire after 30 minutes without a
        page update.
      </p>
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cards.map(([title, count]) => (
          <div key={title} className="rounded-xl p-5 bg-[#e0f3ed]">
            <dt>{title}</dt>
            <dd className="text-3xl">{count}</dd>
          </div>
        ))}
      </dl>
      {data.views > 0 && (
        <>
          <div className="overflow-auto">
            <table className="w-full text-left whitespace-nowrap [&_td]:py-3 [&_th]:pr-6">
              <caption className="text-left text-2xl mb-4">
                Pages visited
              </caption>
              <thead>
                <tr>
                  {[
                    "Path",
                    "Views",
                    "Browsers",
                    "Entries",
                    "Exits",
                    "Avg. visible",
                    "Avg. max scroll",
                  ].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.pages?.map((p) => (
                  <tr key={p.page} className="border-t border-slate-200">
                    <td>{p.page}</td>
                    <td>{p.hits}</td>
                    <td>{p.browsers}</td>
                    <td>{p.entries}</td>
                    <td>{p.exits}</td>
                    <td>{p.seconds}s</td>
                    <td>{p.depth}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "Visits by source", counts: data.sources },
              { title: "Views by screen size", counts: data.screens },
            ].map(({ title, counts }) => (
              <section key={title}>
                <h3 className="text-xl mb-2">{title}</h3>
                {Object.entries(counts ?? {}).map(([name, count]) => (
                  <p key={name} className="capitalize">
                    {name} · {count}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <h3 className="text-xl">Top paths · First six pages</h3>
          <ol>
            {data.paths?.map(({ journey, total }) => (
              <li className="py-2 break-words" key={journey.join(",")}>
                {total} × {journey.join(" → ")}
              </li>
            ))}
          </ol>
          <details>
            <summary className="cursor-pointer text-xl">
              Daily traffic · UTC
            </summary>
            {data.days?.map((d) => (
              <p key={d.visit_date}>
                {d.visit_date} · {d.hits} views · {d.browsers} browsers
              </p>
            ))}
          </details>
        </>
      )}
    </section>
  );
}
