"use client";

import { ArrowRight, Volume2 } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ACCENT_BG, ButtonLink, Sticky, Tag } from "@/components/ui/kit";
import { Pictogram, type PictoName } from "@/components/doodles/Pictogram";
import { ArrowCurve, Squiggle, StarBurst } from "@/components/doodles/Sketches";
import { CURRICULUM } from "@/lib/data/curriculum";
import { glossaryFor } from "@/lib/data/glossary";
import { useLang, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn, tilt } from "@/lib/utils";

const POINTS: { title: StringKey; body: StringKey; picto: PictoName; accent: "mint" | "yellow" | "teal" | "blush" }[] = [
  { title: "kids.point1Title", body: "kids.point1Body", picto: "rabbit", accent: "mint" },
  { title: "kids.point2Title", body: "kids.point2Body", picto: "bird", accent: "yellow" },
  { title: "kids.point3Title", body: "kids.point3Body", picto: "ball", accent: "blush" },
  { title: "kids.point4Title", body: "kids.point4Body", picto: "star", accent: "teal" },
];

export default function KidsTrackPage() {
  const t = useT();
  const { lang } = useLang();

  const levels = CURRICULUM.kids;
  const stageCount = levels.reduce((a, l) => a + l.stages.length, 0);
  const words = glossaryFor("kids");
  const sample = words.filter((w) => w.picto).slice(0, 12);

  return (
    <PublicShell>
      <PageHero
        eyebrow={t("kids.eyebrow")}
        title={
          <>
            {t("kids.title1")} <span className="marker">{t("kids.title2")}</span>
          </>
        }
        sub={t("kids.sub")}
        accent="mint"
        aside={
          <div className="relative w-full max-w-sm">
            <StarBurst className="absolute -top-6 -left-6 hidden w-8 text-ink opacity-25 lg:block" />
            {/* a real lesson card, not a stock illustration */}
            <div className="paper-card p-6">
              <div className="flex items-center justify-between border-b border-dashed border-edge pb-3">
                <span className="label-mono text-ink-faint">tahap 2 · hewan lain</span>
                <span className="label-mono rounded-full bg-yellow px-2 py-0.5 text-forest">
                  +20 xp
                </span>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-forest bg-mint text-forest">
                  <Pictogram name="rabbit" className="h-12 w-12" />
                </span>
                <div>
                  <p className="font-display text-3xl font-extrabold tracking-[0.02em]">rabbit</p>
                  <p className="mt-1 text-ink-soft">kelinci · trewelu</p>
                  <span className="label-mono mt-3 inline-flex items-center gap-1.5 rounded-full border border-edge px-2.5 py-1 text-ink-soft">
                    <Volume2 size={12} /> dengarkan
                  </span>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* ---------------- stats strip ---------------- */}
      <section className="border-b border-edge bg-paper-2">
        <dl className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-edge px-5 sm:grid-cols-4">
          {[
            { v: String(levels.length), k: t("track.levels") },
            { v: String(stageCount), k: t("track.stages") },
            { v: String(words.length), k: t("track.words") },
            { v: "3", k: t("track.games") },
          ].map((s) => (
            <div key={s.k} className="px-4 py-6 text-center first:pl-0 last:pr-0">
              <dd className="font-display text-3xl leading-none font-extrabold tracking-[0.02em]">
                {s.v}
              </dd>
              <dt className="label-mono mt-2 text-ink-faint">{s.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- alternating feature rows ---------------- */}
      <PageSection>
        <div className="max-w-xl">
          <h2 className="d-md">{t("kids.whatTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("kids.whatSub")}</p>
        </div>

        <ul className="mt-14 space-y-16">
          {POINTS.map((p, i) => (
            <li
              key={p.title}
              className={cn(
                "flex flex-col items-start gap-8 sm:items-center sm:gap-12",
                i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse",
              )}
            >
              <span
                className={cn(
                  "grid h-32 w-32 shrink-0 place-items-center rounded-2xl border border-forest text-forest sm:h-40 sm:w-40",
                  ACCENT_BG[p.accent],
                )}
                style={{ transform: `rotate(${tilt(i, 1.8)}deg)` }}
              >
                <Pictogram name={p.picto} className="h-20 w-20 sm:h-24 sm:w-24" />
              </span>
              <div className="min-w-0 flex-1">
                <span className="label-mono text-ink-faint">0{i + 1}</span>
                <h3 className="d-sm mt-2">{t(p.title)}</h3>
                <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-ink-soft">
                  {t(p.body)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* ---------------- curriculum as stacked levels ---------------- */}
      <PageSection tone="raised">
        <div className="max-w-xl">
          <h2 className="d-md">{t("track.curriculumTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            {t("track.curriculumSub")}
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {levels.map((level, li) => (
            <div key={level.id}>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-forest bg-yellow font-display text-sm font-extrabold text-forest">
                  {li + 1}
                </span>
                <h3 className="d-sm">{level.name[lang]}</h3>
                <span className="label-mono rounded-full border border-edge px-2 py-0.5 text-ink-faint">
                  {level.cefr}
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-[15px] text-ink-soft">{level.blurb[lang]}</p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {level.stages.map((stage, si) => (
                  <Sticky
                    as="li"
                    key={stage.id}
                    accent={stage.accent}
                    rotate={tilt(si, 0.8)}
                    className="card-lift p-5"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-forest bg-cream text-forest">
                      <Pictogram name={stage.picto} className="h-6 w-6" />
                    </span>
                    <p className="mt-3 text-[15px] leading-tight font-bold">{stage.title[lang]}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-forest/75">
                      {stage.desc[lang]}
                    </p>
                    <span className="label-mono mt-3 block opacity-60">
                      {stage.items.length} {t("admin.items")}
                    </span>
                  </Sticky>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>

      {/* ---------------- sample vocabulary ---------------- */}
      <PageSection>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <h2 className="d-md">{t("track.phrasebookTitle")}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
              {t("track.phrasebookSub")}
            </p>
          </div>
          <ArrowCurve className="hidden w-24 rotate-[8deg] text-ink opacity-25 sm:block" />
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {sample.map((w) => (
            <li key={w.en} className="paper-card flex flex-col items-center p-4 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-paper-2 text-ink">
                <Pictogram name={w.picto!} className="h-8 w-8" />
              </span>
              <p className="mt-3 text-sm font-bold">{w.en}</p>
              <p className="label-mono mt-1 text-ink-faint">{w.meaning[lang]}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/daftar" size="lg">
            {t("track.startCta")}
            <ArrowRight size={17} />
          </ButtonLink>
          <ButtonLink href="/kamus" variant="outline" size="lg">
            {t("nav.dictionary")}
          </ButtonLink>
        </div>
      </PageSection>

      {/* ---------------- cross link ---------------- */}
      <PageSection tone="raised">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Tag accent="teal" className="mb-3">
              {t("track.otherTrack")}
            </Tag>
            <h2 className="d-sm">{t("landing.umkmTitle")}</h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              {t("landing.umkmDesc")}
            </p>
          </div>
          <ButtonLink href="/untuk-umkm" variant="outline" size="lg" className="shrink-0">
            {t("track.seeOther")}
            <ArrowRight size={17} />
          </ButtonLink>
        </div>
        <Squiggle className="mt-8 w-24 text-ink opacity-25" />
      </PageSection>
    </PublicShell>
  );
}
