import { Suspense } from "react";
import Progress from "@/components/Progress";

export const metadata = { robots: { index: false } };

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 [&_h2]:text-2xl [&_h2]:tracking-tight [&_h2]:font-medium [&_h2]:mb-3">
      <h1 className="mb-6">My progress</h1>
      <Suspense fallback={<p>Loading activity…</p>}>
        <Progress />
      </Suspense>
    </main>
  );
}
