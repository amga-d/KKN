"use client";

import { useState } from "react";
import { ArrowRight, HelpCircle } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ACCENT_BG, ButtonLink, Tag } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { ArrowDown } from "@/components/doodles/Sketches";
import { GUIDES } from "@/lib/data/site";
import { useLang, useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

export default function GuidePage() {
  const t = useT();
  const { lang } = useLang();
  const [active, setActive] = useState(GUIDES[0].id);

  const guide = GUIDES.find((g) => g.id === active) ?? GUIDES[0];

  return (
    <PublicShell>
      <PageHero eyebrow="panduan" title={t("guide.title")} sub={t("guide.sub")} accent="mint" />

      <PageSection>
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          {/* --- selector rail: tabs on desktop, chips on mobile --- */}
          <nav aria-label={t("guide.title")}>
            <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-2 lg:px-0">
              {GUIDES.map((g) => {
                const on = g.id === guide.id;
                return (
                  <li key={g.id} className="shrink-0 lg:shrink">
                    <button
                      onClick={() => setActive(g.id)}
                      aria-pressed={on}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                        on
                          ? "border-forest bg-yellow text-forest"
                          : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-lg border",
                          on ? "border-forest bg-cream" : "border-edge bg-paper-2",
                        )}
                      >
                        <Pictogram name={g.picto} className="h-5 w-5" />
                      </span>
                      <span className="text-sm leading-tight font-semibold whitespace-nowrap lg:whitespace-normal">
                        {g.title[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* --- steps, as a numbered walk-through --- */}
          <div key={guide.id} className="anim-rise">
            <div
              className={cn(
                "rounded-xl border border-forest p-6 text-forest sm:p-7",
                ACCENT_BG[guide.accent],
              )}
            >
              <h2 className="d-sm">{guide.title[lang]}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-forest/80">{guide.intro[lang]}</p>
            </div>

            <ol className="mt-10">
              {guide.steps.map((step, i) => (
                <li key={step.title.id} className="relative">
                  <div className="flex gap-5">
                    <span className="font-display shrink-0 text-[40px] leading-none font-extrabold tracking-[0.03em] text-ink/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 pb-8">
                      <h3 className="text-[17px] font-bold">{step.title[lang]}</h3>
                      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                        {step.body[lang]}
                      </p>
                    </div>
                  </div>
                  {i < guide.steps.length - 1 && (
                    <ArrowDown className="absolute top-11 -left-1 hidden h-10 w-6 text-ink opacity-20 sm:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageSection>

      <PageSection tone="raised">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Tag accent="teal" icon={<HelpCircle size={12} />} className="mb-4">
              bantuan
            </Tag>
            <h2 className="d-sm">{t("guide.ctaTitle")}</h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              {t("guide.ctaSub")}
            </p>
          </div>
          <ButtonLink href="/bantuan" size="lg" className="shrink-0">
            {t("guide.openHelp")}
            <ArrowRight size={17} />
          </ButtonLink>
        </div>
      </PageSection>
    </PublicShell>
  );
}
