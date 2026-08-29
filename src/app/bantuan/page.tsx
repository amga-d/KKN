"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Minus, Plus, Search } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ButtonLink, Tag } from "@/components/ui/kit";
import { StudyingFigure } from "@/components/doodles/Sketches";
import { HELP_TOPICS, type HelpTopic } from "@/lib/data/site";
import { useLang, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

type Cat = "all" | HelpTopic["category"];

const CATS: { key: Cat; label: StringKey }[] = [
  { key: "all", label: "help.catAll" },
  { key: "akun", label: "help.catAkun" },
  { key: "belajar", label: "help.catBelajar" },
  { key: "teknis", label: "help.catTeknis" },
];

export default function HelpPage() {
  const t = useT();
  const { lang } = useLang();
  const [cat, setCat] = useState<Cat>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(HELP_TOPICS[0].id);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELP_TOPICS.filter(
      (h) =>
        (cat === "all" || h.category === cat) &&
        (q === "" ||
          h.question[lang].toLowerCase().includes(q) ||
          h.answer[lang].toLowerCase().includes(q)),
    );
  }, [cat, query, lang]);

  return (
    <PublicShell>
      <PageHero eyebrow="bantuan" title={t("help.title")} sub={t("help.sub")} accent="mint" />

      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
          <div>
            {/* search + categories */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
                />
                <input
                  className="field pl-9"
                  placeholder={t("help.search")}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {CATS.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setCat(c.key)}
                    aria-pressed={cat === c.key}
                    className={cn(
                      "rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                      cat === c.key
                        ? "border-forest bg-yellow text-forest"
                        : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                    )}
                  >
                    {t(c.label)}
                  </button>
                ))}
              </div>
            </div>

            {/* topics */}
            {rows.length === 0 ? (
              <p className="mt-12 rounded-xl border border-dashed border-edge p-10 text-center text-ink-faint">
                {t("help.empty")}
              </p>
            ) : (
              <ul className="mt-8">
                {rows.map((h) => {
                  const isOpen = open === h.id;
                  return (
                    <li key={h.id} className="border-b border-ink/20 last:border-b-0">
                      <button
                        onClick={() => setOpen(isOpen ? null : h.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-6 py-5 text-left"
                      >
                        <span className="flex gap-3">
                          <span className="label-mono mt-1.5 shrink-0 text-ink-faint">Q:</span>
                          <span className="text-[16px] font-semibold">{h.question[lang]}</span>
                        </span>
                        <span className="mt-1 shrink-0 text-ink-soft">
                          {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="anim-rise ml-9 max-w-[62ch] pb-6 text-[15px] leading-relaxed text-ink-soft">
                          {h.answer[lang]}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* still stuck */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-forest bg-teal p-6 text-forest">
              <StudyingFigure className="mx-auto w-40 opacity-60" />
              <Tag accent="yellow" className="mt-5">
                {t("help.stillStuck")}
              </Tag>
              <p className="mt-3 text-[15px] leading-relaxed text-forest/80">
                {t("help.stillStuckSub")}
              </p>
              <ButtonLink href="/kontak" full className="!bg-forest !text-cream mt-5">
                {t("help.contactCta")}
                <ArrowRight size={16} />
              </ButtonLink>
            </div>

            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <ButtonLink href="/panduan" variant="ghost" size="sm" full className="justify-start">
                  {t("nav.guide")}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink href="/privasi" variant="ghost" size="sm" full className="justify-start">
                  {t("legal.privacyTitle")}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink href="/syarat" variant="ghost" size="sm" full className="justify-start">
                  {t("legal.termsTitle")}
                </ButtonLink>
              </li>
            </ul>
          </aside>
        </div>
      </PageSection>
    </PublicShell>
  );
}
