"use client";

import Link from "next/link";
import { useState, type PointerEvent, type ReactNode } from "react";
import styles from "./landing.module.css";

function followPointer(event: PointerEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = event.currentTarget;
  const bounds = hero.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  hero.style.setProperty("--drift", String(x * 2 - 1));
  hero.style.setProperty("--lift", String(y));
  hero.style.setProperty("--light", `${x * 100}% ${y * 100}%`);
}

function settle(event: PointerEvent<HTMLElement>) {
  for (const name of ["--drift", "--lift", "--light"]) {
    event.currentTarget.style.removeProperty(name);
  }
}

export function InteractiveHero({ children }: { children: ReactNode }) {
  return (
    <section className={styles.hero}
      onPointerMove={followPointer} onPointerDown={followPointer}
      onPointerLeave={settle} onPointerCancel={settle}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse") settle(event);
      }}>
      {children}
    </section>
  );
}

const modes = [
  { slug: "pharmacology", title: "Pharmacology flashcards", color: "#204eaf", tint: "#dceaff",
    description: "Recall brand names, generics, drug classes and indications." },
  { slug: "math", title: "Pharmacy math", color: "#a64114", tint: "#fce3cf",
    description: "Solve a dose calculation and follow each conversion step." },
  { slug: "sig", title: "SIG code decoder", color: "#046450", tint: "#d7eee4",
    description: "Translate prescription shorthand and spot errors on a label." },
  { slug: "federal-law", title: "Federal law", color: "#5244a0", tint: "#e6e1f9",
    description: "Compare schedules, DEA forms and refill limits side by side." },
  { slug: "case-vignette", title: "Case vignettes", color: "#795715", tint: "#f5edc6",
    description: "Decide how to handle a pharmacy scenario and review each choice." },
];

// Each design uses the same 36 rings so the browser can interpolate between them.
function ringTransform(slug: string, i: number) {
  const t = i / 35 - 0.5;
  switch (slug) {
    case "pharmacology": return `translate(${84*t}px, ${-48*t}px) rotate(35deg) scale(0.65, 1.55)`;
    case "math": return `translate(0px, 0px) rotate(${5*i}deg) scale(1.15, 0.84)`;
    case "sig": return `translate(${144*t}px, ${Math.round(28*Math.sin(i/5))}px) rotate(-28deg) scale(0.45, 1.4)`;
    case "federal-law": return `translate(0px, ${90*t}px) rotate(${60*t}deg) scale(1.12, 0.68)`;
    default: return `translate(${38*Math.cos(i*Math.PI/18)}px, ${38*Math.sin(i*Math.PI/18)}px) rotate(${10*i}deg) scale(0.64, 0.6)`;
  }
}

export function ModeExplorer() {
  const [active, setActive] = useState(0);
  const mode = modes[active];
  return (
    <>
      <nav className={styles.direct} aria-label="Go directly to practice">
        {modes.map(({ slug, title }) => (
          <Link key={slug} href={`/study/${slug}`}>{title} <span aria-hidden>↗</span></Link>
        ))}
      </nav>
      <h3 className={styles.previewTitle}>Preview a study mode</h3>
      <div className={styles.choices} role="group" aria-label="Preview a study mode">
        {modes.map(({slug, title}, i) => (
          <button key={slug} aria-pressed={active === i} onClick={() => setActive(i)}>
            {title}
          </button>
        ))}
      </div>
      <div className={styles.explorer} style={{ backgroundColor: mode.tint }}>
        <svg viewBox="-125 -100 250 200" stroke={mode.color} fill="none" aria-hidden>
          {Array.from({length: 36}, (_, i) => (
            <ellipse key={i} rx="72" ry="34" vectorEffect="non-scaling-stroke"
              style={{transform: ringTransform(mode.slug, i), transitionDelay: `${i*5}ms`}} />
          ))}
        </svg>
        <div aria-live="polite">
          <h4>{mode.title}</h4>
          <p>{mode.description}</p>
          <Link href={`/study/${mode.slug}`} className={styles.primary}>Start practice →</Link>
        </div>
      </div>
    </>
  );
}
