import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { bootScript } from "@/features/theme";
import { yearsShippingWord } from "@/shared/config/portfolio-content";

import "lenis/dist/lenis.css";
import "@/shared/styles/index.css";

/**
 * Archivo carries display and body. Loaded with its width axis so condensed
 * display caps (font-stretch ~62–90%) and normal-width body share one file.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/** Bodoni Moda italic — the accent voice. Optical-size axis for display cuts. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://www.luria.life";
const TITLE = "Luka Khimshiashvili — Full-Stack Software Engineer";
const YEARS = yearsShippingWord();
const YEARS_TITLE_CASE = YEARS.charAt(0).toUpperCase() + YEARS.slice(1);
const DESCRIPTION =
  `Luka Khimshiashvili — Full-Stack Software Engineer. Next.js, React, React Native, Node and PostgreSQL, shipped through GitLab CI and Docker. ${YEARS_TITLE_CASE} years building production software, currently at Alien Lab.`;

/**
 * metadataBase + openGraph are load-bearing, not decoration: without any OG
 * tags LinkedIn's scraper rejects the URL outright ("Please enter a valid
 * link"), so the site cannot be added to a Featured card or shared with a
 * preview. og.png is a 1200x630 capture of the hero — regenerate it if the
 * hero changes.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Luka Khimshiashvili",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

/** Browser chrome follows the OS until the theme toggle overrides both tags. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efece4" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
  ],
};

/** Theme, data-js and the hero font gate — see features/theme/lib/boot-script. */
const BOOT = bootScript(
  [`900 1em ${archivo.style.fontFamily}`, `italic 1em ${bodoni.style.fontFamily}`],
  "Luka Khimshiashvili",
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${bodoni.variable} ${mono.variable}`}
      // The boot script sets data-theme / data-js / data-fonts on <html>
      // before React hydrates; suppress that expected attribute mismatch.
      // Only affects this element's own attributes.
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
