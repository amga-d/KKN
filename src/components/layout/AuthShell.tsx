"use client";

import Link from "next/link";
import { ArrowLeft, Quote } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { StudyingFigure, Squiggle } from "@/components/doodles/Sketches";
import { Pictogram } from "@/components/doodles/Pictogram";
import { useT } from "@/lib/providers";

/**
 * Split auth layout. The right panel is a FIXED surface — it stays mint in
 * dark mode by design, the way a pinned-up poster does not repaint itself
 * when the room lights change. It is hidden entirely below `lg`, so the
 * phone experience is a single uncluttered column.
 */
export function AuthShell({ children }: { children: React.ReactNode }) {
  const t = useT();

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* ---- form column ---- */}
      <div className="flex flex-1 flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo compact />
          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 items-center py-10">
          <div className="mx-auto w-full max-w-[400px]">{children}</div>
        </div>

        <Link
          href="/"
          className="label-mono inline-flex items-center gap-1.5 self-start text-ink-faint transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} /> {t("nav.home")}
        </Link>
      </div>

      {/* ---- decorative column ---- */}
      <aside className="relative hidden w-[46%] max-w-[620px] overflow-hidden bg-mint text-forest lg:block">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0 33px, rgba(26,51,0,0.13) 33px 34px)",
          }}
          aria-hidden="true"
        />
        <div className="relative flex h-full flex-col justify-between p-12">
          <div>
            <span className="label-mono rounded-full bg-cream px-3 py-1">kkn uii 73</span>
            <p className="d-md mt-8 max-w-sm">
              Satu kampung, <span className="marker">satu bahasa</span> baru.
            </p>
            <Squiggle className="mt-6 w-32 opacity-40" />
          </div>

          <StudyingFigure className="mx-auto w-[300px] opacity-70" />

          <div>
            <div className="mb-8 flex gap-3">
              {(["cat", "sun", "cup", "money", "book"] as const).map((p) => (
                <span
                  key={p}
                  className="grid h-12 w-12 place-items-center rounded-xl border border-forest bg-cream"
                >
                  <Pictogram name={p} className="h-6 w-6" />
                </span>
              ))}
            </div>
            <blockquote className="max-w-sm border-l-2 border-forest/40 pl-4 text-[15px] leading-relaxed">
              <Quote size={16} className="mb-2 opacity-50" />
              {t("landing.quoteText")}
              <footer className="label-mono mt-3 not-italic opacity-60">
                {t("landing.quoteName")} · {t("landing.quoteRole")}
              </footer>
            </blockquote>
          </div>
        </div>
      </aside>
    </div>
  );
}

/** The Google button is a UI stub — no auth provider is wired up yet. */
export function GoogleButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="btn btn-outline w-full gap-3 py-3.5 text-[15px]"
      type="button"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.4 14.4a7.2 7.2 0 0 1 0-4.6V6.7H1.4a12 12 0 0 0 0 10.8l4-3.1Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.7l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z"
        />
      </svg>
      {label}
    </button>
  );
}
