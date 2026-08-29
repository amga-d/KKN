import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Roboto_Mono } from "next/font/google";
import { Providers } from "@/lib/providers";
import { themeBootScript } from "@/lib/theme-script";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const mono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ngomong! — Kampung Inggris Sardonoharjo",
    template: "%s · Ngomong!",
  },
  description:
    "Platform belajar bahasa Inggris untuk anak-anak dan pelaku UMKM Kalurahan Sardonoharjo. Materi singkat, banyak permainan, bisa dibuka dari HP.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfaf5" },
    { media: "(prefers-color-scheme: dark)", color: "#13180d" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${mono.variable}`}
    >
      <body className="antialiased">
        {/* First child of <body>, not <head>: Next reorders head elements
            around metadata, and a script moved out from under React is what
            makes later reconciliation fail. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
