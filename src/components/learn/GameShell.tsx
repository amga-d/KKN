"use client";

import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/kit";
import { StarBurst } from "@/components/doodles/Sketches";
import { useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

export function GameShell({
  title,
  stats,
  accent,
  exitHref,
  children,
  footer,
}: {
  title: string;
  stats?: React.ReactNode;
  accent: "yellow" | "blush" | "teal";
  exitHref: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const router = useRouter();
  const t = useT();

  return (
    <div className="flex min-h-dvh flex-col">
      <header
        className={cn(
          "sticky top-0 z-20 border-b border-forest text-forest",
          accent === "yellow" && "bg-yellow",
          accent === "blush" && "bg-blush",
          accent === "teal" && "bg-teal",
        )}
      >
        <div className="mx-auto flex max-w-[680px] items-center gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => router.push(exitHref)}
            aria-label={t("common.close")}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-md transition-colors hover:bg-cream/50"
          >
            <X size={20} />
          </button>
          <h1 className="min-w-0 flex-1 truncate font-display text-[17px] font-extrabold tracking-[0.02em]">
            {title}
          </h1>
          {stats}
        </div>
      </header>

      <main className="flex flex-1 flex-col px-4 pb-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col">{children}</div>
      </main>

      {footer}
    </div>
  );
}

export function GameStat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-md border border-forest/40 bg-cream/60 px-2.5 py-1 text-center">
      <span className="label-mono block opacity-60">{label}</span>
      <span className="block text-sm leading-tight font-bold">{value}</span>
    </span>
  );
}

export function GameFinish({
  score,
  best,
  xp,
  extra,
  onReplay,
  exitHref,
}: {
  score: number;
  best: number;
  xp: number;
  extra?: React.ReactNode;
  onReplay: () => void;
  exitHref: string;
}) {
  const t = useT();

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden px-5 text-center">
      <StarBurst className="absolute top-[20%] left-[14%] w-9 text-ink opacity-25" />
      <StarBurst className="absolute right-[16%] bottom-[26%] w-6 text-ink opacity-20" />

      <div className="w-full max-w-sm">
        <p className="label-mono anim-rise text-ink-faint">{t("game.finished")}</p>
        <p className="font-display anim-pop mt-3 text-6xl font-extrabold tracking-[0.02em]">
          {score}
        </p>
        <p className="label-mono anim-rise mt-1 text-ink-faint">{t("game.score")}</p>

        <div className="anim-rise mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-forest bg-mint p-4 text-forest">
            <p className="font-display text-2xl font-extrabold">{best}</p>
            <p className="label-mono mt-1 opacity-70">{t("game.bestScore")}</p>
          </div>
          <div className="rounded-xl border border-forest bg-yellow p-4 text-forest">
            <p className="font-display text-2xl font-extrabold">+{xp}</p>
            <p className="label-mono mt-1 opacity-70">{t("common.xp")}</p>
          </div>
        </div>

        {extra}

        <div className="anim-rise mt-9 grid gap-3">
          <Button size="lg" full onClick={onReplay}>
            <RotateCcw size={16} />
            {t("game.playAgain")}
          </Button>
          <ButtonLink href={exitHref} variant="outline" size="lg" full>
            {exitHref === "/belajar" ? t("lesson.backToPath") : t("game.hubTitle")}
            <ArrowRight size={16} />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
