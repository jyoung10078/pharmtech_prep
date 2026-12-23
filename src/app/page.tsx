import { WebsiteSchema } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { published, testPath } from "@/data/mixed-test";
import { pharmacologyData } from "@/data/pharmacology";
import styles from "./landing.module.css";

import { InteractiveHero, ModeExplorer } from "./LandingGraphics";

export const metadata = pageMetadata(
  "/",
  "Free PTCB Exam Prep and Practice Questions",
  "Prepare for the PTCE with free pharmacy technician practice. Try flashcards, calculations, prescription decoding, law questions and safety cases.",
);

function Landscape() {
  return (
    <svg className={styles.landscape} viewBox="0 0 1440 360" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {["#5741b6", "#134fba"].map((color, layer) => (
        <g key={color} stroke={color} strokeWidth="1.1" opacity=".82"
          transform={layer ? "translate(1440 40) scale(-1 1)" : undefined}>
          <g className={styles.ribbon}>
          {Array.from({length: 88}, (_, i) => {
            const t = i / 87;
            return (
              <path key={i} d={`M -20 ${24+340*t} C 320 ${-78+540*t}, 365 ${460-310*t}, 790 ${295+160*t} S 1180 ${60+635*t}, 1460 ${180+300*t}`} />
            );
          })}
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function LandingPage() {
  const sample = pharmacologyData[0];
  return (
    <main className="landing">
      <WebsiteSchema />
      <InteractiveHero>
        <Landscape />
        <div className={styles.intro}>
          <p>Pharmacy technician study tools</p>
          <h1>Free PTCB exam prep<br />and practice questions</h1>
          <p>Prepare for the Pharmacy Technician Certification Exam (PTCE) with flashcards, calculations and practice cases. No account required.</p>
          <div className={styles.actions}>
            <Link href="/study" className={styles.primary}>Start studying <span aria-hidden>→</span></Link>
            {sample && <a href="#preview">Try a flashcard ↓</a>}
          </div>
        </div>
      </InteractiveHero>

      {sample && (
        <section id="preview" className={styles.preview}>
          <div>
            <h2>Can you name<br />the generic?</h2>
            <p>Start with a brand name. Say the generic name out loud, then check your answer. In the full deck, you can also practice drug classes and indications.</p>
            <Link href="/study/pharmacology">Open the deck →</Link>
          </div>
          <div className={styles.stage}>
            <div className={styles.card}>
              <small>Brand name</small>
              <h3>{sample.brandName}</h3>
              <details>
                <summary><span>Reveal answer</span><span>Hide answer</span></summary>
                <p>Generic name<br /><strong>{sample.genericName}</strong></p>
              </details>
            </div>
          </div>
        </section>
      )}

      <section className={styles.close}>
        <h2>What do you want to practice?</h2>
        <p>New here? Start with pharmacology flashcards to learn drug names or try the SIG decoder to practice reading prescriptions.</p>
        <ModeExplorer />
      </section>
      {published && <p className="shell py-6"><Link className="underline" href={testPath}>Take a free 10-question PTCB practice test</Link></p>}
    </main>
  );
}
