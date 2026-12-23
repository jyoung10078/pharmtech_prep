import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/editorial-policy",
  "Editorial policy",
  "See how Study Buddy selects sources, reviews practice material and handles corrections.",
);

export default function Policy() {
  return (
    <main className="mx-auto max-w-2xl p-6 space-y-4">
      <h1 className="text-3xl font-bold">Editorial policy</h1>
      <p>This proposed policy awaits owner confirmation. All original exercises are still pending qualified review.</p>
      <p>We prioritize FDA labeling, federal regulations, primary safety guidance and measurement standards. A federal example does not establish the rules in your state. Check your state board for local requirements.</p>
      <h2 className="text-xl font-semibold">Review standard</h2>
      <p>New exercises require a qualified reviewer with relevant expertise, such as a licensed pharmacist for clinical material. The reviewer checks the question, answer, calculations and explanations against the cited sources. We record the author, reviewer and date before publishing.</p>
      <p>A source may support only the specified part of an exercise. Our target is to recheck material annually and whenever guidance changes.</p>
      <h2 className="text-xl font-semibold">Corrections</h2>
      <p>The proposed process is to check reports against primary sources, withdraw potentially unsafe items during investigation and require fresh review for corrected material.</p>
      <Link href="/contact" className="underline">How to report an error</Link>
    </main>
  );
}
