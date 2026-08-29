"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { ButtonLink } from "@/components/ui/kit";
import { useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

const PRIMARY: { href: string; key: StringKey }[] = [
  { href: "/untuk-anak", key: "nav.forKids" },
  { href: "/untuk-umkm", key: "nav.forUmkm" },
  { href: "/panduan", key: "nav.guide" },
  { href: "/tentang", key: "nav.about" },
];

const SECONDARY: { href: string; key: StringKey }[] = [
  { href: "/pengumuman", key: "nav.news" },
  { href: "/bantuan", key: "nav.help" },
  { href: "/kontak", key: "nav.contact" },
];

export function SiteNav() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
        <nav
          className={cn(
            "mx-auto flex max-w-[1200px] items-center gap-3 rounded-[16px] border px-3 py-2.5 transition-all duration-300 sm:px-4",
            scrolled || pathname !== "/"
              ? "border-edge bg-paper/92 shadow-[0_10px_40px_-24px_rgba(255,233,92,0.9)] backdrop-blur-md"
              : "border-transparent bg-transparent",
          )}
        >
          <Logo compact className="mr-auto" />

          <ul className="mr-2 hidden items-center gap-1 lg:flex">
            {PRIMARY.map((s) => {
              const active = pathname === s.href;
              return (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-paper-2 text-ink"
                        : "text-ink-soft hover:bg-paper-2 hover:text-ink",
                    )}
                  >
                    {t(s.key)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 sm:flex">
            <LangToggle />
            <ThemeToggle />
          </div>

          <Link href="/masuk" className="btn btn-outline hidden px-4 py-2 text-sm sm:inline-flex">
            {t("nav.signIn")}
          </Link>

          <ButtonLink href="/daftar" size="sm" className="hidden px-4 md:inline-flex">
            {t("nav.signUp")}
            <ArrowRight size={15} />
          </ButtonLink>

          <button
            onClick={() => setOpen(true)}
            aria-label={t("nav.menu")}
            className="grid h-9 w-9 place-items-center rounded-md border border-edge text-ink lg:hidden"
          >
            <Menu size={18} />
          </button>
        </nav>
      </header>

      {/* Mobile sheet — full-height cream panel, not a dropdown, so tap
          targets stay thumb-sized on a small phone. */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            className="absolute inset-0 bg-forest/40 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-label={t("common.close")}
          />
          <div className="anim-sheet absolute inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto rounded-t-[20px] border-t border-edge bg-paper p-5 pb-8">
            <div className="mb-6 flex items-center justify-between">
              <Logo compact />
              <button
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-md border border-edge"
                aria-label={t("common.close")}
              >
                <X size={18} />
              </button>
            </div>

            <ul>
              {PRIMARY.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-dashed border-edge px-1 py-3.5 text-lg font-medium"
                  >
                    {t(s.key)}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="mt-4 flex flex-wrap gap-2">
              {SECONDARY.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className="label-mono inline-flex rounded-full border border-edge px-3 py-2 text-ink-soft"
                  >
                    {t(s.key)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-2">
              <LangToggle className="flex-1 justify-center" />
              <ThemeToggle />
            </div>

            <div className="mt-4 grid gap-2">
              <ButtonLink href="/daftar" size="lg" full onClick={() => setOpen(false)}>
                {t("nav.signUp")}
                <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink
                href="/masuk"
                variant="outline"
                size="lg"
                full
                onClick={() => setOpen(false)}
              >
                {t("nav.signIn")}
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
