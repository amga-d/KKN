"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { Delete, Volume2 } from "lucide-react";
import { GameShell, GameStat, GameFinish } from "@/components/learn/GameShell";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { PlayerFooter } from "@/components/learn/PlayerShell";
import { Button } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { GAME_META, lookupWord } from "@/lib/data/games";
import { useGameSession } from "@/lib/useGameSession";
import { useLang, useT } from "@/lib/providers";
import { cn, hashString, seededShuffle, speak } from "@/lib/utils";

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton rows={3} />}>
      <WordScramble />
    </Suspense>
  );
}

function WordScramble() {
  const t = useT();
  const { lang } = useLang();
  const { words, exitHref, best, finish } = useGameSession("word-scramble");

  const [round, setRound] = useState(0);
  const [built, setBuilt] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [over, setOver] = useState(false);
  const [replay, setReplay] = useState(0);

  const list = useMemo(
    () => seededShuffle(words, hashString(words.join()) + replay).slice(0, 6),
    [words, replay],
  );
  const word = lookupWord(list[round] ?? list[0] ?? "cat");

  /** Scrambled once per round, and never in the original order. */
  const letters = useMemo(() => {
    const chars = word.en.replace(/\s/g, "").split("");
    if (chars.length < 2) return chars;
    const base = hashString(word.en) + replay * 7919;
    let out = seededShuffle(chars, base);
    for (let i = 1; i < 8 && out.join("") === chars.join(""); i++) {
      out = seededShuffle(chars, base + i * 104729);
    }
    return out;
  }, [word.en, replay]);

  const timerOn = !over;
  useEffect(() => {
    if (!timerOn) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerOn]);

  const guess = built.map((i) => letters[i]).join("");
  const complete = built.length === letters.length;

  function submit() {
    if (guess === word.en.replace(/\s/g, "")) {
      const gained = 20 + Math.max(0, 10 - Math.floor(seconds / 4));
      const nextScore = score + gained;
      setScore(nextScore);
      speak(word.en);
      if (round === list.length - 1) {
        finish(nextScore);
        setOver(true);
      } else {
        setRound((r) => r + 1);
        setBuilt([]);
      }
    } else {
      setWrong(true);
      setTimeout(() => {
        setWrong(false);
        setBuilt([]);
      }, 500);
    }
  }

  function restart() {
    setRound(0);
    setBuilt([]);
    setScore(0);
    setSeconds(0);
    setOver(false);
    setReplay((r) => r + 1);
  }

  if (over) {
    return (
      <GameFinish
        score={score}
        best={Math.max(best, score)}
        xp={10}
        onReplay={restart}
        exitHref={exitHref}
      />
    );
  }

  return (
    <GameShell
      title={GAME_META["word-scramble"].title[lang]}
      accent="yellow"
      exitHref={exitHref}
      stats={
        <>
          <GameStat label={t("game.round")} value={`${round + 1}/${list.length}`} />
          <GameStat label={t("game.score")} value={score} />
        </>
      }
      footer={
        <PlayerFooter>
          <Button size="lg" full onClick={submit} disabled={!complete}>
            {t("common.check")}
          </Button>
        </PlayerFooter>
      }
    >
      <div className="flex flex-1 flex-col justify-center py-8">
        {/* the clue */}
        <div className="flex flex-col items-center">
          {word.picto ? (
            <span className="grid h-32 w-32 place-items-center rounded-2xl border border-forest bg-mint text-forest">
              <Pictogram name={word.picto} className="h-20 w-20" />
            </span>
          ) : (
            <span className="rounded-xl border border-dashed border-edge px-6 py-4 text-center">
              <span className="label-mono text-ink-faint">{t("lesson.meaning")}</span>
            </span>
          )}
          <p className="mt-4 text-lg font-semibold">{word.meaning[lang]}</p>
          <button
            onClick={() => speak(word.en)}
            className="label-mono mt-2 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
          >
            <Volume2 size={13} /> {t("lesson.listen")}
          </button>
        </div>

        {/* answer slots */}
        <div className={cn("mt-10 flex flex-wrap justify-center gap-2", wrong && "anim-shake")}>
          {letters.map((_, slot) => {
            const filledWith = built[slot];
            return (
              <span
                key={slot}
                className={cn(
                  "grid h-14 w-12 place-items-center rounded-lg border-2 font-display text-2xl font-extrabold",
                  filledWith === undefined
                    ? "border-dashed border-edge"
                    : wrong
                      ? "border-terracotta bg-blush text-forest"
                      : "border-forest bg-yellow text-forest",
                )}
              >
                {filledWith === undefined ? "" : letters[filledWith]}
              </span>
            );
          })}
        </div>

        {/* letter tray */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {letters.map((c, i) => {
            const used = built.includes(i);
            return (
              <button
                key={i}
                disabled={used}
                onClick={() => setBuilt((b) => [...b, i])}
                className={cn(
                  "btn-key grid h-14 w-12 place-items-center font-display text-2xl font-extrabold",
                  used ? "border-dashed opacity-25 shadow-none" : "bg-paper-2 text-ink",
                )}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setBuilt((b) => b.slice(0, -1))}
            disabled={built.length === 0}
            className="label-mono inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink disabled:opacity-40"
          >
            <Delete size={14} /> {t("game.scrambleClear")}
          </button>
          <span className="label-mono text-ink-faint">
            {t("game.time")} {seconds}s
          </span>
        </div>
      </div>
    </GameShell>
  );
}
