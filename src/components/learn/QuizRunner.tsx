"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, RotateCcw, Volume2, X } from "lucide-react";
import { PlayerShell, PlayerFooter } from "@/components/learn/PlayerShell";
import { Button } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import type { Question } from "@/lib/data/curriculum";
import { useLang, useT } from "@/lib/providers";
import { cn, hashString, seededShuffle, speak } from "@/lib/utils";

export interface QuizResult {
  correct: number;
  total: number;
  seconds: number;
  ranOutOfHearts: boolean;
}

const START_HEARTS = 3;

export function QuizRunner({
  questions,
  exitHref,
  useHearts = true,
  onFinish,
}: {
  questions: Question[];
  exitHref: string;
  useHearts?: boolean;
  onFinish: (result: QuizResult) => void;
}) {
  const t = useT();
  const { lang } = useLang();

  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(START_HEARTS);
  const [correctCount, setCorrectCount] = useState(0);
  const [choice, setChoice] = useState<string | number | null>(null);
  const [tiles, setTiles] = useState<string[]>([]);
  const [verdict, setVerdict] = useState<"none" | "right" | "wrong">("none");
  const startedAt = useRef(0);

  // Clock starts on mount rather than during render, so the render stays pure.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const q = questions[index];

  // Tile order is fixed per question: seeded off the answer text so React is
  // free to recompute this memo without the tiles jumping around mid-answer.
  const tilePool = useMemo(
    () => (q.type === "build" ? seededShuffle(q.tiles, hashString(q.answer) + index) : []),
    [q, index],
  );

  const answered = verdict !== "none";
  const canCheck =
    q.type === "build" ? tiles.length === q.tiles.length : choice !== null;

  function check() {
    let right = false;
    if (q.type === "picture") right = choice === q.answer;
    else if (q.type === "translate") right = choice === q.answer;
    else if (q.type === "listen") right = choice === q.answer;
    else right = tiles.join(" ") === q.answer;

    setVerdict(right ? "right" : "wrong");
    if (right) setCorrectCount((c) => c + 1);
    else if (useHearts) setHearts((h) => h - 1);
  }

  function next() {
    const outOfHearts = useHearts && hearts <= 0;
    if (outOfHearts) {
      onFinish({
        correct: correctCount,
        total: questions.length,
        seconds: Math.round((Date.now() - startedAt.current) / 1000),
        ranOutOfHearts: true,
      });
      return;
    }
    if (index === questions.length - 1) {
      onFinish({
        correct: correctCount,
        total: questions.length,
        seconds: Math.round((Date.now() - startedAt.current) / 1000),
        ranOutOfHearts: false,
      });
      return;
    }
    setIndex((i) => i + 1);
    setChoice(null);
    setTiles([]);
    setVerdict("none");
  }

  const prompt =
    q.type === "picture"
      ? t("quiz.choosePicture")
      : q.type === "translate"
        ? t("quiz.chooseTranslation")
        : q.type === "listen"
          ? t("quiz.listenChoose")
          : t("quiz.buildSentence");

  const correctLabel =
    q.type === "translate"
      ? q.options[q.answer][lang]
      : q.type === "build"
        ? q.answer
        : q.answer;

  return (
    <PlayerShell
      progress={(index + (answered ? 1 : 0)) / questions.length}
      hearts={useHearts ? Math.max(hearts, 0) : undefined}
      exitHref={exitHref}
      footer={
        <PlayerFooter tone={verdict === "right" ? "correct" : verdict === "wrong" ? "wrong" : "neutral"}>
          {answered ? (
            <>
              <span className="flex min-w-0 flex-1 items-start gap-3 text-forest">
                <span
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest",
                    verdict === "right" ? "bg-cream" : "bg-cream",
                  )}
                >
                  {verdict === "right" ? (
                    <Check size={18} strokeWidth={3} />
                  ) : (
                    <X size={18} strokeWidth={3} />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold">
                    {verdict === "right" ? t("common.correct") : t("common.wrong")}
                  </span>
                  {verdict === "wrong" && (
                    <span className="mt-0.5 block truncate text-sm">
                      {t("quiz.answerWas")} <strong>{correctLabel}</strong>
                    </span>
                  )}
                </span>
              </span>
              <Button
                size="lg"
                onClick={next}
                className="!bg-forest !text-cream shrink-0 px-8"
              >
                {t("common.continue")}
              </Button>
            </>
          ) : (
            <Button size="lg" full onClick={check} disabled={!canCheck}>
              {t("common.check")}
            </Button>
          )}
        </PlayerFooter>
      }
    >
      <div className="flex flex-1 flex-col py-6">
        <h1 className="d-sm text-balance">{prompt}</h1>

        <div key={index} className="anim-rise mt-8 flex-1">
          {q.type === "picture" && (
            <>
              <div className="mx-auto grid h-44 w-44 place-items-center rounded-2xl border border-forest bg-mint text-forest">
                <Pictogram name={q.picto} className="h-28 w-28" />
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {q.options.map((o) => (
                  <OptionKey
                    key={o}
                    selected={choice === o}
                    disabled={answered}
                    state={answered ? (o === q.answer ? "right" : choice === o ? "wrong" : "idle") : "idle"}
                    onClick={() => setChoice(o)}
                  >
                    {o}
                  </OptionKey>
                ))}
              </div>
            </>
          )}

          {q.type === "translate" && (
            <>
              <div className="paper-card flex items-center justify-between gap-4 p-6">
                <p className="font-display text-3xl font-extrabold tracking-[0.02em] break-words">
                  {q.en}
                </p>
                <button
                  onClick={() => speak(q.en)}
                  aria-label={t("lesson.listen")}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-edge text-ink-soft"
                >
                  <Volume2 size={19} />
                </button>
              </div>
              <div className="mt-6 space-y-3">
                {q.options.map((o, i) => (
                  <OptionKey
                    key={o[lang]}
                    selected={choice === i}
                    disabled={answered}
                    state={answered ? (i === q.answer ? "right" : choice === i ? "wrong" : "idle") : "idle"}
                    onClick={() => setChoice(i)}
                    align="left"
                  >
                    {o[lang]}
                  </OptionKey>
                ))}
              </div>
            </>
          )}

          {q.type === "listen" && (
            <>
              <div className="flex justify-center">
                <button
                  onClick={() => speak(q.en)}
                  className="grid h-28 w-28 place-items-center rounded-full border-2 border-forest bg-yellow text-forest transition-transform active:scale-95"
                  aria-label={t("lesson.listen")}
                >
                  <Volume2 size={44} />
                </button>
              </div>
              <p className="label-mono mt-4 text-center text-ink-faint">{t("lesson.listen")}</p>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {q.options.map((p) => (
                  <button
                    key={p}
                    onClick={() => !answered && setChoice(p)}
                    disabled={answered}
                    className={cn(
                      "btn-key grid place-items-center py-6",
                      answered && p === q.answer && "bg-mint",
                      answered && choice === p && p !== q.answer && "bg-blush",
                      !answered && choice === p && "bg-yellow",
                      !answered && choice !== p && "bg-paper-2 text-ink",
                    )}
                  >
                    <Pictogram name={p} className="h-14 w-14" />
                  </button>
                ))}
              </div>
            </>
          )}

          {q.type === "build" && (
            <>
              <div className="paper-card p-5">
                <p className="label-mono text-ink-faint">{t("quiz.typeAnswer")}</p>
                <p className="mt-2 text-xl font-semibold">{q.meaning[lang]}</p>
              </div>

              {/* answer line — dashed rules like a workbook */}
              <div className="mt-6 min-h-[104px] rounded-xl border border-dashed border-edge p-4">
                <div className="flex flex-wrap gap-2">
                  {tiles.map((tile, i) => (
                    <button
                      key={`${tile}-${i}`}
                      disabled={answered}
                      onClick={() => setTiles((prev) => prev.filter((_, j) => j !== i))}
                      className="btn-key bg-yellow px-3.5 py-2.5 text-[15px] font-medium"
                    >
                      {tile}
                    </button>
                  ))}
                  {tiles.length === 0 && (
                    <span className="text-sm text-ink-faint">{t("game.scrambleHint")}</span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {tilePool.map((tile, i) => {
                  const used =
                    tiles.filter((x) => x === tile).length >
                    tilePool.slice(0, i).filter((x) => x === tile).length;
                  return (
                    <button
                      key={`${tile}-${i}`}
                      disabled={used || answered}
                      onClick={() => setTiles((prev) => [...prev, tile])}
                      className={cn(
                        "btn-key px-3.5 py-2.5 text-[15px] font-medium",
                        used ? "border-dashed opacity-30 shadow-none" : "bg-paper-2 text-ink",
                      )}
                    >
                      {tile}
                    </button>
                  );
                })}
              </div>

              {tiles.length > 0 && !answered && (
                <button
                  onClick={() => setTiles([])}
                  className="label-mono mt-5 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
                >
                  <RotateCcw size={13} /> {t("game.scrambleClear")}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </PlayerShell>
  );
}

function OptionKey({
  children,
  selected,
  disabled,
  state,
  onClick,
  align = "center",
}: {
  children: React.ReactNode;
  selected: boolean;
  disabled: boolean;
  state: "idle" | "right" | "wrong";
  onClick: () => void;
  align?: "center" | "left";
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "btn-key px-4 py-4 text-[16px] font-medium",
        align === "left" ? "text-left" : "text-center",
        state === "right" && "bg-mint",
        state === "wrong" && "bg-blush",
        state === "idle" && selected && "bg-yellow",
        state === "idle" && !selected && "bg-paper-2 text-ink",
      )}
    >
      {children}
    </button>
  );
}
