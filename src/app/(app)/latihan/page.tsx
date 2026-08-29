"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw, Sparkles, Volume2, X } from "lucide-react";
import { Button, ButtonLink, ProgressBar } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { Squiggle, StarBurst } from "@/components/doodles/Sketches";
import { GLOSSARY, type GlossaryEntry } from "@/lib/data/glossary";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn, hashString, seededShuffle, speak } from "@/lib/utils";

const SIZES = [10, 20, 40];

export default function PracticePage() {
  const t = useT();
  const { lang } = useLang();
  const { profile, completeItem } = useProfile();

  const [size, setSize] = useState(10);
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);

  /** Only words from lessons the learner has actually finished. */
  const pool = useMemo(
    () =>
      GLOSSARY.filter(
        (e) => e.track === profile.track && profile.completed.includes(e.lessonId),
      ),
    [profile.track, profile.completed],
  );

  /** Offer only distinct deck sizes — with a small pool, 10/20/40 would all
   *  collapse to the same number and render as duplicate buttons. */
  const options = useMemo(
    () => [...new Set(SIZES.map((s) => Math.min(s, pool.length)))].filter((n) => n > 0),
    [pool.length],
  );

  const effectiveSize = Math.min(size, pool.length);

  const deck = useMemo(
    () =>
      seededShuffle(pool, hashString(pool.map((p) => p.en).join()) + round).slice(
        0,
        effectiveSize,
      ),
    [pool, effectiveSize, round],
  );

  if (pool.length === 0) {
    return (
      <div className="mx-auto max-w-[560px] px-4 pt-6 pb-16 sm:px-6">
        <Header />
        <div className="mt-10 rounded-xl border border-dashed border-edge p-10 text-center">
          <Sparkles size={30} className="mx-auto text-ink-faint" />
          <p className="mt-4 text-[17px] font-semibold">{t("latihan.noWords")}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t("latihan.noWordsHint")}</p>
          <ButtonLink href="/belajar" className="mt-6">
            {t("learn.startLesson")}
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (!running) {
    return (
      <div className="mx-auto max-w-[560px] px-4 pt-6 pb-16 sm:px-6">
        <Header />

        <div className="paper-card mt-8 p-6">
          <p className="label-mono text-ink-faint">{t("latihan.deckSize")}</p>
          <div className="mt-3 flex gap-2">
            {options.map((n) => (
              <button
                key={n}
                onClick={() => setSize(n)}
                aria-pressed={effectiveSize === n}
                className={cn(
                  "h-12 flex-1 rounded-md border text-[15px] font-semibold transition-colors",
                  effectiveSize === n
                    ? "border-forest bg-yellow text-forest"
                    : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {n}
              </button>
            ))}
          </div>

          <p className="mt-4 border-t border-dashed border-edge pt-4 text-sm text-ink-soft">
            {pool.length} {t("kamus.entries")} · {profile.track === "kids" ? t("ob.kid") : t("ob.umkm")}
          </p>

          <Button size="lg" full className="mt-5" onClick={() => setRunning(true)}>
            {t("latihan.start")}
            <ArrowRight size={17} />
          </Button>
        </div>

        <Link
          href="/kamus"
          className="label-mono mt-6 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
        >
          {t("nav.dictionary")} <ArrowRight size={13} />
        </Link>
      </div>
    );
  }

  return (
    <Session
      key={round}
      deck={deck}
      lang={lang}
      onFinish={(known) => {
        completeItem(`review-${Date.now()}`, Math.max(5, known * 2));
        setRunning(false);
        setRound((r) => r + 1);
      }}
      onQuit={() => setRunning(false)}
    />
  );
}

function Header() {
  const t = useT();
  return (
    <header>
      <h1 className="d-md">{t("latihan.title")}</h1>
      <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{t("latihan.sub")}</p>
      <Squiggle className="mt-5 w-20 text-ink opacity-30" />
    </header>
  );
}

/* ==========================================================================
   One review session
   ========================================================================== */

function Session({
  deck,
  lang,
  onFinish,
  onQuit,
}: {
  deck: GlossaryEntry[];
  lang: "id" | "jv";
  onFinish: (known: number) => void;
  onQuit: () => void;
}) {
  const t = useT();

  const [queue, setQueue] = useState<GlossaryEntry[]>(deck);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(0);
  const [known, setKnown] = useState(0);
  const [done, setDone] = useState(false);

  const card = queue[0];
  const total = deck.length;

  function answer(remembered: boolean) {
    const rest = queue.slice(1);
    // A card you did not know goes back to the end of the pile, the way a
    // paper flashcard deck actually works.
    const next = remembered ? rest : [...rest, queue[0]];

    setSeen((s) => s + 1);
    if (remembered) setKnown((k) => k + 1);
    setFlipped(false);

    if (next.length === 0) {
      setDone(true);
      onFinish(remembered ? known + 1 : known);
    } else {
      setQueue(next);
    }
  }

  if (done) {
    return (
      <div className="relative mx-auto grid min-h-[70dvh] max-w-[560px] place-items-center px-4 text-center">
        <StarBurst className="absolute top-4 left-6 w-8 text-ink opacity-20" />
        <div className="w-full">
          <span className="anim-pop mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-forest bg-mint text-forest">
            <Check size={38} strokeWidth={3} />
          </span>
          <h1 className="d-md anim-rise mt-7">{t("latihan.sessionDone")}</h1>

          <div className="anim-rise mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-forest bg-yellow p-4 text-forest">
              <p className="font-display text-3xl font-extrabold">{seen}</p>
              <p className="label-mono mt-1 opacity-70">{t("latihan.reviewed")}</p>
            </div>
            <div className="rounded-xl border border-forest bg-teal p-4 text-forest">
              <p className="font-display text-3xl font-extrabold">{known}</p>
              <p className="label-mono mt-1 opacity-70">{t("latihan.remembered")}</p>
            </div>
          </div>

          <div className="anim-rise mt-8 grid gap-2">
            <Button size="lg" full onClick={onQuit}>
              <RotateCcw size={16} />
              {t("latihan.again")}
            </Button>
            <ButtonLink href="/belajar" variant="outline" size="lg" full>
              {t("lesson.backToPath")}
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[78dvh] max-w-[560px] flex-col px-4 pt-6 pb-8 sm:px-6">
      {/* progress */}
      <div className="flex items-center gap-4">
        <button
          onClick={onQuit}
          aria-label={t("common.close")}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-paper-2 hover:text-ink"
        >
          <X size={20} />
        </button>
        <ProgressBar value={known} max={total} tone="yellow" className="flex-1" />
        <span className="label-mono shrink-0 text-ink-faint">
          {known}/{total}
        </span>
      </div>

      {/* card */}
      <div className="flex flex-1 flex-col justify-center py-8">
        <button
          onClick={() => setFlipped((f) => !f)}
          className="paper-card relative flex min-h-[280px] w-full flex-col items-center justify-center gap-4 p-8 text-center transition-transform active:scale-[0.99]"
          aria-live="polite"
        >
          <span className="label-mono absolute top-4 left-5 text-ink-faint">
            {t("latihan.card")} {seen + 1}
          </span>

          {!flipped ? (
            <>
              {card.picto && (
                <span className="grid h-24 w-24 place-items-center rounded-2xl border border-forest bg-mint text-forest">
                  <Pictogram name={card.picto} className="h-14 w-14" />
                </span>
              )}
              <p className="d-md break-words">{card.en}</p>
              <p className="label-mono text-ink-faint">{t("latihan.flip")}</p>
            </>
          ) : (
            <div className="anim-pop">
              <p className="d-sm">{card.meaning[lang]}</p>
              <div className="mt-5 rounded-lg bg-paper-2 p-4 text-left">
                <p className="label-mono text-ink-faint">{t("lesson.example")}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed font-medium">
                  &ldquo;{card.exampleEn}&rdquo;
                </p>
                <p className="mt-1 text-sm text-ink-soft">{card.exampleMeaning[lang]}</p>
              </div>
            </div>
          )}
        </button>

        <button
          onClick={() => speak(card.en)}
          className="label-mono mx-auto mt-4 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
        >
          <Volume2 size={13} /> {t("lesson.listen")}
        </button>
      </div>

      {/* answers */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => answer(false)}
          className="btn-key bg-blush px-4 py-4 text-[15px] font-semibold"
        >
          <X size={16} className="mr-1.5 inline" />
          {t("latihan.didntKnow")}
        </button>
        <button
          onClick={() => answer(true)}
          className="btn-key bg-mint px-4 py-4 text-[15px] font-semibold"
        >
          <Check size={16} className="mr-1.5 inline" strokeWidth={3} />
          {t("latihan.knew")}
        </button>
      </div>
    </div>
  );
}
