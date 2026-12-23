"use client";

export function choice() {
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

function send(payload: object) {
  return fetch("/api/traffic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
    referrerPolicy: "origin",
  });
}

let paused = false;
let pending = Promise.resolve();

export async function decideTraffic(allow: boolean) {
  paused = true;
  recommendation = null;
  await pending;
  const res = await send({ action: allow ? "allow" : "decline" });
  if (!res.ok || (allow && choice() !== "yes")) throw Error();
  paused = false;
}

// Serialize checkpoints and milestones so a new visit cookie is set before
// subsequent navigation. Check again at dispatch in case consent changed.
export function track(payload: object) {
  if (paused || choice() !== "yes") return;
  pending = pending
    .then(async () => {
      if (!paused && choice() === "yes") await send(payload);
    })
    .catch(() => {});
}

let recommendation: { mode: string; id: string; expires: number } | null = null;

export function followRecommendation(mode: string, id: string) {
  if (choice() === "yes")
    recommendation = { mode, id, expires: Date.now() + 60000 };
}

export function recommendedStart(mode: string) {
  const pending = recommendation;
  recommendation = null;
  if (pending && mode === pending.mode && pending.expires > Date.now())
    track({ action: "plan", id: pending.id, stage: "started" });
}
