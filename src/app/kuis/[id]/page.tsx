"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, HeartCrack, RotateCcw, Target, Timer, Trophy } from "lucide-react";
import { QuizRunner, type QuizResult } from "@/components/learn/QuizRunner";
import { ButtonLink, Button } from "@/components/ui/kit";
import { StarBurst } from "@/components/doodles/Sketches";
import { findItem } from "@/lib/data/curriculum";
import { useItemOverride } from "@/lib/useCurriculum";
import { useLang, useProfile, useT } from "@/lib/providers";

export default function QuizPage() {
  const params = useParams<{ id: string }>();
  const t = useT();
  const { lang } = useLang();
  const { completeItem, awardBadge } = useProfile();

  const entry = findItem(params.id);
  const override = useItemOverride(params.id);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [attempt, setAttempt] = useState(0);

  if (!entry || !entry.item.questions?.length) {
    return (
      <div className="grid min-h-dvh place-items-center px-5 text-center">
        <div>
          <p className="d-sm">Kuis tidak ditemukan.</p>
          <Link href="/belajar" className="btn btn-outline mt-6 px-5 py-3">
            Kembali ke jalur
          </Link>
        </div>
      </div>
    );
  }

  const item = entry.item;
  // Guarded above — an item routed to /kuis always carries questions.
  const questions = item.questions as NonNullable<typeof item.questions>;
  const xp = override?.xp ?? item.xp;

  function handleFinish(r: QuizResult) {
    setResult(r);
    if (!r.ranOutOfHearts) {
      // Award XP proportionally: a shaky pass still counts, a perfect run
      // gets the full amount plus the "no mistakes" badge.
      const share = Math.max(0.4, r.correct / r.total);
      completeItem(item.id, Math.round(xp * share));
      if (r.correct === r.total) awardBadge("perfect-quiz");
    }
  }

  if (result?.ranOutOfHearts) {
    return (
      <div className="grid min-h-dvh place-items-center px-5 text-center">
        <div className="w-full max-w-sm">
          <span className="anim-pop mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-terracotta text-terracotta">
            <HeartCrack size={44} strokeWidth={2} />
          </span>
          <h1 className="d-md anim-rise mt-8">{t("quiz.outOfHearts")}</h1>
          <p className="anim-rise mt-3 text-[16px] text-ink-soft">{t("quiz.outOfHeartsSub")}</p>
          <div className="anim-rise mt-9 grid gap-3">
            <Button
              size="lg"
              full
              onClick={() => {
                setResult(null);
                setAttempt((a) => a + 1);
              }}
            >
              <RotateCcw size={17} />
              {t("quiz.retry")}
            </Button>
            <ButtonLink href="/belajar" variant="outline" size="lg" full>
              {t("lesson.backToPath")}
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  if (result) {
    const pct = Math.round((result.correct / result.total) * 100);
    const message = pct === 100 ? t("quiz.perfect") : pct >= 70 ? t("quiz.good") : t("quiz.okay");

    return (
      <div className="relative grid min-h-dvh place-items-center overflow-hidden px-5 text-center">
        <StarBurst className="absolute top-[18%] left-[12%] w-9 text-ink opacity-25" />
        <StarBurst className="absolute right-[14%] bottom-[24%] w-6 text-ink opacity-20" />

        <div className="w-full max-w-sm">
          <span className="anim-pop mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-forest bg-yellow text-forest">
            <Trophy size={42} strokeWidth={2} />
          </span>

          <h1 className="d-md anim-rise mt-8">{t("quiz.resultTitle")}</h1>
          <p className="anim-rise mt-3 text-[16px] text-ink-soft">{message}</p>
          <p className="label-mono anim-rise mt-2 text-ink-faint">{entry.stage.title[lang]}</p>

          <div className="anim-rise mt-8 grid grid-cols-3 gap-2.5">
            <ResultTile
              icon={<Target size={16} />}
              label={t("quiz.accuracy")}
              value={`${pct}%`}
              accent="mint"
            />
            <ResultTile
              icon={<Timer size={16} />}
              label={t("quiz.speed")}
              value={`${result.seconds}s`}
              accent="teal"
            />
            <ResultTile
              icon={<Trophy size={16} />}
              label={t("common.xp")}
              value={`+${Math.round(xp * Math.max(0.4, result.correct / result.total))}`}
              accent="yellow"
            />
          </div>

          <div className="anim-rise mt-9 grid gap-3">
            <ButtonLink href="/belajar" size="lg" full>
              {t("lesson.backToPath")}
              <ArrowRight size={17} />
            </ButtonLink>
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
          </div>
        </div>
      </div>
    );
  }

  return (
    <QuizRunner
      key={attempt}
      questions={questions}
      exitHref="/belajar"
      onFinish={handleFinish}
    />
  );
}

function ResultTile({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent: "mint" | "teal" | "yellow";
}) {
  const bg = accent === "mint" ? "bg-mint" : accent === "teal" ? "bg-teal" : "bg-yellow";
  return (
    <div className={`rounded-xl border border-forest p-3 text-forest ${bg}`}>
      <span className="mx-auto grid h-7 w-7 place-items-center opacity-70">{icon}</span>
      <p className="font-display mt-1 text-xl font-extrabold">{value}</p>
      <p className="label-mono mt-0.5 opacity-70">{label}</p>
    </div>
  );
}
