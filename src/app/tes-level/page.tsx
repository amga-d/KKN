"use client";

import { useMemo, useState } from "react";
import { ArrowRight, GraduationCap, RotateCcw, Sparkles } from "lucide-react";
import { QuizRunner, type QuizResult } from "@/components/learn/QuizRunner";
import { Button, ButtonLink } from "@/components/ui/kit";
import { TrophySketch, Squiggle } from "@/components/doodles/Sketches";
import { CURRICULUM, buildPlacementTest } from "@/lib/data/curriculum";
import { useLang, useProfile, useT } from "@/lib/providers";

/** How many questions the placement test draws from the current level. */
const TEST_SIZE = 6;

export default function LevelTestPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile, update, awardBadge } = useProfile();

  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [attempt, setAttempt] = useState(0);

  const levels = CURRICULUM[profile.track];

  // A fresh random draw from the current level for each attempt. `attempt` is a
  // dependency purely so retaking the test reshuffles the questions.
  const questions = useMemo(() => {
    void attempt;
    return buildPlacementTest(profile.track, profile.levelIndex, TEST_SIZE);
  }, [profile.track, profile.levelIndex, attempt]);

  // Pass threshold scales with however many questions the level could supply.
  const pass = Math.max(1, Math.ceil(questions.length * 0.75));

  function handleFinish(r: QuizResult) {
    setResult(r);
    if (r.correct >= pass) {
      // Passing opens the next belt and drops the learner straight into it.
      const target = Math.min(profile.levelIndex + 1, levels.length - 1);
      update({
        levelIndex: target,
        unlockedLevels: Array.from(new Set([...profile.unlockedLevels, target])),
      });
      awardBadge("test-passer");
    }
  }

  /* ---------- intro ---------- */
  if (!started) {
    return (
      <div className="grid min-h-dvh place-items-center px-5 py-10">
        <div className="w-full max-w-md text-center">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-forest bg-blush text-forest">
            <GraduationCap size={38} strokeWidth={2} />
          </span>

          <h1 className="d-md mt-8">{t("learn.levelTest")}</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            {t("learn.levelTestDesc")}
          </p>

          <Squiggle className="mx-auto my-8 w-20 text-ink opacity-30" />

          <ul className="paper-card space-y-3 p-5 text-left text-sm">
            <Row label={t("learn.level")} value={`${profile.levelIndex + 1} · ${levels[profile.levelIndex].name[lang]}`} />
            <Row label="Soal" value={`${questions.length}`} />
            <Row label="Lulus" value={`${pass}/${questions.length}`} />
            <Row label={t("quiz.hearts")} value="—" />
          </ul>

          <div className="mt-8 grid gap-3">
            <Button size="lg" full onClick={() => setStarted(true)}>
              {t("learn.takeTest")}
              <ArrowRight size={17} />
            </Button>
            <ButtonLink href="/belajar" variant="ghost" size="lg" full>
              {t("common.back")}
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- result ---------- */
  if (result) {
    const passed = result.correct >= pass;
    return (
      <div className="grid min-h-dvh place-items-center px-5 py-10 text-center">
        <div className="w-full max-w-md">
          {passed ? (
            <TrophySketch className="anim-pop mx-auto w-28 text-ink" />
          ) : (
            <span className="anim-pop mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-edge text-ink-faint">
              <Sparkles size={40} strokeWidth={2} />
            </span>
          )}

          <h1 className="d-md anim-rise mt-8">
            {passed ? t("common.correct") : t("quiz.okay")}
          </h1>
          <p className="anim-rise mt-3 text-[16px] text-ink-soft">
            {passed
              ? `${t("learn.level")} ${Math.min(profile.levelIndex + 1, levels.length)} ${t("common.new").toLowerCase()} — ${levels[Math.min(profile.levelIndex, levels.length - 1)].name[lang]}`
              : t("quiz.okay")}
          </p>

          <p className="font-display anim-rise mt-8 text-5xl font-extrabold">
            {result.correct}
            <span className="text-ink-faint">/{result.total}</span>
          </p>

          <div className="anim-rise mt-9 grid gap-3">
            <ButtonLink href="/belajar" size="lg" full>
              {t("lesson.backToPath")}
              <ArrowRight size={17} />
            </ButtonLink>
            {!passed && (
              <Button
                variant="outline"
                size="lg"
                full
                onClick={() => {
                  setResult(null);
                  setAttempt((a) => a + 1);
                }}
              >
                <RotateCcw size={16} />
                {t("common.tryAgain")}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- running ---------- */
  return (
    <QuizRunner
      key={attempt}
      questions={questions}
      exitHref="/belajar"
      useHearts={false}
      onFinish={handleFinish}
    />
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-center justify-between gap-4 border-b border-dashed border-edge pb-3 last:border-b-0 last:pb-0">
      <span className="label-mono text-ink-faint">{label}</span>
      <span className="font-medium">{value}</span>
    </li>
  );
}
