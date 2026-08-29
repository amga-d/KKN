"use client";

import { ArrowRight, Check, Circle } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ButtonLink, Sticky, Tag } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { VillageLine, TrophySketch } from "@/components/doodles/Sketches";
import { PROGRAM_FACTS, PROGRAM_TEAM, PROGRAM_TIMELINE, PROGRAM_VALUES } from "@/lib/data/site";
import { curriculumStats } from "@/lib/data/curriculum";
import { useLang, useT } from "@/lib/providers";
import { cn, tilt } from "@/lib/utils";

export default function AboutPage() {
  const t = useT();
  const { lang } = useLang();
  const stats = curriculumStats();

  return (
    <PublicShell>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={
          <>
            {t("about.title1")}
            <br />
            <span className="marker">{t("about.title2")}</span>
          </>
        }
        sub={t("about.sub")}
        aside={
          <dl className="grid w-full max-w-md grid-cols-2 gap-3">
            {PROGRAM_FACTS.map((f, i) => (
              <div
                key={f.value + i}
                className="paper-card p-4"
                style={{ transform: `rotate(${tilt(i, 0.6)}deg)` }}
              >
                <dd className="font-display text-3xl leading-none font-extrabold tracking-[0.02em]">
                  {f.value}
                </dd>
                <dt className="label-mono mt-2 text-ink-faint">{f.label[lang]}</dt>
              </div>
            ))}
          </dl>
        }
      />

      {/* ---------------- values ---------------- */}
      <PageSection>
        <div className="max-w-xl">
          <h2 className="d-md">{t("about.valuesTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("about.valuesSub")}</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROGRAM_VALUES.map((v, i) => (
            <Sticky
              as="li"
              key={v.title.id}
              accent={v.accent}
              rotate={tilt(i, 0.9)}
              className="card-lift p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-forest bg-cream text-forest">
                <Pictogram name={v.picto} className="h-7 w-7" />
              </span>
              <h3 className="d-sm mt-5">{v.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-forest/80">{v.body[lang]}</p>
            </Sticky>
          ))}
        </ul>
      </PageSection>

      {/* ---------------- timeline ---------------- */}
      <PageSection tone="raised">
        <div className="max-w-xl">
          <h2 className="d-md">{t("about.timelineTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("about.timelineSub")}</p>
        </div>

        {/* a real vertical rail, not another card grid */}
        <ol className="relative mt-12 ml-4 border-l border-dashed border-ink/30 pl-8 sm:ml-6 sm:pl-12">
          {PROGRAM_TIMELINE.map((step) => (
            <li key={step.title.id} className="relative pb-10 last:pb-0">
              <span
                className={cn(
                  "absolute top-0.5 grid h-8 w-8 place-items-center rounded-full border",
                  step.done
                    ? "border-forest bg-mint text-forest"
                    : "border-dashed border-edge bg-paper text-ink-faint",
                )}
                style={{ left: "calc(-2rem - 16px)" }}
              >
                {step.done ? <Check size={15} strokeWidth={3} /> : <Circle size={9} />}
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <span className="label-mono text-ink-faint">{step.period[lang]}</span>
                <span
                  className={cn(
                    "label-mono rounded-full border px-2 py-0.5",
                    step.done
                      ? "border-forest bg-mint text-forest"
                      : "border-edge text-ink-faint",
                  )}
                >
                  {step.done ? t("about.done") : t("about.planned")}
                </span>
              </div>
              <h3 className="d-sm mt-2">{step.title[lang]}</h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                {step.body[lang]}
              </p>
            </li>
          ))}
        </ol>
      </PageSection>

      {/* ---------------- team ---------------- */}
      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="d-md">{t("about.teamTitle")}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("about.teamSub")}</p>
            <VillageLine className="mt-8 w-full max-w-sm text-ink opacity-25" />
          </div>

          <ul className="divide-y divide-edge border-y border-edge">
            {PROGRAM_TEAM.map((m) => (
              <li key={m.name} className="flex flex-col gap-1.5 py-6 sm:flex-row sm:gap-8">
                <span className="label-mono w-48 shrink-0 pt-1 text-ink-faint">
                  {m.role[lang]}
                </span>
                <span>
                  <span className="block text-[17px] font-semibold">{m.name}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-ink-soft">
                    {m.detail[lang]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      {/* ---------------- content facts ---------------- */}
      <PageSection tone="raised">
        <h2 className="d-md">{t("about.factsTitle")}</h2>
        <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { v: stats.levels, k: t("track.levels") },
            { v: stats.stages, k: t("track.stages") },
            { v: stats.items, k: t("admin.items") },
            { v: stats.words, k: t("track.words") },
            { v: stats.questions, k: t("admin.questionCount") },
          ].map((s) => (
            <div key={s.k} className="paper-card p-5">
              <dd className="font-display text-4xl leading-none font-extrabold tracking-[0.02em]">
                {s.v}
              </dd>
              <dt className="label-mono mt-2 text-ink-faint">{s.k}</dt>
            </div>
          ))}
        </dl>
      </PageSection>

      {/* ---------------- cta ---------------- */}
      <PageSection>
        <div className="relative overflow-hidden rounded-[16px] border border-forest bg-mint px-7 py-12 text-forest sm:px-14 sm:py-16">
          <TrophySketch className="pointer-events-none absolute -right-6 -bottom-8 hidden w-56 text-forest opacity-20 sm:block" />
          <div className="relative max-w-lg">
            <Tag accent="yellow" className="mb-5">
              gratis selamanya
            </Tag>
            <h2 className="d-md">{t("about.ctaTitle")}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-forest/80">{t("about.ctaSub")}</p>
            <ButtonLink href="/daftar" size="lg" className="!bg-forest !text-cream mt-8">
              {t("landing.ctaPrimary")}
              <ArrowRight size={17} />
            </ButtonLink>
          </div>
        </div>
      </PageSection>
    </PublicShell>
  );
}
