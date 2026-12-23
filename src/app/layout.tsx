import { brand, siteOrigin, socialDefaults } from "@/lib/site";
import Traffic from "@/components/Traffic";
import { configured } from "@/lib/account-config";
import { Suspense } from "react";
import AccountLink from "@/components/AccountLink";
import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  ...socialDefaults,
  title: { default: brand, template: `%s | ${brand}` },
  description: "PTCB exam preparation for Pharmacy Technicians",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavBar>
          <Suspense fallback={null}>
            <AccountLink />
          </Suspense>
        </NavBar>
        {children}
        <footer className="mt-auto flex justify-center gap-5 flex-wrap py-6 text-sm underline">
          <Link href="/about">About</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/contact">Contact</Link>
        </footer>
        {configured && (
          <Suspense fallback={null}>
            <Traffic pilot={process.env.STUDY_PLAN_PILOT === "enabled"} />
          </Suspense>
        )}
      </body>
    </html>
  );
}
