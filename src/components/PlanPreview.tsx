"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { choice, followRecommendation, track } from "@/lib/traffic-client";
import { subscribe } from "./Traffic";

export default function PlanPreview({
  mode,
  title,
  reason,
}: {
  mode: string;
  title: string;
  reason: string;
}) {
  const consent = useSyncExternalStore(subscribe, choice, () => null);
  const preview = useRef<string | null>(null);
  const [interested, setInterested] = useState(false);
  useEffect(() => {
    if (consent !== "yes") {
      preview.current = null;
      return;
    }
    if (!preview.current) {
      preview.current = crypto.randomUUID();
      track({ action: "plan", id: preview.current, stage: "impression" });
    }
  }, [consent]);
  return (
    <section className="my-4 space-y-3 rounded-xl border border-blue-200 p-4">
      <h2>Your study plan preview</h2>
      <p>
        <strong>{title}</strong> · {reason}
      </p>
      <Link
        className="underline"
        href={"/study/" + mode}
        onClick={() => {
          if (preview.current) followRecommendation(mode, preview.current);
        }}
      >
        Practice {title}
      </Link>
      <p>
        Would you like a future premium study plan? Sharing interest is
        optional. No charges, enrollment or contact details. Practice stays
        free.
      </p>
      {consent !== "yes" ? (
        <p>
          Anonymous feedback is off. You can change your analytics preferences
          below.
        </p>
      ) : interested ? (
        <p role="status">Thanks for sharing your interest.</p>
      ) : (
        <button
          type="button"
          className="rounded-full border px-4 py-2"
          onClick={() => {
            if (preview.current && choice() === "yes") {
              track({ action: "plan", id: preview.current, stage: "interest" });
              setInterested(true);
            }
          }}
        >
          Share interest anonymously
        </button>
      )}
    </section>
  );
}
