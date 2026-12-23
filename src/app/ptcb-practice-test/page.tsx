import { notFound } from "next/navigation";
import { bank, published, testPath } from "@/data/mixed-test";
import { pageMetadata } from "@/lib/site";
import Test from "./Test";

export const metadata = pageMetadata(
  testPath,
  "Free PTCB Practice Test",
  "Try ten mixed questions across five topics and review each answer with an explanation.",
);

export default function PracticeTest() {
  if (!published) notFound();
  return (
    <main className="mx-auto max-w-3xl space-y-5 px-5 py-10">
      <h1>Free PTCB practice test</h1>
      <p>
        Try ten untimed questions, two per study topic. See your score and
        explanations at the end. No account required. Leaving the page clears
        this run.
      </p>
      <p>
        Independent educational practice. This is not an official PTCB exam or a
        prediction of your exam result.
      </p>
      <aside className="rounded-xl bg-blue-50 p-4">
        <strong>Sample</strong> · Three boxes hold eight items each. How many
        items are there? Multiply 3 by 8 to get 24 items.
      </aside>
      <Test bank={bank} />
    </main>
  );
}
