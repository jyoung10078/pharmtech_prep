import type { Metadata } from "next";

const configured = process.env.SITE_URL;
if (!configured && process.env.VERCEL_ENV === "production") {
  throw new Error("Set SITE_URL to the public HTTPS origin before deployment.");
}
const url = new URL(configured || "http://localhost:3000");
if (configured && (url.protocol !== "https:" || url.href !== url.origin + "/")) {
  throw new Error("SITE_URL must be an HTTPS origin without a path or credentials.");
}

export const siteOrigin = url.origin;
export const brand = "Study Buddy";
const images = [{
  url: siteOrigin + "/study-buddy.png",
  width: 1200,
  height: 630,
  alt: "Study Buddy | Free PTCB exam prep",
}];

export const socialDefaults: Metadata = {
  openGraph: { type: "website", siteName: brand, images },
  twitter: { card: "summary_large_image", images },
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const canonical = new URL(path, siteOrigin).href;
  const social = { title: title + " | " + brand, description };
  return {
    // Root layout title templates only apply to nested segments.
    title: path === "/" ? { absolute: social.title } : title,
    description,
    alternates: { canonical },
    openGraph: { ...socialDefaults.openGraph, ...social, url: canonical },
    twitter: { ...socialDefaults.twitter, ...social },
  };
}
