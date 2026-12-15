export const url = process.env.SUPABASE_URL;
export const key = process.env.SUPABASE_PUBLISHABLE_KEY;
// Use the platform-provided preview origin, never a request's Host header.
export const site = process.env.SITE_URL ||
  (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : undefined);
export const google = process.env.GOOGLE_SIGN_IN === "true";
export const configured = Boolean(url && key && site);
export const cookieOptions = {
  httpOnly: true,
  secure: site?.startsWith("https:"),
  sameSite: "lax" as const,
};
