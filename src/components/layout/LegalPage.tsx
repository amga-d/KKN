"use client";

import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { PaperScrap } from "@/components/doodles/Sketches";
import type { LegalSection } from "@/lib/data/site";
import { useLang, useT } from "@/lib/providers";

/**
 * Both legal pages share this shape: a narrow reading column with numbered
 * sections and an anchor rail, because legal text is the one place on the
 * site where scanning matters more than styling.
 */
export function LegalPage({
  eyebrow,
  title,
  sub,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  updated: string;
  sections: LegalSection[];
}) {
  const t = useT();
  const { lang } = useLang();

  const slug = (i: number) => `bagian-${i + 1}`;

  return (
    <PublicShell>
      <PageHero eyebrow={eyebrow} title={title} sub={sub} accent="blush" />

      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          {/* anchor rail */}
          <nav aria-label={title} className="lg:sticky lg:top-28 lg:self-start">
            <p className="label-mono mb-3 text-ink-faint">
              {t("legal.updated")} 26 Agu 2026
            </p>
            <ol className="space-y-1 border-l border-dashed border-edge pl-4">
              {sections.map((s, i) => (
                <li key={s.heading.id}>
                  <a
                    href={`#${slug(i)}`}
                    className="block py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    {s.heading[lang]}
                  </a>
                </li>
              ))}
            </ol>
            <PaperScrap className="mt-8 hidden w-24 rotate-[-6deg] text-ink opacity-[0.16] lg:block" />
          </nav>

          {/* reading column, kept under 640px per the type rules */}
          <div className="max-w-[640px]">
            <p className="label-mono mb-8 text-ink-faint">{updated}</p>
            {sections.map((s, i) => (
              <section
                key={s.heading.id}
                id={slug(i)}
                className="scroll-mt-28 border-t border-edge py-8 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="label-mono text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="d-sm">{s.heading[lang]}</h2>
                </div>
                <div className="mt-4 space-y-4">
                  {s.body.map((b, j) => (
                    <p key={j} className="text-[16px] leading-relaxed text-ink-soft">
                      {b[lang]}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </PageSection>
    </PublicShell>
  );
}
