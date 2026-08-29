"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { VillageLine } from "@/components/doodles/Sketches";
import { useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";

const COLUMNS: { heading: StringKey; links: { href: string; key: StringKey }[] }[] = [
  {
    heading: "footer.learn",
    links: [
      { href: "/untuk-anak", key: "nav.forKids" },
      { href: "/untuk-umkm", key: "nav.forUmkm" },
      { href: "/belajar", key: "app.learn" },
      { href: "/game", key: "app.games" },
      { href: "/kamus", key: "nav.dictionary" },
      { href: "/lencana", key: "app.badges" },
    ],
  },
  {
    heading: "footer.about",
    links: [
      { href: "/tentang", key: "nav.about" },
      { href: "/panduan", key: "nav.guide" },
      { href: "/pengumuman", key: "nav.news" },
      { href: "/bantuan", key: "nav.help" },
      { href: "/privasi", key: "legal.privacyTitle" },
      { href: "/syarat", key: "legal.termsTitle" },
    ],
  },
];

export function SiteFooter() {
  const t = useT();

  return (
    <footer className="relative overflow-hidden border-t border-edge bg-paper-2 pt-16">
      <VillageLine className="pointer-events-none absolute -top-2 right-0 left-0 mx-auto w-full max-w-[900px] text-ink opacity-[0.13]" />

      <div className="relative mx-auto grid max-w-[1200px] gap-10 px-5 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
            {t("footer.tagline")}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>
                Jl. Bonjotan, RT.3/RW.14, Candi Winangun, Sardonoharjo,
                <br />
                Kec. Ngaglik, Kab. Sleman, D.I. Yogyakarta 55581
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0" /> kkn73@sardonoharjo.id
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0" /> 0812-0000-0073
            </li>
          </ul>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading}>
            <p className="label-mono mb-4 text-ink-faint">{t(col.heading)}</p>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink-soft transition-colors hover:text-ink">
                    {t(l.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mx-auto flex flex-col gap-3 border-t border-dashed border-edge px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:max-w-[1200px]">
        <p className="label-mono text-ink-faint">
          © {new Date().getFullYear()} Ngomong! — {t("footer.rights")}
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/kontak"
            className="label-mono text-ink-faint transition-colors hover:text-ink"
          >
            {t("footer.contact")}
          </Link>
          <Link
            href="/admin"
            className="label-mono inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
          >
            <ShieldCheck size={13} /> {t("admin.title")}
          </Link>
          <span className="label-mono text-ink-faint">kkn uii 73</span>
        </div>
      </div>
    </footer>
  );
}
