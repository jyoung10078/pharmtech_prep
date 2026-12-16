"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pages, source } from "@/lib/traffic";

function choice() {
  if (
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return "blocked";
  return (
    document.cookie.match(/(?:^|; )traffic-choice=(yes|no)(?:;|$)/)?.[1] ??
    "ask"
  );
}

function subscribe(refresh: () => void) {
  window.addEventListener("traffic-change", refresh);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.removeEventListener("traffic-change", refresh);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function send(payload: object) {
  return fetch("/api/traffic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
    referrerPolicy: "origin",
  });
}

export default function Traffic() {
  const page = usePathname();
  const consent = useSyncExternalStore(subscribe, choice, () => null);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const paused = useRef(false);
  const previous = useRef<string | null>(null);

  async function decide(allow: boolean) {
    paused.current = true;
    setBusy(true);
    try {
      const res = await send({ action: allow ? "allow" : "decline" });
      if (!res.ok || (allow && choice() !== "yes")) throw Error();
      setDismissed(true);
      paused.current = false;
      setError(false);
      setOpen(false);
      window.dispatchEvent(new Event("traffic-change"));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (consent !== "yes" || !pages.includes(page)) return;
    const channel = previous.current
      ? "internal"
      : source(document.referrer, location.origin);
    const id = crypto.randomUUID();
    const screen =
      innerWidth < 640 ? "small" : innerWidth < 1024 ? "medium" : "large";
    let started: number | null = null;
    let visible = 0;
    let depth = 0;
    function measure() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      if (distance > 0)
        depth = Math.max(
          depth,
          Math.min(100, Math.round((scrollY * 100) / distance)),
        );
    }
    function save() {
      if (started === null || paused.current || choice() !== "yes") return;
      const seconds = Math.min(
        86400,
        Math.floor((visible + performance.now() - started) / 1000),
      );
      void send({
        action: "view",
        id,
        page,
        source: channel,
        screen,
        seconds,
        depth,
      }).catch(() => {});
    }
    function show() {
      if (started !== null || document.hidden) return;
      previous.current = page;
      started = performance.now();
      measure();
      save();
    }
    function hide() {
      if (started === null) return;
      save();
      visible += performance.now() - started;
      started = null;
    }
    function visibility() {
      if (document.hidden) hide();
      else show();
    }
    // Defer until mounted so discarded renders and prefetches never count.
    const initial = setTimeout(show, 0);
    const timer = setInterval(save, 30000);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", hide);
    window.addEventListener("pageshow", show);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", hide);
      window.removeEventListener("pageshow", show);
      window.removeEventListener("scroll", measure);
      hide();
    };
  }, [page, consent]);

  if (!consent) return null;
  return (
    <footer className="shell mt-auto py-6 text-sm text-slate-600">
      <button className="underline" onClick={() => setOpen(true)}>
        Analytics preferences
      </button>
      {(open || (!dismissed && consent === "ask")) && (
        <section
          aria-label="Analytics preferences"
          className="fixed z-50 max-h-[calc(100dvh-32px)] overflow-y-auto bottom-4 right-4 w-[min(390px,calc(100vw-32px))] bg-white rounded-2xl border border-slate-200 p-5 shadow-lg text-slate-800"
        >
          <h2 className="text-lg tracking-tight font-semibold mb-2">
            Optional site analytics
          </h2>
          <p>
            Help improve PharmTech Prep by sharing page visits, navigation paths,
            visible time, scroll depth, screen size category and traffic source.
            We use a random browser cookie for 90 days, separate from your study
            account.
          </p>
          <p className="my-2">
            We remove records older than 90 days daily. Change your choice here
            anytime.
          </p>
          {consent === "blocked" && (
            <p>Your browser privacy signal keeps analytics off.</p>
          )}
          {error && (
            <p role="alert">
              Analytics paused. Couldn’t save this choice. Please retry.
            </p>
          )}
          <div className="flex gap-2 flex-wrap mt-4">
            <button
              className="accountLink"
              disabled={busy}
              onClick={() => decide(false)}
            >
              {consent === "ask" ? "Decline" : "Turn off and erase history"}
            </button>
            {consent !== "blocked" && consent !== "yes" && (
              <button
                className="accountLink"
                disabled={busy}
                onClick={() => decide(true)}
              >
                Allow
              </button>
            )}
            <button
              className="px-2"
              onClick={() => {
                setOpen(false);
                setDismissed(true);
              }}
            >
              {consent === "ask" ? "Not now" : "Close"}
            </button>
          </div>
        </section>
      )}
    </footer>
  );
}
