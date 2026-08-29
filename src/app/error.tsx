"use client";

import { useState } from "react";
import { ChevronDown, Home, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/kit";
import { Logo } from "@/components/layout/Logo";
import { Squiggle } from "@/components/doodles/Sketches";
import { useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="grid min-h-dvh place-items-center px-5 py-12">
      <div className="w-full max-w-md text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-forest bg-terracotta text-cream">
          <RotateCcw size={34} strokeWidth={2} />
        </span>

        <h1 className="d-md mt-8 text-balance">{t("err.500Title")}</h1>
        <p className="mx-auto mt-4 max-w-sm text-[16px] leading-relaxed text-ink-soft">
          {t("err.500Sub")}
        </p>

        <Squiggle className="mx-auto my-8 w-20 text-ink opacity-30" />

        <div className="grid gap-3 sm:grid-cols-2">
          <Button size="lg" full onClick={reset}>
            <RotateCcw size={16} />
            {t("err.retry")}
          </Button>
          <ButtonLink href="/" variant="outline" size="lg" full>
            <Home size={16} />
            {t("err.404Home")}
          </ButtonLink>
        </div>

        {/* Technical details stay collapsed — a learner should never be shown
            a stack trace, but a mentor debugging on site needs it reachable. */}
        <div className="mt-8 text-left">
          <button
            onClick={() => setOpen((o) => !o)}
            className="label-mono inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
            aria-expanded={open}
          >
            {t("err.detail")}
            <ChevronDown size={13} className={cn("transition-transform", open && "rotate-180")} />
          </button>
          {open && (
            <pre className="thin-scroll anim-rise mt-3 max-h-40 overflow-auto rounded-md border border-dashed border-edge bg-paper-2 p-3 text-left font-mono text-[11px] leading-relaxed text-ink-soft">
              {error.message}
              {error.digest ? `\n\ndigest: ${error.digest}` : ""}
            </pre>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Logo compact />
        </div>
      </div>
    </div>
  );
}
