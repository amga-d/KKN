"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { GameShell, GameStat, GameFinish } from "@/components/learn/GameShell";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { Pictogram, type PictoName } from "@/components/doodles/Pictogram";
import { StarBurst } from "@/components/doodles/Sketches";
import { GAME_META, lookupWord } from "@/lib/data/games";
import { useGameSession } from "@/lib/useGameSession";
import { useLang, useT } from "@/lib/providers";
import { cn, hashString, seededShuffle, speak } from "@/lib/utils";

interface Card {
  key: string;
  word: string;
  kind: "picture" | "word";
  picto?: PictoName;
}

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton rows={3} />}>
      <MemoryMatch />
    </Suspense>
  );
}

function MemoryMatch() {
  const t = useT();
  const { lang } = useLang();
  const { words, exitHref, best, finish } = useGameSession("memory-match");

  const [replay, setReplay] = useState(0);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [over, setOver] = useState(false);
  const [score, setScore] = useState(0);

  /* Seeded so React re-running this memo can never reshuffle a live board. */
  const deck = useMemo<Card[]>(() => {
    const seed = hashString(words.join()) + replay * 2654435761;
    const picked = seededShuffle(words, seed).slice(0, 6);
    const cards: Card[] = [];
    for (const w of picked) {
      const info = lookupWord(w);
      cards.push({ key: `${w}-p`, word: w, kind: "picture", picto: info.picto });
      cards.push({ key: `${w}-w`, word: w, kind: "word" });
    }
    return seededShuffle(cards, seed + 17);
  }, [words, replay]);

  const pairCount = deck.length / 2;

  useEffect(() => {
    if (over) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [over]);

  /* Resolve a pair once two cards are face up. All state changes happen
     inside the timeout so the flip stays visible long enough to read. */
  useEffect(() => {
    if (flipped.length !== 2) return;
    const a = deck.find((c) => c.key === flipped[0]);
    const b = deck.find((c) => c.key === flipped[1]);
    if (!a || !b) return;

    const isPair = a.word === b.word && a.kind !== b.kind;

    const timer = setTimeout(
      () => {
        if (isPair) {
          speak(a.word);
          // Computed outside a state updater: React re-invokes updaters in
          // Strict Mode, which would double-fire finish() and double-award XP.
          const nextMatched = [...matched, a.word];
          setMatched(nextMatched);
          if (nextMatched.length === pairCount) {
            const final = Math.max(60, 600 - moves * 12 - seconds * 3);
            setScore(final);
            setOver(true);
            finish(final);
          }
        }
        setFlipped([]);
      },
      isPair ? 420 : 780,
    );

    return () => clearTimeout(timer);
  }, [flipped, matched, deck, pairCount, moves, seconds, finish]);

  function flip(card: Card) {
    if (over || flipped.length >= 2) return;
    if (flipped.includes(card.key) || matched.includes(card.word)) return;
    // A move is a *pair* of flips; counted here rather than inside the
    // updater so Strict Mode cannot count it twice.
    if (flipped.length === 1) setMoves((m) => m + 1);
    setFlipped((f) => [...f, card.key]);
  }

  function restart() {
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setScore(0);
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
        extra={
          <div className="anim-rise mt-3 grid grid-cols-2 gap-3">
            <div className="paper-card p-3">
              <p className="font-display text-xl font-extrabold">{moves}</p>
              <p className="label-mono mt-0.5 text-ink-faint">{t("game.moves")}</p>
            </div>
            <div className="paper-card p-3">
              <p className="font-display text-xl font-extrabold">{seconds}s</p>
              <p className="label-mono mt-0.5 text-ink-faint">{t("game.time")}</p>
            </div>
          </div>
        }
      />
    );
  }

  return (
    <GameShell
      title={GAME_META["memory-match"].title[lang]}
      accent="blush"
      exitHref={exitHref}
      stats={
        <>
          <GameStat label={t("game.moves")} value={moves} />
          <GameStat label={t("game.time")} value={`${seconds}s`} />
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center py-6">
        <p className="label-mono mb-6 text-center text-ink-faint">{t("game.memoryHint")}</p>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {deck.map((card) => {
            const isMatched = matched.includes(card.word);
            const isUp = isMatched || flipped.includes(card.key);
            return (
              <button
                key={card.key}
                onClick={() => flip(card)}
                disabled={isUp}
                aria-label={isUp ? card.word : "kartu tertutup"}
                className={cn(
                  "relative grid aspect-square place-items-center rounded-xl border-2 p-2 transition-all duration-200",
                  isMatched
                    ? "border-forest bg-mint text-forest opacity-70"
                    : isUp
                      ? "border-forest bg-yellow text-forest"
                      : "border-edge bg-paper-2 text-ink-faint hover:border-ink/40 active:scale-95",
                )}
              >
                {isUp ? (
                  card.kind === "picture" && card.picto ? (
                    <Pictogram name={card.picto} className="h-10 w-10 sm:h-14 sm:w-14" />
                  ) : (
                    <span className="text-center text-sm leading-tight font-bold break-words sm:text-base">
                      {card.word}
                    </span>
                  )
                ) : (
                  <StarBurst className="h-6 w-6 opacity-30" />
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-ink-soft">
          {matched.length}/{pairCount} {t("learn.itemsDone")}
        </p>
      </div>
    </GameShell>
  );
}
