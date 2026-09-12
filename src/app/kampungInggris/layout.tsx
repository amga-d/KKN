import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page itself is a client component, so its title and description live
// here. This is the page people will reach by a shared link, so the tab and
// the link preview should name the programme, not the platform.
export const metadata: Metadata = {
  title: "Kampung Inggris Sardonoharjo",
  description:
    "Profil program Kampung Inggris Sardonoharjo: visi, delapan misi, program untuk anak dan pelaku UMKM, dan lima titik kegiatan di kalurahan.",
};

export default function KampungInggrisLayout({ children }: { children: ReactNode }) {
  return children;
}
