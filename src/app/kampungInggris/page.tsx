"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Check, Download, ExternalLink, TriangleAlert } from "lucide-react";
import Image from "next/image";
import { Logo } from "@/components/layout/Logo";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { PageSection } from "@/components/layout/PublicShell";
import { Button, ButtonLink, MonoLabel, Sticky, Tag } from "@/components/ui/kit";
import { Pictogram, type PictoName } from "@/components/doodles/Pictogram";
import { StarBurst, VillageLine } from "@/components/doodles/Sketches";
import {
  BLUEPRINT_CADRES,
  BLUEPRINT_CLAIM,
  BLUEPRINT_CURRICULUM_NOTE,
  BLUEPRINT_FLOW,
  BLUEPRINT_GAP,
  BLUEPRINT_GUIDE,
  BLUEPRINT_MISSIONS,
  BLUEPRINT_MODELS,
  BLUEPRINT_PARTNERS,
  BLUEPRINT_PATTERNS,
  BLUEPRINT_PERIODS,
  BLUEPRINT_REGIONS,
  BLUEPRINT_SEGMENTS,
  BLUEPRINT_TARGET,
  BLUEPRINT_VISION,
  BLUEPRINT_WHY_PARTNER,
} from "@/lib/data/blueprint";
import type { Accent } from "@/lib/data/curriculum";
import type { StringKey } from "@/lib/i18n/dict";
import { useLang, useT } from "@/lib/providers";
import { cn, tilt } from "@/lib/utils";

/*
 * Kampung Inggris Sardonoharjo — the programme profile.
 *
 * A standalone one-pager: it is deliberately absent from the site navigation
 * and reached only by its address, so it carries its own header whose links
 * scroll within this page instead of leading off into the learning app.
 *
 * Phones are not served a shrunken desktop page. Three things are built twice,
 * because squeezing one version into both shapes is what broke them: the hero
 * figures (staggered notes wide, a stacked strip narrow), the village map
 * (landscape wide, portrait with written labels narrow), and the section nav
 * (a row of links wide, scrolling chips narrow).
 */

const LIVE = BLUEPRINT_SEGMENTS.filter((s) => s.live);
const PLANNED = BLUEPRINT_SEGMENTS.filter((s) => !s.live);

/** In-page sections, in reading order. The ids double as shareable anchors. */
const SECTIONS: { id: string; key: StringKey }[] = [
  { id: "visi", key: "bp.navVision" },
  { id: "misi", key: "bp.navMission" },
  { id: "program", key: "bp.navProgram" },
  { id: "lokasi", key: "bp.navVenues" },
  { id: "kader", key: "bp.navCadre" },
  { id: "tahapan", key: "bp.navPeriods" },
];

/** SVG fills for the map pins, matching the numbered list beside the map. */
const PIN_FILL: Record<Accent, string> = {
  yellow: "fill-yellow",
  mint: "fill-mint",
  teal: "fill-teal",
  blush: "fill-blush",
  terracotta: "fill-terracotta",
};

/** Fixed accent surfaces always carry Forest Ink — never a theme token. */
const ON_ACCENT: Record<Accent, string> = {
  yellow: "bg-yellow text-forest",
  mint: "bg-mint text-forest",
  teal: "bg-teal text-forest",
  blush: "bg-blush text-forest",
  terracotta: "bg-terracotta text-forest",
};

/** Sections land just under the fixed header rather than behind it. The phone
 *  header carries a second row of chips, so it needs the deeper offset. */
const ANCHOR_OFFSET = "scroll-mt-[132px] lg:scroll-mt-24";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  history.replaceState(null, "", window.location.pathname);
}

export default function KampungInggrisPage() {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <ProfileHeader />

      <main className="flex-1 pt-[132px] lg:pt-28">
        {/* ============================ hero ============================ */}
        <section id="top" className="paper-ruled relative border-b border-edge">
          <StarBurst className="pointer-events-none absolute top-8 right-[4%] hidden w-12 text-ink opacity-20 lg:block" />

          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-11 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
            <div>
              <Tag accent="yellow" className="mb-5 sm:mb-6">
                {t("bp.eyebrow")}
              </Tag>

              <h1 className="d-xl text-balance lg:text-[length:clamp(3.2rem,5.6vw,4.1rem)]">
                {t("bp.title1")}
                <br />
                <span className="marker">{t("bp.title2")}</span>
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:mt-7 sm:text-xl">
                {t("bp.sub")}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
                <Button size="lg" onClick={() => scrollToSection("visi")}>
                  {t("bp.heroCta")}
                  <ArrowDown size={17} />
                </Button>
                {/* the whole guide, straight away, for whoever came for the document */}
                <a href={BLUEPRINT_GUIDE.href} download={BLUEPRINT_GUIDE.fileName} className="btn btn-outline px-7 py-4 text-base">
                  <Download size={17} />
                  {t("bp.heroDownload")}
                </a>
              </div>
              <MonoLabel className="mt-4 block">
                {t("bp.heroNote")} · PDF {BLUEPRINT_GUIDE.pages} {t("bp.downloadPages")}, {BLUEPRINT_GUIDE.size}
              </MonoLabel>
            </div>

            <HeroStats />
            <HeroNotes />
          </div>
        </section>

        {/* ============================ vision ============================ */}
        {/* The page's one dark panel — the vision is the claim everything else
            on the page serves, so it gets a room of its own. */}
        <section
          id="visi"
          className={cn("relative overflow-hidden bg-forest px-5 py-16 text-cream sm:py-28", ANCHOR_OFFSET)}
        >
          <div className="paper-dots pointer-events-none absolute inset-0 opacity-[0.07]" />
          <div className="relative mx-auto max-w-[1200px]">
            <Index n="01" label={t("bp.navVision")} tone="dark" />
            <blockquote className="mt-7 max-w-[1000px] sm:mt-8">
              <p className="font-display text-[25px] leading-[1.24] font-extrabold tracking-[0.01em] text-balance sm:text-[40px] lg:text-[46px]">
                {BLUEPRINT_VISION[lang]}
              </p>
            </blockquote>
            <p className="mt-8 max-w-xl border-l-2 border-yellow pl-5 text-[15px] leading-relaxed text-cream/75 sm:mt-10 sm:text-base">
              {BLUEPRINT_CLAIM[lang]}
            </p>
          </div>
        </section>

        {/* ============================ missions ============================ */}
        <PageSection id="misi" className={ANCHOR_OFFSET}>
          <Head n="02" label={t("bp.navMission")} title={t("bp.missionTitle")} sub={t("bp.missionSub")} />

          {/* An editorial list rather than a card grid: eight items stay
              scannable, and the accent tiles carry the colour. */}
          <ol className="mt-10 grid gap-x-14 sm:mt-14 sm:grid-cols-2">
            {BLUEPRINT_MISSIONS.map((m, i) => (
              <li
                key={m.title.id}
                className="flex gap-4 border-t border-edge py-6 first:border-t-0 sm:gap-5 sm:py-7 sm:[&:nth-child(2)]:border-t-0"
              >
                <span
                  className={cn(
                    "grid h-12 w-12 flex-none place-items-center rounded-2xl border border-forest sm:h-14 sm:w-14",
                    ON_ACCENT[m.accent],
                  )}
                >
                  <Pictogram name={m.picto} className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2.5 sm:gap-3">
                    <span className="font-display text-[13px] leading-none font-extrabold tracking-[0.14em] text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="d-sm">{m.title[lang]}</h3>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{m.body[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageSection>

        {/* ============================ programme ============================ */}
        <PageSection id="program" tone="raised" className={ANCHOR_OFFSET}>
          <Head n="03" label={t("bp.navProgram")} title={t("bp.segmentTitle")} sub={t("bp.segmentSub")} />

          {/* the two running tracks get the room; the rest are a quiet queue */}
          <ul className="mt-10 grid gap-6 sm:mt-14 sm:gap-7 lg:grid-cols-2">
            {LIVE.map((s, i) => (
              <Sticky
                as="li"
                key={s.program}
                accent={s.accent}
                rotate={tilt(i, 0.6)}
                className="card-lift flex flex-col p-6 sm:p-10"
              >
                <div className="flex items-start justify-between gap-4 sm:gap-5">
                  <span className="grid h-14 w-14 flex-none place-items-center rounded-2xl border border-forest bg-cream text-forest sm:h-16 sm:w-16">
                    <Pictogram name={s.picto} className="h-8 w-8 sm:h-9 sm:w-9" />
                  </span>
                  <span className="label-mono flex items-center gap-1.5 rounded-full border border-forest bg-cream px-3 py-1.5 text-forest">
                    <Check size={12} strokeWidth={3} />
                    {t("bp.segmentLive")}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-[0.01em] sm:mt-7 sm:text-3xl">
                  {s.program}
                </h3>
                <p className="label-mono mt-2 text-forest/60">{s.who[lang]}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-forest/85 sm:mt-5">{s.goal[lang]}</p>

                {s.curriculum && (
                  <dl className="mt-6 grid gap-4 border-t border-dashed border-forest/30 pt-5">
                    <div>
                      <dt className="label-mono text-forest/60">{t("bp.curriculumCore")}</dt>
                      <dd className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.curriculum.core.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-full border border-forest/40 bg-cream/70 px-2.5 py-1 text-[13px] leading-tight font-medium text-forest"
                          >
                            {topic}
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="label-mono text-forest/60">{t("bp.curriculumMethod")}</dt>
                      <dd className="mt-1.5 text-[14px] leading-relaxed text-forest/85">{s.curriculum.method[lang]}</dd>
                    </div>
                  </dl>
                )}
              </Sticky>
            ))}
          </ul>

          <p className="mt-6 flex max-w-3xl gap-2.5 text-[14px] leading-relaxed text-ink-soft sm:mt-7">
            <TriangleAlert size={16} className="mt-0.5 flex-none text-ink-faint" aria-hidden="true" />
            {BLUEPRINT_CURRICULUM_NOTE[lang]}
          </p>

          <div className="mt-9 border-t border-dashed border-edge pt-7 sm:mt-10 sm:pt-8">
            <MonoLabel>{t("bp.segmentNext")}</MonoLabel>
            <ul className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
              {PLANNED.map((s) => (
                <li
                  key={s.program}
                  className="flex min-h-11 flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-edge bg-paper px-4 py-2.5 sm:gap-x-3"
                >
                  <Pictogram name={s.picto} className="h-5 w-5 flex-none text-ink-soft" />
                  <span className="text-[14px] font-medium">{s.program}</span>
                  <span className="label-mono text-ink-faint">{s.who[lang]}</span>
                  <span className="label-mono rounded-full bg-paper-2 px-2 py-0.5 text-ink-soft">{s.stage[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </PageSection>

        {/* ============================ the map ============================ */}
        <PageSection id="lokasi" className={ANCHOR_OFFSET}>
          <Head n="04" label={t("bp.navVenues")} title={t("bp.venueTitle")} sub={t("bp.venueSub")} />

          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <VillageMap />

            <ol>
              {BLUEPRINT_REGIONS.map((r, i) => (
                <li
                  key={r.name}
                  id={`wilayah-${i + 1}`}
                  className={cn(
                    "flex gap-4 border-t border-edge py-4 first:border-t-0 first:pt-0",
                    ANCHOR_OFFSET,
                  )}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 flex-none place-items-center rounded-full border border-forest font-display text-[15px] font-extrabold",
                      ON_ACCENT[r.accent],
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="font-display text-lg leading-tight font-extrabold tracking-[0.01em]">{r.name}</h3>
                      <span className="label-mono text-ink-faint">
                        {t("bp.regionUnit")} {r.unit}
                      </span>
                    </div>
                    <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[14px] leading-relaxed">
                      <dt className="label-mono pt-[3px] text-ink-faint">{t("bp.regionPotential")}</dt>
                      <dd className="text-ink-soft">{r.potential[lang]}</dd>
                      <dt className="label-mono pt-[3px] text-ink-faint">{t("bp.regionProblem")}</dt>
                      <dd className="text-ink-soft">{r.problem[lang]}</dd>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* what the six unit reports keep finding, side by side */}
          <div className="mt-10 border-t border-dashed border-edge pt-7 sm:mt-12 sm:pt-8">
            <MonoLabel>{t("bp.patternTitle")}</MonoLabel>
            <div className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6">
              {(
                [
                  ["bp.patternStrengths", BLUEPRINT_PATTERNS.strengths, "mint", "+"],
                  ["bp.patternProblems", BLUEPRINT_PATTERNS.problems, "blush", "−"],
                ] as const
              ).map(([key, items, accent, mark]) => (
                <div key={key} className="paper-card p-5 sm:p-6">
                  <p className="d-sm">{t(key)}</p>
                  <ul className="mt-4 grid gap-2.5">
                    {items.map((item) => (
                      <li key={item.id} className="flex gap-3 text-[15px] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-[3px] grid h-5 w-5 flex-none place-items-center rounded-full border border-forest font-display text-[13px] leading-none font-extrabold",
                            ON_ACCENT[accent],
                          )}
                        >
                          {mark}
                        </span>
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 sm:mt-12">
            <MonoLabel>{t("bp.modelTitle")}</MonoLabel>
            <ul className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6">
              {BLUEPRINT_MODELS.map((m, i) => (
                <Sticky
                  as="li"
                  key={m.place}
                  accent={m.accent}
                  rotate={tilt(i, 0.5)}
                  className="card-lift flex gap-4 p-5 sm:gap-5 sm:p-7"
                >
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl border border-forest bg-cream text-forest">
                    <Pictogram name={m.picto} className="h-7 w-7" />
                  </span>
                  <div className="min-w-0">
                    <p className="label-mono text-forest/60">{m.place}</p>
                    <h3 className="font-display mt-1.5 text-xl leading-tight font-extrabold tracking-[0.01em]">
                      {m.name[lang]}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-forest/85">{m.body[lang]}</p>
                  </div>
                </Sticky>
              ))}
            </ul>
          </div>
        </PageSection>

        {/* ===================== who runs it, and how ===================== */}
        <PageSection id="kader" tone="raised" className={ANCHOR_OFFSET}>
          <Head n="05" label={t("bp.navCadre")} title={t("bp.cadreTitle")} sub={t("bp.cadreSub")} />

          <ul className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-2">
            {BLUEPRINT_CADRES.map((c) => (
              <li key={c.name.id} className="paper-card flex flex-col p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "grid h-12 w-12 flex-none place-items-center rounded-2xl border border-forest",
                      ON_ACCENT[c.accent],
                    )}
                  >
                    <Pictogram name={c.picto} className="h-7 w-7" />
                  </span>
                  <h3 className="d-sm">{c.name[lang]}</h3>
                </div>

                <dl className="mt-6 grid gap-y-4">
                  <div>
                    <dt className="label-mono text-ink-faint">{t("bp.cadreTask")}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed">{c.task[lang]}</dd>
                  </div>
                  <div className="border-t border-dashed border-edge pt-4">
                    <dt className="label-mono text-ink-faint">{t("bp.cadreNeed")}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{c.need[lang]}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          {/* the chain that keeps the programme fed: who hands what to whom */}
          <div className="mt-10 border-t border-dashed border-edge pt-7 sm:mt-12 sm:pt-8">
            <MonoLabel>{t("bp.flowTitle")}</MonoLabel>
            <ol className="mt-5 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
              {BLUEPRINT_FLOW.map((step, i) => (
                <Fragment key={step.id}>
                  {i > 0 && (
                    <li aria-hidden="true" className="flex justify-center sm:block">
                      <ArrowRight size={16} className="rotate-90 text-ink-faint sm:rotate-0" />
                    </li>
                  )}
                  <li className="flex items-center gap-2.5 rounded-full border border-edge bg-paper px-4 py-2.5">
                    <span className="font-display text-[12px] leading-none font-extrabold tracking-[0.1em] text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] leading-snug font-medium">{step[lang]}</span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        </PageSection>

        {/* ===================== periods, in one strip ===================== */}
        <PageSection id="tahapan" className={ANCHOR_OFFSET}>
          <Head n="06" label={t("bp.navPeriods")} title={t("bp.roadmapTitle")} sub={t("bp.roadmapSub")} />

          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
            {BLUEPRINT_PERIODS.map((p, i) => (
              <Fragment key={p.label}>
                {i > 0 && (
                  <div aria-hidden="true" className="hidden items-center lg:flex">
                    <ArrowRight size={20} className="text-ink-faint" />
                  </div>
                )}
                <article className="paper-card flex flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <Tag accent={p.accent}>{p.label}</Tag>
                    <span className="font-display text-2xl leading-none font-extrabold tracking-[0.02em]">
                      {p.kkn}
                      <span className="text-ink-faint">:</span>
                      {100 - p.kkn}
                    </span>
                  </div>

                  {/* the shift from students to residents, drawn */}
                  <div className="mt-5 flex h-8 overflow-hidden rounded-lg border border-forest">
                    <div className="bg-forest" style={{ width: `${p.kkn}%` }} />
                    <div
                      className={cn("border-l border-forest", ON_ACCENT[p.accent])}
                      style={{ width: `${100 - p.kkn}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between">
                    <MonoLabel>{t("bp.splitKkn")}</MonoLabel>
                    <MonoLabel>{t("bp.splitCommunity")}</MonoLabel>
                  </div>

                  <h3 className="d-sm mt-6">{p.name[lang]}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">{p.line[lang]}</p>

                  <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2.5 border-t border-dashed border-edge pt-4">
                    {(
                      [
                        ["bp.periodStudent", p.student[lang]],
                        ["bp.periodCommunity", p.community[lang]],
                        ["bp.periodFee", p.fee[lang]],
                      ] as [StringKey, string][]
                    ).map(([k, value]) => (
                      <Fragment key={k}>
                        <dt className="label-mono pt-0.5 text-ink-faint">{t(k)}</dt>
                        <dd className="text-[14px] leading-snug font-medium">{value}</dd>
                      </Fragment>
                    ))}
                  </dl>
                </article>
              </Fragment>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-2 lg:gap-6">
            <Sticky accent="yellow" rotate="-0.3" className="flex gap-4 p-5 sm:p-6">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-forest bg-cream text-forest">
                <Pictogram name="star" className="h-6 w-6" />
              </span>
              <p className="text-[15px] leading-relaxed text-forest">{BLUEPRINT_TARGET[lang]}</p>
            </Sticky>
            <div className="flex gap-4 rounded-[var(--radius-card)] border border-dashed border-ink/40 p-5 sm:p-6">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-ink/30 text-ink">
                <TriangleAlert size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="label-mono text-ink-faint">{t("bp.gapLabel")}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed">{BLUEPRINT_GAP[lang]}</p>
              </div>
            </div>
          </div>
        </PageSection>

        {/* ============================ partners ============================ */}
        <PageSection tone="raised">
          <MonoLabel>{t("bp.partnerTitle")}</MonoLabel>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft sm:text-[17px]">
            {BLUEPRINT_WHY_PARTNER[lang]}
          </p>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {BLUEPRINT_PARTNERS.map((p) => (
              <li key={p.name} className="paper-card flex min-w-0 flex-col p-5 sm:p-6">
                <p className="label-mono text-ink-faint">{p.role[lang]}</p>
                <p className="font-display mt-2 text-xl leading-tight font-extrabold tracking-[0.01em] hyphens-auto">
                  {p.name}
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{p.gives[lang]}</p>
              </li>
            ))}
          </ul>
        </PageSection>

        {/* ============================ the guide ============================ */}
        <PageSection id="unduh" className={ANCHOR_OFFSET}>
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
            <a
              href={BLUEPRINT_GUIDE.href}
              target="_blank"
              rel="noopener"
              className="group relative mx-auto block w-[min(calc(100%-1.5rem),340px)] md:mx-0 md:w-full md:max-w-[380px]"
              aria-label={`${t("bp.downloadOpen")}: ${t("bp.downloadCoverAlt")}`}
            >
              {/* a second sheet peeking out behind the cover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] rounded-md border border-edge bg-paper-2"
              />
              <Image
                src={BLUEPRINT_GUIDE.cover}
                alt={t("bp.downloadCoverAlt")}
                width={720}
                height={1024}
                unoptimized
                className="relative h-auto w-full -rotate-[1.5deg] rounded-md border border-edge shadow-[0_28px_60px_-28px_rgba(26,51,0,0.55)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-0"
              />
            </a>

            <div>
              <Tag accent="yellow">{t("bp.downloadKicker")}</Tag>
              <h2 className="d-md mt-5 text-balance">{t("bp.downloadTitle")}</h2>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-soft sm:text-[17px]">{t("bp.downloadSub")}</p>

              <p className="label-mono mt-5 flex flex-wrap gap-x-3 gap-y-1 text-ink-faint">
                <span>PDF</span>
                <span aria-hidden="true">·</span>
                <span>
                  {BLUEPRINT_GUIDE.pages} {t("bp.downloadPages")}
                </span>
                <span aria-hidden="true">·</span>
                <span>A5</span>
                <span aria-hidden="true">·</span>
                <span>{BLUEPRINT_GUIDE.size}</span>
                <span aria-hidden="true">·</span>
                <span>{BLUEPRINT_GUIDE.edition[lang]}</span>
              </p>

              <div className="mt-6 border-t border-dashed border-edge pt-5">
                <MonoLabel>{t("bp.downloadContents")}</MonoLabel>
                <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-[14px] leading-snug sm:grid-cols-2">
                  {BLUEPRINT_GUIDE.chapters.map((title, i) => (
                    <li key={title} className="flex gap-2.5">
                      <span className="font-display w-4 flex-none text-right font-extrabold text-ink-faint">{i + 1}</span>
                      <span>{title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={BLUEPRINT_GUIDE.href} download={BLUEPRINT_GUIDE.fileName} className="btn btn-primary px-7 py-4 text-base">
                  <Download size={17} />
                  {t("bp.downloadButton")}
                </a>
                <a href={BLUEPRINT_GUIDE.href} target="_blank" rel="noopener" className="btn btn-outline px-7 py-4 text-base">
                  <ExternalLink size={17} />
                  {t("bp.downloadOpen")}
                </a>
              </div>
            </div>
          </div>
        </PageSection>

        <PageSection>
          <Sticky accent="mint" rotate="-0.4" className="tape relative overflow-hidden p-7 sm:p-12">
            <VillageLine className="pointer-events-none absolute right-0 bottom-0 hidden w-80 text-forest opacity-25 md:block" />
            <div className="relative max-w-2xl">
              <h2 className="d-lg text-balance">{t("bp.ctaTitle")}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-forest/80 sm:text-[17px]">{t("bp.ctaSub")}</p>
              <ButtonLink href="/" size="lg" className="mt-7 sm:mt-8">
                {t("bp.ctaButton")}
                <ArrowRight size={17} />
              </ButtonLink>
            </div>
          </Sticky>
        </PageSection>
      </main>

      <footer className="border-t border-edge px-5 py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Logo compact />
            <MonoLabel>{t("bp.footerNote")}</MonoLabel>
          </div>
          <button
            onClick={scrollToTop}
            className="label-mono inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-edge px-4 py-2 text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <ArrowUp size={14} />
            {t("bp.backTop")}
          </button>
        </div>
      </footer>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Header — logo, in-page sections, language and theme, plus a reading bar
   ------------------------------------------------------------------------- */

function ProfileHeader() {
  const t = useT();
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);

  // Reading progress. Written straight to the element so scrolling never
  // re-renders the header.
  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Which section is being read: whichever crosses a thin band just above the
  // middle of the viewport. The hero is watched too, so scrolling back to the
  // top clears the highlight instead of leaving the last one lit.
  useEffect(() => {
    const ids = ["top", ...SECTIONS.map((s) => s.id)];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The active chip is scrolled into the middle of the phone chip rail, so the
  // reader can always see where they are in a list that does not fully fit.
  const rail = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = rail.current?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!el || !rail.current) return;
    const r = rail.current;
    r.scrollTo({
      left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [active]);

  const link = (id: string, key: StringKey, variant: "bar" | "chip") => {
    const on = active === id;
    return (
      <a
        href={`#${id}`}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(id);
        }}
        aria-current={on ? "location" : undefined}
        className={cn(
          "whitespace-nowrap transition-colors",
          variant === "bar" && "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium",
          variant === "bar" && (on ? "bg-paper-2 text-ink" : "text-ink-soft hover:bg-paper-2 hover:text-ink"),
          variant === "chip" &&
            "label-mono inline-flex min-h-10 items-center rounded-full border px-3.5 tracking-[0.08em]",
          variant === "chip" && (on ? "border-ink bg-paper-2 text-ink" : "border-edge text-ink-soft"),
        )}
      >
        {t(key)}
      </a>
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        aria-label={t("bp.sectionsLabel")}
        className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[16px] border border-edge bg-paper/92 shadow-[0_10px_40px_-24px_rgba(255,233,92,0.9)] backdrop-blur-md"
      >
        <div className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
          <Logo compact className="mr-auto" />

          <ul className="hidden items-center gap-1 lg:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>{link(s.id, s.key, "bar")}</li>
            ))}
          </ul>

          <div className="flex items-center gap-2 lg:ml-3">
            <a
              href={BLUEPRINT_GUIDE.href}
              download={BLUEPRINT_GUIDE.fileName}
              aria-label={t("bp.heroDownload")}
              className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-lg border border-forest bg-yellow px-2.5 text-sm font-semibold text-forest transition-transform hover:-translate-y-px sm:px-3"
            >
              <Download size={16} aria-hidden="true" />
              <span className="hidden sm:inline">{t("bp.navDownload")}</span>
            </a>
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* phones: the same sections as a rail of chips. Six will not fit on a
            360px screen, so the rail scrolls and keeps the active chip centred
            rather than shrinking every chip below a comfortable tap size. */}
        <ul
          ref={rail}
          className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-edge px-3 py-2 lg:hidden"
        >
          {SECTIONS.map((s) => (
            <li key={s.id} className="flex-none">
              {link(s.id, s.key, "chip")}
            </li>
          ))}
        </ul>

        <div
          ref={bar}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-yellow"
          style={{ transform: "scaleX(0)" }}
        />
      </nav>
    </header>
  );
}

/* -------------------------------------------------------------------------
   Pieces
   ------------------------------------------------------------------------- */

/** "02 — misi": the running section index that makes the page read as one document. */
function Index({ n, label, tone = "light" }: { n: string; label: string; tone?: "light" | "dark" }) {
  return (
    <p className="label-mono flex items-center gap-3">
      <span className={tone === "dark" ? "text-yellow" : "text-ink"}>{n}</span>
      <span className={cn("h-px w-8", tone === "dark" ? "bg-cream/30" : "bg-edge")} />
      <span className={tone === "dark" ? "text-cream/60" : "text-ink-faint"}>{label}</span>
    </p>
  );
}

function Head({ n, label, title, sub }: { n: string; label: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <Index n={n} label={label} />
      <h2 className="d-md mt-4 text-balance sm:mt-5">{title}</h2>
      {sub && <p className="mt-3.5 text-[16px] leading-relaxed text-ink-soft sm:mt-4 sm:text-[17px]">{sub}</p>}
    </div>
  );
}

/** The programme in three numbers, shared by both hero treatments. */
const FACTS: { n: number; key: StringKey; accent: Accent; picto: PictoName }[] = [
  { n: LIVE.length, key: "bp.factSegments", accent: "yellow", picto: "book" },
  { n: BLUEPRINT_REGIONS.length, key: "bp.factVenues", accent: "mint", picto: "road" },
  { n: BLUEPRINT_PERIODS.length, key: "bp.factPeriods", accent: "teal", picto: "calendar" },
];

/**
 * Phones get the three figures as a stacked strip. The notes below are pinned
 * at an angle, which is what makes them read as notes on a wide screen — but
 * at full phone width neighbouring corners collide, so here they sit straight.
 */
function HeroStats() {
  const t = useT();

  return (
    <ul className="flex flex-col gap-2.5 lg:hidden">
      {FACTS.map((f) => (
        <li
          key={f.key}
          className={cn("sticky-note flex items-center gap-4 px-4 py-3", ON_ACCENT[f.accent])}
        >
          <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-forest bg-cream">
            <Pictogram name={f.picto} className="h-6 w-6" />
          </span>
          <span className="font-display w-10 flex-none text-4xl leading-none font-extrabold tracking-[0.02em]">
            {f.n}
          </span>
          <span className="label-mono leading-snug text-forest/70">{t(f.key)}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The hero's right column on wide screens: the same three numbers pinned up as
 * sticky notes, staggered so they read as a cluster rather than a table.
 */
function HeroNotes() {
  const t = useT();
  const place = [
    "tape lg:w-[66%] lg:self-start",
    "lg:-mt-5 lg:w-[62%] lg:self-end",
    "lg:-mt-5 lg:ml-[5%] lg:w-[64%] lg:self-start",
  ];
  const rotate = ["-3", "2.4", "-1.6"];

  return (
    <div className="relative hidden w-full max-w-md flex-col lg:flex lg:max-w-none lg:gap-0 lg:py-3">
      {FACTS.map((note, i) => (
        <Sticky key={note.key} accent={note.accent} rotate={rotate[i]} className={cn("p-5 lg:p-7", place[i])}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3 lg:block">
              <span className="font-display text-5xl leading-none font-extrabold tracking-[0.02em] lg:text-7xl">
                {note.n}
              </span>
              <span className="label-mono text-forest/70 lg:mt-3 lg:block">{t(note.key)}</span>
            </div>
            <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-forest bg-cream text-forest lg:h-12 lg:w-12">
              <Pictogram name={note.picto} className="h-6 w-6 lg:h-7 lg:w-7" />
            </span>
          </div>
        </Sticky>
      ))}
    </div>
  );
}

/**
 * A drawn map of the kalurahan with the six unit areas pinned on it.
 * Hand-drawn monoline, same as the site's other sketches — the roads, river and
 * pin positions are schematic, not survey-accurate; the point is showing that
 * the programme grows across the padukuhan rather than in one building.
 *
 * Two drawings, because the scene cannot be both. Wide screens get the
 * landscape one; phones get a portrait one, where the extra height buys room
 * to write each area's name under its pin instead of leaving six numbers
 * the reader has to match against a list.
 */
function VillageMap() {
  const t = useT();

  return (
    <figure className="paper-card relative self-start overflow-hidden p-4 sm:p-6">
      <div className="paper-dots pointer-events-none absolute inset-0 opacity-60" />

      <VillageMapPortrait />

      <svg
        viewBox="0 0 900 560"
        className="relative hidden w-full text-ink sm:block"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={t("bp.mapAlt")}
      >
        {/* fields — soft patches so the map reads as land, not a wireframe */}
        <g className="fill-mint" opacity="0.5" stroke="none">
          <path d="M56 170l186-12 14 104-184 14z" />
          <path d="M628 322l180-14 12 96-176 12z" />
          <path d="M300 432l128-10 8 66-124 10z" />
        </g>
        <g className="text-forest" opacity="0.3" strokeWidth="1.8">
          {[0, 1, 2, 3, 4].map((r) => (
            <path key={`fa-${r}`} d={`M70 ${188 + r * 20}h172`} />
          ))}
          {[0, 1, 2, 3].map((r) => (
            <path key={`fb-${r}`} d={`M640 ${340 + r * 20}h166`} />
          ))}
          {[0, 1, 2].map((r) => (
            <path key={`fc-${r}`} d={`M312 ${448 + r * 18}h116`} />
          ))}
        </g>

        {/* kalurahan boundary */}
        <path
          d="M40 60h820a20 20 0 0 1 20 20v400a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20V80a20 20 0 0 1 20-20Z"
          strokeWidth="2"
          strokeDasharray="10 9"
          opacity="0.26"
        />

        {/* river */}
        <path
          d="M22 118C170 168 300 96 450 128s270-52 428-16"
          className="text-teal"
          strokeWidth="13"
          opacity="0.75"
        />
        <path d="M22 118C170 168 300 96 450 128s270-52 428-16" strokeWidth="1.4" opacity="0.22" />

        {/* the road that threads every activity point */}
        <path
          d="M20 480c70-10 120-15 165-30 65-20 105-80 145-150 40-60 110 0 190 20 80 20 120-60 180-110 40-32 100-38 180-42"
          strokeWidth="20"
          opacity="0.14"
        />
        <path
          d="M20 480c70-10 120-15 165-30 65-20 105-80 145-150 40-60 110 0 190 20 80 20 120-60 180-110 40-32 100-38 180-42"
          strokeWidth="2.6"
          strokeDasharray="2 15"
          opacity="0.55"
        />

        {/* branch down to the market street */}
        <path d="M520 320c40 50 120 80 200 115" strokeWidth="14" opacity="0.11" />
        <path d="M520 320c40 50 120 80 200 115" strokeWidth="2.2" strokeDasharray="2 14" opacity="0.4" />

        {/* houses, a mosque and trees, so it reads as a village */}
        <g strokeWidth="2.4" opacity="0.5">
          <path d="M246 366l24-19 24 19v30h-48z" />
          <path d="M300 378l18-14 18 14v18h-36z" />
          <path d="M392 210l21-17 21 17v26h-42z" />
          <path d="M614 232l21-17 21 17v26h-42z" />
          <path d="M664 244l16-13 16 13v16h-32z" />
          {/* mosque */}
          <path d="M486 512v-46h72v46z" />
          <path d="M498 466a24 24 0 0 1 48 0" />
          <path d="M522 442v-12" />
          <path d="M566 512v-58h12v58z" />
          <path d="M566 454a6 6 0 0 1 12 0" />
          <path d="M572 430v-8" />
          <path d="M478 512h108" />
          {/* trees */}
          <path d="M120 304v-16" />
          <circle cx="120" cy="276" r="15" />
          <path d="M846 306v-16" />
          <circle cx="846" cy="278" r="15" />
          <path d="M258 508v-14" />
          <circle cx="258" cy="482" r="13" />
          <path d="M604 178v-14" />
          <circle cx="604" cy="152" r="13" />
          <path d="M96 402l19-15 19 15v24H96z" />
          <path d="M760 470l17-14 17 14v22h-34z" />
          <path d="M712 508v-14" />
          <circle cx="712" cy="482" r="13" />
        </g>

        {/* the six unit areas, coloured to match the numbered list beside the map */}
        {BLUEPRINT_REGIONS.map((v, i) => (
          <g key={v.name}>
            <path d={`M${v.pin.x} ${v.pin.y + 42}l-10-17h20z`} className="fill-forest" stroke="none" />
            <circle
              cx={v.pin.x}
              cy={v.pin.y}
              r="36"
              className="text-forest"
              strokeWidth="1.6"
              strokeDasharray="4 7"
              opacity="0.4"
            />
            <circle
              cx={v.pin.x}
              cy={v.pin.y}
              r="27"
              className={cn("text-forest", PIN_FILL[v.accent])}
              strokeWidth="3"
            />
            <text
              x={v.pin.x}
              y={v.pin.y + 9}
              textAnchor="middle"
              stroke="none"
              className="fill-forest font-display text-[26px] font-extrabold"
            >
              {i + 1}
            </text>
          </g>
        ))}

        {/* compass */}
        <g transform="translate(836 468)" strokeWidth="2.4" opacity="0.45">
          <circle r="21" />
          <path d="M0 -13l6 15-6-4-6 4z" fill="currentColor" stroke="none" />
          <path d="M0 7v8" />
        </g>
      </svg>

      <figcaption className="label-mono relative mt-3 flex flex-col gap-1 text-ink-faint">
        <span>{t("bp.mapLabel")}</span>
        <span className="sm:hidden">{t("bp.mapHint")}</span>
      </figcaption>
    </figure>
  );
}

/**
 * The phone map. Same village, stood upright: a portrait frame gives each pin
 * a line of its own, so the names sit under the pins and tapping one jumps to
 * that area in the list below.
 */
function VillageMapPortrait() {
  const t = useT();

  return (
    <svg
      viewBox="0 0 360 620"
      className="relative w-full text-ink sm:hidden"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={t("bp.mapAlt")}
    >
      {/* fields, in the gaps between the pins */}
      <g className="fill-mint" opacity="0.5" stroke="none">
        <path d="M236 96l80-6 6 44-78 6z" />
        <path d="M30 330l76-6 6 44-74 6z" />
      </g>
      <g className="text-forest" opacity="0.3" strokeWidth="1.4">
        {[0, 1, 2].map((r) => (
          <path key={`pa-${r}`} d={`M244 ${106 + r * 12}h70`} />
        ))}
        {[0, 1, 2].map((r) => (
          <path key={`pb-${r}`} d={`M38 ${340 + r * 12}h68`} />
        ))}
      </g>

      {/* kalurahan boundary */}
      <rect
        x="16"
        y="16"
        width="328"
        height="588"
        rx="22"
        strokeWidth="2"
        strokeDasharray="9 8"
        opacity="0.26"
      />

      {/* river across the top */}
      <path
        d="M8 62C80 88 140 48 214 68s108-14 138 4"
        className="text-teal"
        strokeWidth="11"
        opacity="0.75"
      />
      <path d="M8 62C80 88 140 48 214 68s108-14 138 4" strokeWidth="1.2" opacity="0.22" />

      {/* the road, running the length of the kalurahan */}
      <path
        d="M176 26c-36 70 38 106 14 170s26 90 6 148-14 84-32 136c-14 42 24 66 14 116"
        strokeWidth="16"
        opacity="0.14"
      />
      <path
        d="M176 26c-36 70 38 106 14 170s26 90 6 148-14 84-32 136c-14 42 24 66 14 116"
        strokeWidth="2.2"
        strokeDasharray="2 13"
        opacity="0.55"
      />

      {/* a few buildings so it reads as a village, not a diagram */}
      <g strokeWidth="2.2" opacity="0.5">
        <path d="M292 262l14-12 14 12v20h-28z" />
        <path d="M34 520l14-12 14 12v20H34z" />
        {/* mosque */}
        <path d="M58 596v-28h44v28z" />
        <path d="M65 568a15 15 0 0 1 30 0" />
        <path d="M80 553v-8" />
        <path d="M52 596h56" />
        {/* trees */}
        <path d="M322 438v-11" />
        <circle cx="322" cy="418" r="10" />
        <path d="M40 220v-11" />
        <circle cx="40" cy="200" r="10" />
      </g>

      {/* the six unit areas, each with its name written underneath */}
      {BLUEPRINT_REGIONS.map((v, i) => (
        <a key={v.name} href={`#wilayah-${i + 1}`} aria-label={v.name}>
          <path d={`M${v.pinSm.x} ${v.pinSm.y + 32}l-8-13h16z`} className="fill-forest" stroke="none" />
          <circle
            cx={v.pinSm.x}
            cy={v.pinSm.y}
            r="27"
            className="text-forest"
            strokeWidth="1.4"
            strokeDasharray="4 7"
            opacity="0.4"
          />
          <circle
            cx={v.pinSm.x}
            cy={v.pinSm.y}
            r="20"
            className={cn("text-forest", PIN_FILL[v.accent])}
            strokeWidth="2.6"
          />
          <text
            x={v.pinSm.x}
            y={v.pinSm.y + 7}
            textAnchor="middle"
            stroke="none"
            className="fill-forest font-display text-[20px] font-extrabold"
          >
            {i + 1}
          </text>
          <text
            x={v.pinSm.x}
            y={v.pinSm.y + 48}
            textAnchor="middle"
            stroke="none"
            className="fill-ink font-display text-[13px] font-extrabold"
          >
            {v.name}
          </text>
        </a>
      ))}

      {/* compass */}
      <g transform="translate(316 580)" strokeWidth="2.2" opacity="0.45">
        <circle r="16" />
        <path d="M0 -10l5 12-5-3-5 3z" fill="currentColor" stroke="none" />
        <path d="M0 6v6" />
      </g>
    </svg>
  );
}
