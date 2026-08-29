"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, X } from "lucide-react";
import { Button } from "@/components/ui/kit";
import { useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

/**
 * Chrome shared by lessons, quizzes and the placement test: an exit control,
 * a marker-stroke progress bar, and (optionally) hearts. Deliberately has no
 * app navigation — once a learner is inside an exercise the only ways out are
 * finishing it or the X, which is what keeps young learners on task.
 */
export function PlayerShell({
  progress,
  hearts,
  exitHref,
  children,
  footer,
}: {
  progress: number;
  hearts?: number;
  exitHref: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const t = useT();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="sticky top-0 z-20 bg-paper/95 px-4 pt-4 pb-3 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-[680px] items-center gap-4">
          <button
            onClick={() => setConfirming(true)}
            aria-label={t("common.close")}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-paper-2 hover:text-ink"
          >
            <X size={22} />
          </button>

          <div className="h-3 flex-1 overflow-hidden rounded-full bg-paper-3">
            <div
              className="h-full rounded-full bg-yellow transition-[width] duration-400 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          {typeof hearts === "number" && (
            <div className="flex shrink-0 items-center gap-1">
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  size={19}
                  strokeWidth={2}
                  className={cn(
                    "transition-all",
                    i < hearts ? "fill-terracotta text-terracotta" : "text-edge",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col px-4 pb-6 sm:px-6">
        <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col">{children}</div>
      </main>

      {footer}

      {confirming && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-forest/50 p-5 backdrop-blur-sm">
          <div className="anim-pop paper-card w-full max-w-sm p-6 text-center">
            <p className="text-[17px] font-semibold">{t("lesson.exitConfirm")}</p>
            <div className="mt-6 grid gap-2">
              <Button size="lg" full onClick={() => setConfirming(false)}>
                {t("lesson.exitStay")}
              </Button>
              <Button
                variant="ghost"
                size="lg"
                full
                onClick={() => router.push(exitHref)}
                className="text-terracotta"
              >
                {t("lesson.exitLeave")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Sticky action bar at the bottom of a player screen. */
export function PlayerFooter({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "correct" | "wrong";
}) {
  return (
    <footer
      className={cn(
        "sticky bottom-0 border-t px-4 py-4 sm:px-6",
        tone === "neutral" && "border-edge bg-paper",
        tone === "correct" && "border-transparent bg-mint",
        tone === "wrong" && "border-transparent bg-blush",
      )}
      style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[680px] items-center gap-4">{children}</div>
    </footer>
  );
}
