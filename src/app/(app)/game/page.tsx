"use client";

import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { Pictogram } from "@/components/doodles/Pictogram";
import { Squiggle } from "@/components/doodles/Sketches";
import { GAME_META } from "@/lib/data/games";
import type { GameSlug } from "@/lib/data/curriculum";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn, tilt } from "@/lib/utils";

const SLUGS: GameSlug[] = ["word-scramble", "memory-match", "tebak-gambar"];

const ACCENT_CLASS = {
  yellow: "bg-yellow",
  blush: "bg-blush",
  teal: "bg-teal",
} as const;

export default function GameHubPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile } = useProfile();

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      <header>
        <h1 className="d-md">{t("game.hubTitle")}</h1>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-soft">
          {t("game.hubSub")}
        </p>
        <Squiggle className="mt-5 w-20 text-ink opacity-30" />
      </header>

      <div className="mt-10 space-y-5">
        {SLUGS.map((slug, i) => {
          const meta = GAME_META[slug];
          const best = profile.bestScores[slug] ?? 0;
          return (
            <Link
              key={slug}
              href={`/main/${slug}`}
              className="sticky-note card-lift flex items-center gap-5 p-5 sm:p-6"
              style={{ transform: `rotate(${tilt(i, 0.7)}deg)` }}
            >
              <span
                className={cn(
                  "grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-forest bg-cream text-forest sm:h-24 sm:w-24",
                )}
              >
                <Pictogram name={meta.picto} className="h-11 w-11 sm:h-14 sm:w-14" />
              </span>

              <div className="min-w-0 flex-1">
                <span className="label-mono opacity-60">game 0{i + 1}</span>
                <h2 className="d-sm mt-1">{meta.title[lang]}</h2>
                <p className="mt-1.5 text-sm leading-relaxed opacity-80">{meta.desc[lang]}</p>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cream/70 px-2.5 py-1">
                  <Trophy size={12} />
                  <span className="label-mono">
                    {t("game.bestScore")} {best}
                  </span>
                </span>
              </div>

              <ArrowRight size={20} className="shrink-0" />
            </Link>
          );
        })}
      </div>

      {/* the accent chip strip is the only place the three game colours meet */}
      <div className="mt-12 flex items-center gap-3 border-t border-dashed border-edge pt-6">
        {SLUGS.map((s) => (
          <span
            key={s}
            className={cn("h-2 flex-1 rounded-full", ACCENT_CLASS[GAME_META[s].accent])}
          />
        ))}
      </div>
      <p className="label-mono mt-3 text-ink-faint">
        {t("game.hubSub").split(".")[0]}.
      </p>
    </div>
  );
}
