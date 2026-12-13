export const pages = [
  "/",
  "/study",
  "/study/math",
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
export const channels = ["direct", "internal", "search", "social", "external"];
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
