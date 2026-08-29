"use client";

import { ArrowRight, Home } from "lucide-react";
import { ButtonLink } from "@/components/ui/kit";
import { Logo } from "@/components/layout/Logo";
import { Scribble, StarBurst, PaperScrap } from "@/components/doodles/Sketches";
import { useT } from "@/lib/providers";

export default function NotFound() {
  const t = useT();

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-12">
      <StarBurst className="absolute top-[16%] left-[10%] w-9 text-ink opacity-20" />
      <PaperScrap className="absolute right-[8%] bottom-[18%] w-28 rotate-[7deg] text-ink opacity-[0.14]" />

      <div className="w-full max-w-md text-center">
        {/* the number is the illustration */}
        <p className="font-display text-[104px] leading-none font-extrabold tracking-[0.04em] text-ink/15 select-none sm:text-[132px]">
          404
        </p>
        <Scribble className="mx-auto -mt-6 w-32 text-ink opacity-30" />

        <h1 className="d-md mt-6 text-balance">{t("err.404Title")}</h1>
        <p className="mx-auto mt-4 max-w-sm text-[16px] leading-relaxed text-ink-soft">
          {t("err.404Sub")}
        </p>

        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          <ButtonLink href="/" size="lg" full>
            <Home size={16} />
            {t("err.404Home")}
          </ButtonLink>
          <ButtonLink href="/belajar" variant="outline" size="lg" full>
            {t("err.404Learn")}
            <ArrowRight size={16} />
          </ButtonLink>
        </div>

        <div className="mt-12 flex justify-center">
          <Logo compact />
        </div>
      </div>
    </div>
  );
}
