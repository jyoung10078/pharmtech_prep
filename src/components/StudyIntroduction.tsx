import Link from "next/link";
import { introductions } from "@/data/introductions";
import { isReviewed } from "@/lib/editorial";
import type { Mode } from "@/lib/study";

export default function StudyIntroduction({ mode }: { mode: Mode }) {
  const { heading, lead, example, related, link, review } = introductions[mode];
  if (!isReviewed(review)) return null;

  return (
    <section aria-labelledby="example" className="mx-auto max-w-2xl space-y-3 px-4 py-5 text-slate-800">
      <a className="underline text-sm" href="#practice">Skip to practice</a>
      <h2 id="example" className="text-xl font-semibold">{heading}</h2>
      <p>{lead}</p>
      <p className="border-l-4 border-blue-500 pl-3">{example}</p>
      <p className="text-sm">
        <a className="underline" href={review.url}>{review.title}</a>
        {" "}({review.scope}). Reviewed by {review.reviewer} on {review.reviewedOn}.
      </p>
      <Link className="block text-blue-800 underline" href={`/study/${related}`}>{link}</Link>
    </section>
  );
}
