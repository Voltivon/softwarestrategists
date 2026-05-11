import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

// Poppins — self-hosted via next/font/google. Zero layout shift, CSS variable
// `--font-poppins` is consumed by `--font-sans` in globals.css.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// `NEXT_PUBLIC_SITE_URL` flips between Vercel preview and production with one
// env var. Fallback matches the locked canonical in CLAUDE.md §0.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.softwarestrategists.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "SoftwareStrategists | Marketing & AI Automation Agency in Redlands, CA",
    template: "%s | SoftwareStrategists",
  },
  description:
    "Marketing and AI automation agency serving Redlands and the Inland Empire — local SEO, full-service marketing, and AI workflow automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        {children}
        {/* GA4 — single global injection. Do NOT duplicate in child layouts
            or pages (CLAUDE.md §4). Measurement ID is locked in CLAUDE.md §0. */}
        <GoogleAnalytics gaId="G-5V1G92HRCM" />
      </body>
    </html>
  );
}
