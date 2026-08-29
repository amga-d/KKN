"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check, Lightbulb, Volume2 } from "lucide-react";
import { PlayerShell, PlayerFooter } from "@/components/learn/PlayerShell";
import { Button, ButtonLink } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { StarBurst, Squiggle } from "@/components/doodles/Sketches";
import { findItem } from "@/lib/data/curriculum";
import { useItemOverride } from "@/lib/useCurriculum";
import { useLang, useProfile, useT } from "@/lib/providers";
import { speak } from "@/lib/utils";

export default function LessonPage() {
  const params = useParams<{ id: string }>();
  const t = useT();
  const { lang } = useLang();
  const { completeItem } = useProfile();

  const entry = findItem(params.id);
  const override = useItemOverride(params.id);
  const cards = entry?.item.cards ?? [];
  const xp = override?.xp ?? entry?.item.xp ?? 0;

  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!entry || cards.length === 0) return <NotFound />;

  const card = cards[index];
  const isLast = index === cards.length - 1;

  function next() {
    if (isLast) {
      completeItem(entry!.item.id, xp);
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (finished) {
    return (
      <FinishScreen
        words={cards.length}
        xp={xp}
        stageTitle={entry.stage.title[lang]}
      />
    );
  }

  return (
    <PlayerShell progress={(index + 1) / cards.length} exitHref="/belajar">
      <div className="flex flex-1 flex-col justify-center py-6">
        <p className="label-mono text-center text-ink-faint">
          {t("lesson.newWord")} {index + 1}/{cards.length}
        </p>

        <div key={card.en} className="anim-pop mt-6">
          {/* the word itself */}
          <div className="paper-card flex flex-col items-center p-7 text-center">
            {card.picto ? (
              <span className="grid h-28 w-28 place-items-center rounded-2xl border border-forest bg-mint text-forest">
                <Pictogram name={card.picto} className="h-16 w-16" />
              </span>
            ) : (
              <Squiggle className="w-24 text-ink opacity-30" />
            )}

            <h1 className="d-md mt-6 break-words">{card.en}</h1>

            <button
              onClick={() => speak(card.en)}
              className="btn btn-outline mt-4 gap-2 px-4 py-2 text-sm"
            >
              <Volume2 size={16} />
              {t("lesson.listen")}
            </button>
          </div>

          {/* meaning */}
          <div className="mt-4 rounded-xl border border-dashed border-edge p-5">
            <p className="label-mono text-ink-faint">{t("lesson.meaning")}</p>
            <p className="mt-1.5 text-xl font-semibold">{card.meaning[lang]}</p>
          </div>

          {/* example */}
          <div className="mt-4 rounded-xl bg-paper-2 p-5">
            <p className="label-mono text-ink-faint">{t("lesson.example")}</p>
            <p className="mt-2 text-[17px] leading-relaxed font-medium">
              &ldquo;{card.exampleEn}&rdquo;
            </p>
            <p className="mt-1.5 text-[15px] text-ink-soft">{card.exampleMeaning[lang]}</p>
            <button
              onClick={() => speak(card.exampleEn)}
              className="label-mono mt-3 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
            >
              <Volume2 size={13} /> {t("lesson.listen")}
            </button>
          </div>

          {card.tip && (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-forest bg-yellow p-4 text-forest">
              <Lightbulb size={18} className="mt-0.5 shrink-0" />
              <div>
                <p className="label-mono opacity-70">{t("lesson.tip")}</p>
                <p className="mt-1 text-sm leading-relaxed">{card.tip[lang]}</p>
              </div>
            </div>
          )}
        </div>

        {/* dot pager */}
        <div className="mt-7 flex justify-center gap-1.5" aria-hidden="true">
          {cards.map((c, i) => (
            <span
              key={c.en}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-ink" : i < index ? "w-1.5 bg-ink/50" : "w-1.5 bg-edge"
              }`}
            />
          ))}
        </div>
      </div>

      <PlayerFooter>
        <Button size="lg" full onClick={next}>
          {isLast ? t("common.done") : t("common.next")}
          <ArrowRight size={17} />
        </Button>
      </PlayerFooter>
    </PlayerShell>
  );
}

/* ------------------------------------------------------------------ */

function FinishScreen({
  words,
  xp,
  stageTitle,
}: {
  words: number;
  xp: number;
  stageTitle: string;
}) {
  const t = useT();

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <StarBurst className="absolute top-[20%] left-[14%] w-9 text-ink opacity-25" />
      <StarBurst className="absolute right-[16%] bottom-[26%] w-6 text-ink opacity-20" />

      <span className="anim-pop grid h-24 w-24 place-items-center rounded-full border-2 border-forest bg-mint text-forest">
        <Check size={44} strokeWidth={3} />
      </span>

      <h1 className="d-lg anim-rise mt-8">{t("lesson.finishTitle")}</h1>
      <p className="anim-rise mt-3 text-[17px] text-ink-soft">{t("lesson.finishSub")}</p>
      <p className="label-mono anim-rise mt-2 text-ink-faint">{stageTitle}</p>

      <div className="anim-rise mt-9 grid w-full max-w-sm grid-cols-2 gap-3">
        <div className="rounded-xl border border-forest bg-yellow p-4 text-forest">
          <p className="font-display text-3xl font-extrabold">+{xp}</p>
          <p className="label-mono mt-1 opacity-70">{t("common.xp")}</p>
        </div>
        <div className="rounded-xl border border-forest bg-teal p-4 text-forest">
          <p className="font-display text-3xl font-extrabold">{words}</p>
          <p className="label-mono mt-1 opacity-70">{t("lesson.wordsLearned")}</p>
        </div>
      </div>

      <ButtonLink href="/belajar" size="lg" className="anim-rise mt-9 w-full max-w-sm">
        {t("lesson.backToPath")}
        <ArrowRight size={17} />
      </ButtonLink>
    </div>
  );
}

function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-5 text-center">
      <div>
        <p className="d-sm">Materi tidak ditemukan.</p>
        <Link href="/belajar" className="btn btn-outline mt-6 px-5 py-3">
          Kembali ke jalur
        </Link>
      </div>
    </div>
  );
}
