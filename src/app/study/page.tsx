import { StudyBreadcrumbs } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { published, testPath } from "@/data/mixed-test";
import MechanicCard from "@/components/MechanicCard";

export const metadata = pageMetadata(
  "/study",
  "PTCE Study Tools and Quizzes",
  "Choose a study mode and practice pharmacy math, drug names, SIG codes, federal law or patient safety at your own pace.",
);

const modes = [
  ["math", "Pharmacy math", "Work through dose calculations step by step."],
  ["sig", "Sig decoder", "Translate prescriptions and spot errors."],
  ["federal-law", "Federal law", "Compare schedules, DEA forms and refill limits."],
  ["case-vignette", "Case vignettes", "Practice safety decisions in real-world scenarios."],
];

export default function DashboardPage() {
  return (
    <main className="shell library">
      <StudyBreadcrumbs />
      <Link href="/study/pharmacology" className="feature">
        <svg viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden>
          {Array.from({length: 145}, (_, i) => {
            const t = i / 144;
            return <path key={i} d={`M0 ${420+110*t} C250 ${410-520*t} 315 ${-335+1200*t} 542 ${220+95*t} S805 ${245-720*t} 900 ${-120+380*t}`} />;
          })}
        </svg>
        <div>
          <span className="eyebrow">Flashcards</span>
          <h1>Pharmacology</h1>
          <p>Test your recall of brand names, generics, drug classes and indications.</p>
          <span className="start">Start studying <span aria-hidden>→</span></span>
        </div>
      </Link>
      <h2>More ways to study</h2>
      <section className="modes" aria-label="Practice modes">
        {modes.map(([slug, title, description]) => (
          <MechanicCard key={slug} slug={slug} title={title} description={description} />
        ))}
      </section>
      {published && <p className="shell py-6"><Link className="underline" href={testPath}>Take a free 10-question PTCB practice test</Link></p>}
    </main>
  );
}
