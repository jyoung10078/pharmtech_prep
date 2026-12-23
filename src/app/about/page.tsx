import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About the project",
  "Learn who Study Buddy serves and how to check sources for PTCE practice exercises.",
);

export default function About() {
  return (
    <main className="mx-auto max-w-2xl p-6 space-y-4">
      <h1 className="text-3xl font-bold">About Study Buddy</h1>
      <p>Study Buddy is an independent study project for pharmacy technician students preparing for the PTCE. PTCB does not sponsor or endorse these exercises.</p>
      <p>Use these examples for study only. For patient care, ask a licensed pharmacist and follow current local requirements.</p>
      <p>We are confirming the authors and reviewers of the original exercises. Open Sources and corrections on a practice item to see what we have verified.</p>
      <Link className="underline" href="/editorial-policy">Read our editorial policy</Link>
    </main>
  );
}
