"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search, Volume2, X } from "lucide-react";
import { Pictogram } from "@/components/doodles/Pictogram";
import { Squiggle } from "@/components/doodles/Sketches";
import { GLOSSARY, type GlossaryEntry } from "@/lib/data/glossary";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn, speak } from "@/lib/utils";

type Kind = "all" | "word" | "phrase";

export default function DictionaryPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile } = useProfile();

  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind>("all");
  const [mineOnly, setMineOnly] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter(
      (e) =>
        (!mineOnly || e.track === profile.track) &&
        (kind === "all" || e.kind === kind) &&
        (q === "" ||
          e.en.toLowerCase().includes(q) ||
          e.meaning[lang].toLowerCase().includes(q) ||
          e.exampleEn.toLowerCase().includes(q)),
    );
  }, [query, kind, mineOnly, profile.track, lang]);

  /** Group into A–Z buckets so the list reads like a real dictionary. */
  const groups = useMemo(() => {
    const map = new Map<string, GlossaryEntry[]>();
    for (const e of rows) {
      const letter = e.en.charAt(0).toUpperCase();
      const bucket = map.get(letter);
      if (bucket) bucket.push(e);
      else map.set(letter, [e]);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [rows]);

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      <header>
        <h1 className="d-md">{t("kamus.title")}</h1>
        <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-ink-soft">{t("kamus.sub")}</p>
        <Squiggle className="mt-5 w-20 text-ink opacity-30" />
      </header>

      {/* ---------------- controls ---------------- */}
      <div className="sticky top-[57px] z-20 -mx-4 mt-7 border-b border-edge bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0">
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
          />
          <input
            className="field pr-9 pl-9"
            placeholder={t("kamus.search")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label={t("common.close")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-ink-faint hover:text-ink"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <Chip on={mineOnly} onClick={() => setMineOnly(true)}>
            {t("kamus.myTrack")}
          </Chip>
          <Chip on={!mineOnly} onClick={() => setMineOnly(false)}>
            {t("kamus.everything")}
          </Chip>
          <span className="mx-1 w-px shrink-0 bg-edge" aria-hidden="true" />
          {(
            [
              ["all", t("kamus.allTypes")],
              ["word", t("kamus.words")],
              ["phrase", t("kamus.phrases")],
            ] as [Kind, string][]
          ).map(([k, label]) => (
            <Chip key={k} on={kind === k} onClick={() => setKind(k)}>
              {label}
            </Chip>
          ))}
        </div>

        <p className="label-mono mt-3 text-ink-faint">
          {rows.length} {t("kamus.entries")}
        </p>
      </div>

      {/* ---------------- entries ---------------- */}
      {rows.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed border-edge p-10 text-center">
          <BookOpen size={28} className="mx-auto text-ink-faint" />
          <p className="mt-4 font-semibold">{t("kamus.empty")}</p>
          <p className="mt-1.5 text-sm text-ink-soft">{t("kamus.emptyHint")}</p>
        </div>
      ) : (
        <div className="mt-6">
          {groups.map(([letter, entries]) => (
            <section key={letter} className="mb-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-display text-2xl font-extrabold tracking-[0.02em] text-ink/25">
                  {letter}
                </span>
                <span className="h-px flex-1 bg-edge" />
                <span className="label-mono text-ink-faint">{entries.length}</span>
              </div>

              <ul className="space-y-2">
                {entries.map((e) => {
                  const key = `${e.track}-${e.en}`;
                  const isOpen = open === key;
                  return (
                    <li key={key} className="paper-card overflow-hidden">
                      <button
                        onClick={() => setOpen(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-3 p-3.5 text-left"
                      >
                        <span
                          className={cn(
                            "grid h-11 w-11 shrink-0 place-items-center rounded-lg border",
                            e.picto
                              ? "border-forest bg-mint text-forest"
                              : "border-dashed border-edge text-ink-faint",
                          )}
                        >
                          {e.picto ? (
                            <Pictogram name={e.picto} className="h-6 w-6" />
                          ) : (
                            <BookOpen size={16} />
                          )}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[16px] font-bold">{e.en}</span>
                          <span className="block truncate text-sm text-ink-soft">
                            {e.meaning[lang]}
                          </span>
                        </span>

                        <span
                          className={cn(
                            "label-mono shrink-0 rounded-full border px-2 py-0.5",
                            e.track === "kids"
                              ? "border-edge text-ink-faint"
                              : "border-edge text-ink-faint",
                          )}
                        >
                          {e.track === "kids" ? "anak" : "umkm"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="anim-rise border-t border-dashed border-edge p-4">
                          <div className="rounded-lg bg-paper-2 p-4">
                            <p className="label-mono text-ink-faint">{t("lesson.example")}</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed font-medium">
                              &ldquo;{e.exampleEn}&rdquo;
                            </p>
                            <p className="mt-1 text-sm text-ink-soft">{e.exampleMeaning[lang]}</p>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <button
                              onClick={() => speak(e.en)}
                              className="btn btn-outline gap-1.5 px-3 py-2 text-xs"
                            >
                              <Volume2 size={13} />
                              {t("lesson.listen")}
                            </button>
                            <Link
                              href={`/pelajaran/${e.lessonId}`}
                              className="btn btn-ghost gap-1.5 px-3 py-2 text-xs"
                            >
                              {t("kamus.openLesson")}
                              <ArrowRight size={13} />
                            </Link>
                            <span className="label-mono ml-auto text-ink-faint">
                              {t("kamus.fromStage")}: {e.stageTitle[lang]}
                            </span>
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({
  children,
  on,
  onClick,
}: {
  children: React.ReactNode;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
        on
          ? "border-forest bg-yellow text-forest"
          : "border-edge text-ink-soft hover:border-ink hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
