import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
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
    // Default title — 51 chars, within CLAUDE.md §4 60-char cap. Code Reviewer
    // Cleanup 1 (Step 4): shortened from the original 73-char string.
    default: "SoftwareStrategists | Inland Empire Marketing Agency",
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
        {/* Site chrome — every page inherits Header + Footer through this
            layout (CLAUDE.md §4: semantic HTML landmarks). The flex column +
            min-height ensures the Footer rests at the bottom on short pages
            (e.g., the Phase 1 placeholder home). */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100dvh",
          }}
        >
          <Header />
          {children}
          <Footer />
        </div>

        {/* Organization JSON-LD — emitted site-wide per CLAUDE.md §4. Mounted
            ONCE here so every page inherits. Page-level JSON-LD (LocalBusiness
            on /contact, Service on /standard-plan etc.) is layered on top by
            the page files themselves. */}
        <OrganizationJsonLd />

        {/* GA4 — single global injection. Do NOT duplicate in child layouts
            or pages (CLAUDE.md §4). Measurement ID is locked in CLAUDE.md §0. */}
        <GoogleAnalytics gaId="G-5V1G92HRCM" />
      </body>
    </html>
  );
}
