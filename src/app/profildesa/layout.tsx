import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Caveat, Inter } from "next/font/google";
import "./profildesa.css";

/*
 * Profil Desa Sardonoharjo — the village profile booklet as a web page.
 * Standalone like /kampungInggris: no site navigation, reached only by its
 * address, and always drawn in the booklet's own colours whatever the site
 * theme is set to.
 */

// Soria (Bydani, CC BY-ND 4.0) — served exactly as downloaded, never edited
// or subset. Licence and attribution notes: fonts/SORIA-LICENSE.txt.
const soria = localFont({
  src: "./fonts/soria-font.ttf",
  variable: "--font-pd-display",
  display: "swap",
});

// The handwriting on the polaroid captions and the map labels.
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-pd-hand",
  display: "swap",
});

// The root layout loads Inter upright only. The booklet's English paragraphs
// are set in real Inter Italic, so only the italic faces are loaded here, as
// their own family, rather than changing the site-wide font setup.
const interItalic = Inter({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-pd-italic",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Profil Desa Sardonoharjo" },
  description:
    "Discovering The Hidden Gems of Sardonoharjo. Written by Tim Profil Desa KKN 73 Tematik Kampung Inggris.",
};

export const viewport: Viewport = {
  themeColor: "#f5eedc",
  colorScheme: "light",
};

/**
 * Picks the view before the first paint, so the page never flashes the wrong
 * layout: phones always read the reflowed column; wider screens show the
 * booklet unless the reader chose the reading column last time. The reading
 * bar keeps it up to date afterwards (reader.tsx).
 */
const VIEW_BOOT = `(function(r){var v="book";try{if(matchMedia("(max-width: 767.98px)").matches||localStorage.getItem("pd-view")==="read")v="read"}catch(e){}r.setAttribute("data-view",v)})(document.currentScript.parentElement)`;

export default function ProfilDesaLayout({ children }: { children: ReactNode }) {
  return (
    <div
      lang="id"
      data-view="book"
      // the boot script below may change data-view before React hydrates
      suppressHydrationWarning
      className={`pd-root ${soria.variable} ${caveat.variable} ${interItalic.variable}`}
    >
      <script dangerouslySetInnerHTML={{ __html: VIEW_BOOT }} />
      {/* The site's dark theme paints <body>; keep this page's edges and
          overscroll paper-coloured too. Only present while this route is open. */}
      <style>{`html,body{background:#f5eedc!important;color-scheme:light}`}</style>
      {children}
    </div>
  );
}
