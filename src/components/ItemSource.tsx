import Link from "next/link";
import { sources } from "@/data/sources";
import { isReviewed } from "@/lib/editorial";

export default function ItemSource({ id }: { id: string }) {
  const source = sources[id];
  return (
    <details className="basis-full min-w-0 wrap-anywhere">
      <summary className="cursor-pointer">Sources and corrections · {id}</summary>
      {source ? (
        <p>
          <a className="underline" href={source.url} referrerPolicy="no-referrer">{source.title}</a>
          {" "}({source.scope}). {source.author ? `Written by ${source.author}.` : "Author unconfirmed."}
          {" "}{isReviewed(source) ? `Reviewed by ${source.reviewer} on ${source.reviewedOn}.` : "Review pending."}
        </p>
      ) : <p>Source and review pending.</p>}
      <Link className="underline" href="/contact">Report an issue with {id}</Link>
    </details>
  );
}
