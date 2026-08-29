"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Check, Flame, X } from "lucide-react";
import { GameShell, GameStat, GameFinish } from "@/components/learn/GameShell";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { Pictogram } from "@/components/doodles/Pictogram";
import { GAME_META, lookupWord } from "@/lib/data/games";
import { useGameSession } from "@/lib/useGameSession";
import { useLang, useT } from "@/lib/providers";
import { cn, hashString, seededShuffle, speak } from "@/lib/utils";

const ROUNDS = 8;

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton rows={3} />}>
      <GuessThePicture />
    </Suspense>
  );
}

function GuessThePicture() {
  const t = useT();
  const { lang } = useLang();
  const { words, exitHref, best, finish } = useGameSession("tebak-gambar");

  const [replay, setReplay] = useState(0);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [over, setOver] = useState(false);

  /** Only words that actually have a drawing can be guessed from a picture. */
  const pool = useMemo(
    () => words.map(lookupWord).filter((w) => w.picto),
    [words],
  );

  const rounds = useMemo(() => {
    const total = Math.min(ROUNDS, Math.max(pool.length, 1) * 2);
    const base = hashString(pool.map((w) => w.en).join()) + replay * 40503;
    const order = seededShuffle(pool, base);
    return Array.from({ length: total }, (_, i) => {
      const answer = order[i % order.length];
      const distractors = seededShuffle(
        pool.filter((w) => w.en !== answer.en),
        base + i * 7717,
      ).slice(0, 3);
      return {
        answer,
        options: seededShuffle([answer, ...distractors].slice(0, 4), base + i * 991),
      };
    });
  }, [pool, replay]);

  const current = rounds[round];

  function choose(word: string) {
    if (picked || !current) return;
    setPicked(word);

    const right = word === current.answer.en;
    if (right) {
      speak(word);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      scoreRef.current += 25 + nextStreak * 5;
      setScore(scoreRef.current);
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      if (round === rounds.length - 1) {
        finish(scoreRef.current);
        setOver(true);
      } else {
        setRound((r) => r + 1);
        setPicked(null);
      }
    }, 850);
  }

  function restart() {
    setRound(0);
    setPicked(null);
    scoreRef.current = 0;
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setOver(false);
    setReplay((r) => r + 1);
  }

  if (over || !current) {
    return (
      <GameFinish
        score={score}
        best={Math.max(best, score)}
        xp={10}
        onReplay={restart}
        exitHref={exitHref}
        extra={
          <div className="anim-rise paper-card mt-3 flex items-center justify-center gap-2 p-3">
            <Flame size={16} className="text-terracotta" />
            <span className="text-sm font-semibold">
              {bestStreak} {t("learn.streakDays").split(" ")[0]}
            </span>
          </div>
        }
      />
    );
  }

  return (
    <GameShell
      title={GAME_META["tebak-gambar"].title[lang]}
      accent="teal"
      exitHref={exitHref}
      stats={
        <>
          <GameStat label={t("game.round")} value={`${round + 1}/${rounds.length}`} />
          <GameStat label={t("game.score")} value={score} />
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center py-6">
        <p className="label-mono text-center text-ink-faint">{t("game.pictureHint")}</p>

        <div key={round} className="anim-pop mt-6 flex justify-center">
          <span className="grid h-48 w-48 place-items-center rounded-2xl border-2 border-forest bg-mint text-forest sm:h-56 sm:w-56">
            <Pictogram name={current.answer.picto!} className="h-32 w-32 sm:h-36 sm:w-36" />
          </span>
        </div>

        {streak >= 2 && (
          <p className="anim-pop mt-5 flex items-center justify-center gap-1.5 text-sm font-semibold text-terracotta">
            <Flame size={15} /> {streak}x
          </p>
        )}

        <div className="mt-8 grid grid-cols-2 gap-3">
          {current.options.map((o) => {
            const isAnswer = o.en === current.answer.en;
            const state = !picked ? "idle" : isAnswer ? "right" : picked === o.en ? "wrong" : "idle";
            return (
              <button
                key={o.en}
                onClick={() => choose(o.en)}
                disabled={Boolean(picked)}
                className={cn(
                  "btn-key flex items-center justify-center gap-2 px-3 py-4 text-[16px] font-medium",
                  state === "right" && "bg-mint",
                  state === "wrong" && "bg-blush",
                  state === "idle" && "bg-paper-2 text-ink",
                )}
              >
                {state === "right" && <Check size={16} strokeWidth={3} />}
                {state === "wrong" && <X size={16} strokeWidth={3} />}
                {o.en}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
