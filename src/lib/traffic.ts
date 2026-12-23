export const pages = [
  "/",
  "/ptcb-practice-test",
  "/study",
  "/study/math",
  "/study/math/days-supply",
  "/study/math/mg-to-mcg",
  "/study/math/iv-flow-rate",
  "/study/sig",
  "/study/federal-law",
  "/study/case-vignette",
  "/study/pharmacology",
  "/sign-in",
  "/sign-up",
  "/dashboard",
  "/profile",
  "/settings",
  "/progress",
];
export const channels = ["direct", "internal", "search", "social", "external", "unknown"];
export const screens = ["small", "medium", "large"];

export function source(referrer: string, origin: string) {
  if (!referrer) return "direct";
  try {
    const url = new URL(referrer);
    if (url.origin === origin) return "internal";
    if (/(^|\.)(google|bing|duckduckgo|yahoo)\./.test(url.hostname))
      return "search";
    if (
      /(^|\.)(reddit|instagram|facebook|linkedin|tiktok|x|twitter)\.com$/.test(
        url.hostname,
      )
    )
      return "social";
  } catch {
    return "direct";
  }
  return "external";
}

export const stages = ["start", "answer", "complete"] as const;
type Stage = (typeof stages)[number];
export const modes = [
  "mixed",
  "math",
  "pharmacology",
  "case-vignette",
  "federal-law",
  "sig",
];
export const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;

export function validEvent(body: Record<string, unknown>) {
  return (
    body.action === "practice" &&
    Object.keys(body).length === 4 &&
    typeof body.id === "string" &&
    uuid.test(body.id) &&
    typeof body.mode === "string" &&
    modes.includes(body.mode) &&
    stages.some((stage) => stage === body.stage)
  );
}

export function createRun(emit: (stage: Stage) => void) {
  let index = 0;
  return (stage: Stage) => {
    if (stages[index] !== stage) return;
    index++;
    emit(stage);
  };
}

export const visitSeconds = 30 * 60;

// Only consult navigation timing once consent has been granted.
export function landingSource(page: string, navigation: string | undefined, referrer: string, origin: string) {
  if (!navigation) return "unknown";
  try {
    const url = new URL(navigation);
    if (url.origin !== origin || url.pathname !== page) return "unknown";
  } catch {
    return "unknown";
  }
  return source(referrer, origin);
}

export function newView(channel: string) {
  return { id: crypto.randomUUID(), channel, visible: 0, depth: 0, lastSave: Date.now() };
}

export function resumeView(view: ReturnType<typeof newView>, now: number) {
  return now - view.lastSave >= visitSeconds * 1000 ? newView("unknown") : view;
}
