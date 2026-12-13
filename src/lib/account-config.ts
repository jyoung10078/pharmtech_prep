export const url = process.env.SUPABASE_URL;
export const key = process.env.SUPABASE_PUBLISHABLE_KEY;
export const site = process.env.SITE_URL;
export const google = process.env.GOOGLE_SIGN_IN === "true";
export const configured = Boolean(url && key && site);
export const cookieOptions = {
  httpOnly: true,
  secure: site?.startsWith("https:"),
  sameSite: "lax" as const,
};
