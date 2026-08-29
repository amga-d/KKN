"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Baby,
  Check,
  Flame,
  GraduationCap,
  Minus,
  Plus,
  Sparkles,
  Star,
  Store,
  Trophy,
  Volume2,
} from "lucide-react";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ButtonLink, Sticky, Tag } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import {
  ArrowCurve,
  ArrowDown,
  CircleMark,
  PaperScrap,
  Scribble,
  Squiggle,
  StarBurst,
  TrophySketch,
} from "@/components/doodles/Sketches";
import { useT } from "@/lib/providers";
import { speak } from "@/lib/utils";
import type { StringKey } from "@/lib/i18n/dict";

export default function LandingPage() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <SiteNav />
      <main>
        <Hero />
        <TwoPaths />
        <HowItWorks />
        <GamesBand />
        <GamifyBand />
        <Testimonial />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ==========================================================================
   Hero — centred display type with marginalia scattered around it, and a
   real lesson card rising from the bottom fold of the page.
   ========================================================================== */

function Hero() {
  const t = useT();

  return (
    <section className="paper-grain relative overflow-hidden px-5 pt-28 pb-0 sm:pt-36">
      {/* marginalia */}
      <StarBurst className="absolute top-32 left-[6%] hidden w-8 text-ink opacity-25 lg:block" />
      <Scribble className="absolute top-52 right-[4%] hidden w-32 text-ink opacity-[0.18] lg:block" />
      <PaperScrap className="absolute bottom-40 left-[2%] hidden w-28 rotate-[-8deg] text-ink opacity-[0.16] xl:block" />

      <div className="relative mx-auto max-w-[900px] text-center">
        <Tag accent="yellow" icon={<Sparkles size={12} />} className="mb-7">
          {t("landing.eyebrow")}
        </Tag>

        <h1 className="d-xl text-balance">
          {t("landing.title1")}
          <br />
          {t("landing.title2")} <span className="marker">{t("landing.title3")}</span>
        </h1>

        <p className="mx-auto mt-7 max-w-[600px] text-[17px] leading-relaxed text-ink-soft sm:text-[19px]">
          {t("landing.sub")}
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/daftar" size="lg" className="w-full sm:w-auto">
            {t("landing.ctaPrimary")}
            <ArrowRight size={17} />
          </ButtonLink>
          <ButtonLink href="#jalur" variant="outline" size="lg" className="w-full sm:w-auto">
            {t("landing.ctaSecondary")}
          </ButtonLink>
        </div>

        <p className="label-mono mt-5 text-ink-faint">{t("landing.noCard")}</p>
      </div>

      {/* the lesson card peeking up from the fold */}
      <div className="relative mx-auto mt-14 max-w-[560px] px-2">
        <ArrowCurve className="absolute -top-6 -left-16 hidden w-28 rotate-[8deg] text-ink opacity-30 lg:block" />
        <div className="paper-card relative overflow-hidden rounded-t-[16px] rounded-b-none border-b-0 p-6 pb-12 shadow-[0_-2px_60px_-30px_rgba(255,233,92,0.9)]">
          <div className="flex items-center justify-between border-b border-dashed border-edge pb-3">
            <span className="label-mono text-ink-faint">tahap 1 · hewan di sekitar</span>
            <span className="label-mono rounded-full bg-yellow px-2 py-0.5 text-forest">+20 xp</span>
          </div>

          <div className="mt-6 flex items-center gap-5">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-forest bg-mint text-forest">
              <Pictogram name="cat" className="h-12 w-12" />
            </span>
            <div className="text-left">
              <p className="font-display text-3xl font-extrabold tracking-[0.02em]">cat</p>
              <p className="mt-1 text-ink-soft">kucing · kucing</p>
              {/* Really speaks — a button that looks live but does nothing
                  is worse than no button at all. */}
              <button
                onClick={() => speak("cat")}
                className="label-mono mt-3 inline-flex items-center gap-1.5 rounded-full border border-edge px-2.5 py-1 text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                <Volume2 size={12} /> dengarkan
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {["dog", "cat", "cow", "fish"].map((w) => (
              <span
                key={w}
                className={`btn-key px-3 py-3 text-center text-[15px] font-medium ${
                  w === "cat" ? "bg-mint" : "bg-paper-2 text-ink"
                }`}
              >
                {w === "cat" && <Check size={14} className="mr-1 inline" />}
                {w}
              </span>
            ))}
          </div>
        </div>

        {/* fade the card into the page so it reads as a fold, not a cut */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper to-transparent" />
      </div>
    </section>
  );
}

/* ==========================================================================
   Two paths — deliberately NOT a card grid: two big sticky notes, offset
   vertically, with a drawn arrow crossing the cream gap between them.
   ========================================================================== */

function TwoPaths() {
  const t = useT();

  return (
    <section id="jalur" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-xl">
          <Tag accent="mint" className="mb-4">
            dua jalur
          </Tag>
          <h2 className="d-lg">
            {t("landing.pathTitle")}
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink-soft">
            {t("landing.pathSub")}
          </p>
        </div>

        <div className="relative mt-14 grid gap-14 md:grid-cols-2 md:gap-8">
          <ArrowCurve className="absolute top-1/2 left-1/2 hidden w-32 -translate-x-1/2 -translate-y-1/2 rotate-[172deg] text-ink opacity-25 md:block" />

          <PathNote
            href="/untuk-anak"
            accent="mint"
            rotate="-1.2"
            icon={<Baby size={22} strokeWidth={2} />}
            title={t("landing.kidsTitle")}
            desc={t("landing.kidsDesc")}
            points={[t("landing.kidsPoint1"), t("landing.kidsPoint2"), t("landing.kidsPoint3")]}
            pictos={["cat", "sun", "apple", "ball"]}
          />

          <PathNote
            href="/untuk-umkm"
            accent="teal"
            rotate="1"
            className="md:mt-16"
            icon={<Store size={22} strokeWidth={2} />}
            title={t("landing.umkmTitle")}
            desc={t("landing.umkmDesc")}
            points={[t("landing.umkmPoint1"), t("landing.umkmPoint2"), t("landing.umkmPoint3")]}
            pictos={["cup", "money", "bag", "phone"]}
          />
        </div>
      </div>
    </section>
  );
}

function PathNote({
  href,
  accent,
  rotate,
  icon,
  title,
  desc,
  points,
  pictos,
  className = "",
}: {
  href: string;
  accent: "mint" | "teal";
  rotate: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  points: string[];
  pictos: Array<Parameters<typeof Pictogram>[0]["name"]>;
  className?: string;
}) {
  const t = useT();

  return (
    <Sticky
      as="article"
      accent={accent}
      rotate={rotate}
      className={`card-lift p-7 sm:p-9 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg border border-forest bg-cream text-forest">
          {icon}
        </span>
        <h3 className="d-sm">{title}</h3>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-forest/80">{desc}</p>

      <ul className="mt-6 space-y-2.5">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-[15px]">
            <Check size={16} className="mt-1 shrink-0" strokeWidth={2.5} />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center gap-3 border-t border-dashed border-forest/30 pt-5">
        {pictos.slice(0, 3).map((p) => (
          <span key={p} className="grid h-11 w-11 place-items-center rounded-lg bg-cream/70">
            <Pictogram name={p} className="h-6 w-6" />
          </span>
        ))}
        <Link
          href={href}
          className="btn ml-auto border border-forest bg-cream px-4 py-2.5 text-sm text-forest"
        >
          {t("track.startCta")}
          <ArrowRight size={15} />
        </Link>
      </div>
    </Sticky>
  );
}

/* ==========================================================================
   How it works — three numbered beats joined by drawn arrows.
   ========================================================================== */

function HowItWorks() {
  const t = useT();

  const steps = [
    { n: "01", title: t("landing.how1Title"), desc: t("landing.how1Desc") },
    { n: "02", title: t("landing.how2Title"), desc: t("landing.how2Desc") },
    { n: "03", title: t("landing.how3Title"), desc: t("landing.how3Desc") },
  ];

  return (
    <section id="cara" className="border-y border-edge bg-paper-2 px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <h2 className="d-lg">
            {t("landing.howTitle").split(",")[0]},{" "}
            <span className="underline-scribble">{t("landing.howTitle").split(",")[1]?.trim()}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[17px] text-ink-soft">{t("landing.howSub")}</p>
        </div>

        <ol className="relative mx-auto mt-16 grid max-w-[980px] gap-12 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <li key={s.n} className="relative text-center md:text-left">
              {i < steps.length - 1 && (
                <>
                  <ArrowCurve className="absolute top-6 -right-14 hidden w-24 text-ink opacity-25 md:block" />
                  <ArrowDown className="absolute -bottom-11 left-1/2 w-8 -translate-x-1/2 text-ink opacity-25 md:hidden" />
                </>
              )}
              <span className="font-display text-[52px] leading-none font-extrabold tracking-[0.03em] text-ink/15">
                {s.n}
              </span>
              <h3 className="d-sm mt-2">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-ink-soft md:mx-0">
                {s.desc}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ==========================================================================
   Games — a torn ruled page. Cards sit in a staircase, not a flat row.
   ========================================================================== */

function GamesBand() {
  const t = useT();

  const games = [
    {
      title: t("landing.gameScramble"),
      desc: t("landing.gameScrambleDesc"),
      accent: "yellow" as const,
      href: "/main/word-scramble",
      preview: <ScramblePreview />,
      offset: "lg:mt-0",
    },
    {
      title: t("landing.gameMemory"),
      desc: t("landing.gameMemoryDesc"),
      accent: "blush" as const,
      href: "/main/memory-match",
      preview: <MemoryPreview />,
      offset: "lg:mt-10",
    },
    {
      title: t("landing.gamePicture"),
      desc: t("landing.gamePictureDesc"),
      accent: "teal" as const,
      href: "/main/tebak-gambar",
      preview: <PicturePreview />,
      offset: "lg:mt-20",
    },
  ];

  return (
    <section id="main" className="paper-ruled relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Tag accent="blush" className="mb-4">
              mini game
            </Tag>
            <h2 className="d-lg">{t("landing.gameTitle")}</h2>
          </div>
          <p className="max-w-sm text-[17px] leading-relaxed text-ink-soft">{t("landing.gameSub")}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {games.map((g, i) => (
            <article
              key={g.title}
              className={`paper-card card-lift group flex flex-col overflow-hidden ${g.offset}`}
            >
              <div
                className={`flex h-40 items-center justify-center border-b border-edge ${
                  g.accent === "yellow" ? "bg-yellow" : g.accent === "blush" ? "bg-blush" : "bg-teal"
                } text-forest`}
              >
                {g.preview}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="label-mono text-ink-faint">game 0{i + 1}</span>
                <h3 className="d-sm mt-2">{g.title}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink-soft">{g.desc}</p>
                <ButtonLink href={g.href} variant="outline" size="sm" className="mt-5 self-start">
                  {t("game.play")}
                  <ArrowRight size={14} />
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScramblePreview() {
  return (
    <div className="flex gap-1.5">
      {["c", "a", "t"].map((c, i) => (
        <span
          key={i}
          className="grid h-12 w-11 place-items-center rounded-lg border border-forest bg-cream font-display text-xl font-extrabold"
          style={{ transform: `rotate(${[-5, 3, -2][i]}deg)` }}
        >
          {c}
        </span>
      ))}
      <span className="grid h-12 w-11 place-items-center rounded-lg border border-dashed border-forest/50" />
    </div>
  );
}

function MemoryPreview() {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="grid h-11 w-11 place-items-center rounded-lg border border-forest bg-cream"
        >
          {i === 1 ? (
            <Pictogram name="fish" className="h-6 w-6" />
          ) : i === 4 ? (
            <span className="text-xs font-semibold">fish</span>
          ) : (
            <span className="text-forest/25">
              <StarBurst className="h-4 w-4" />
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function PicturePreview() {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-20 w-20 place-items-center rounded-xl border border-forest bg-cream">
        <Pictogram name="flower" className="h-11 w-11" />
      </span>
      <div className="space-y-1.5">
        {["tree", "flower", "star"].map((w) => (
          <span
            key={w}
            className={`block rounded-md border border-forest px-3 py-1.5 text-xs font-medium ${
              w === "flower" ? "bg-cream" : "bg-cream/40"
            }`}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   Gamification — the one loud full-bleed band, terracotta with ruled lines,
   echoing the orange section of the reference design.
   ========================================================================== */

function GamifyBand() {
  const t = useT();

  const items: Array<{ k: [StringKey, StringKey]; icon: React.ReactNode; accent: "yellow" | "mint" | "teal" | "blush"; rot: string }> = [
    { k: ["landing.gamifyXp", "landing.gamifyXpDesc"], icon: <Star size={20} />, accent: "yellow", rot: "-2" },
    { k: ["landing.gamifyStreak", "landing.gamifyStreakDesc"], icon: <Flame size={20} />, accent: "mint", rot: "1.4" },
    { k: ["landing.gamifyBadge", "landing.gamifyBadgeDesc"], icon: <Trophy size={20} />, accent: "teal", rot: "-1" },
    { k: ["landing.gamifyLevel", "landing.gamifyLevelDesc"], icon: <GraduationCap size={20} />, accent: "blush", rot: "2" },
  ];

  return (
    <section className="relative overflow-hidden bg-terracotta px-5 py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0 35px, rgba(252,250,245,0.55) 35px 36px)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center text-cream">
          <h2 className="d-lg">{t("landing.gamifyTitle")}</h2>
          <p className="mx-auto mt-4 max-w-lg text-[17px] leading-relaxed text-cream/85">
            {t("landing.gamifySub")}
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <Sticky
              key={it.k[0]}
              accent={it.accent}
              rotate={it.rot}
              className="card-lift p-6"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-forest bg-cream">
                {it.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold">{t(it.k[0])}</h3>
              <p className="mt-2 text-sm leading-relaxed text-forest/80">{t(it.k[1])}</p>
            </Sticky>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Testimonial — a single pull quote, no avatar grid, no carousel.
   ========================================================================== */

function Testimonial() {
  const t = useT();

  return (
    <section className="relative px-5 py-24 sm:py-32">
      <div className="relative mx-auto max-w-[820px] text-center">
        <CircleMark className="absolute -top-6 left-1/2 hidden w-[520px] -translate-x-1/2 text-ink opacity-[0.13] lg:block" />
        <Squiggle className="mx-auto mb-8 w-24 text-ink opacity-30" />
        <blockquote className="d-md text-balance">&ldquo;{t("landing.quoteText")}&rdquo;</blockquote>
        <div className="mt-8">
          <p className="font-semibold">{t("landing.quoteName")}</p>
          <p className="label-mono mt-1 text-ink-faint">{t("landing.quoteRole")}</p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   FAQ — mono "Q:" prefixes and dashed rules, as in the reference.
   ========================================================================== */

function Faq() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(0);

  const rows: Array<[StringKey, StringKey]> = [
    ["landing.faq1Q", "landing.faq1A"],
    ["landing.faq2Q", "landing.faq2A"],
    ["landing.faq3Q", "landing.faq3A"],
    ["landing.faq4Q", "landing.faq4A"],
    ["landing.faq5Q", "landing.faq5A"],
    ["landing.faq6Q", "landing.faq6A"],
  ];

  return (
    <section id="tanya" className="border-y border-edge bg-paper-2 px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-[880px]">
        <h2 className="d-lg mb-12 text-center">{t("landing.faqTitle")}</h2>

        <ul>
          {rows.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <li key={q} className="border-b border-ink/25 last:border-b-0">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                >
                  <span className="flex gap-3">
                    <span className="label-mono mt-1.5 shrink-0 text-ink-faint">Q:</span>
                    <span className="text-[17px] font-semibold">{t(q)}</span>
                  </span>
                  <span className="mt-1 shrink-0 text-ink-soft">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <p className="anim-rise ml-9 max-w-[62ch] pb-7 text-[15px] leading-relaxed text-ink-soft">
                    {t(a)}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ==========================================================================
   Final CTA
   ========================================================================== */

function FinalCta() {
  const t = useT();

  return (
    <section className="px-5 py-24 sm:py-28">
      <div className="mx-auto max-w-[1000px]">
        <div className="relative overflow-hidden rounded-[16px] border border-forest bg-teal px-7 py-12 text-forest sm:px-14 sm:py-16">
          <TrophySketch className="pointer-events-none absolute -right-6 -bottom-6 hidden w-56 text-forest opacity-20 sm:block" />
          <div className="relative max-w-lg">
            <h2 className="d-md">{t("landing.finalTitle")}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-forest/80">{t("landing.finalSub")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href="/daftar"
                size="lg"
                className="!bg-forest !text-cream w-full sm:w-auto"
              >
                {t("landing.ctaPrimary")}
                <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink
                href="/masuk"
                size="lg"
                className="w-full border border-forest bg-cream text-forest sm:w-auto"
              >
                {t("nav.signIn")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
