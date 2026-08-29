"use client";

import { ArrowRight, MessageSquare, Store, User } from "lucide-react";
import { PageHero, PageSection, PublicShell } from "@/components/layout/PublicShell";
import { ButtonLink, Tag } from "@/components/ui/kit";
import { Pictogram, type PictoName } from "@/components/doodles/Pictogram";
import { Scribble, Squiggle } from "@/components/doodles/Sketches";
import { CURRICULUM } from "@/lib/data/curriculum";
import { glossaryFor } from "@/lib/data/glossary";
import { useLang, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

const POINTS: { title: StringKey; body: StringKey; picto: PictoName }[] = [
  { title: "umkm.point1Title", body: "umkm.point1Body", picto: "cup" },
  { title: "umkm.point2Title", body: "umkm.point2Body", picto: "money" },
  { title: "umkm.point3Title", body: "umkm.point3Body", picto: "phone" },
  { title: "umkm.point4Title", body: "umkm.point4Body", picto: "camera" },
];

/** A real counter exchange, shown as a transcript rather than a feature card. */
const SCRIPT: { who: "seller" | "buyer"; en: string; id: string; jv: string }[] = [
  { who: "buyer", en: "Hello, do you have bags?", id: "Halo, ada tas?", jv: "Halo, ana tas?" },
  {
    who: "seller",
    en: "Welcome! Yes, all of them are handmade.",
    id: "Selamat datang! Ada, semuanya buatan tangan.",
    jv: "Sugeng rawuh! Wonten, sedaya gaweyan tangan.",
  },
  { who: "buyer", en: "How much is this one?", id: "Yang ini berapa?", jv: "Sing iki pinten?" },
  {
    who: "seller",
    en: "It is twenty five thousand rupiah.",
    id: "Dua puluh lima ribu rupiah.",
    jv: "Selawe ewu rupiah.",
  },
  { who: "buyer", en: "Can I pay by QRIS?", id: "Bisa bayar QRIS?", jv: "Saged mbayar QRIS?" },
  {
    who: "seller",
    en: "Yes, we accept QRIS. Thank you, come again!",
    id: "Bisa, kami terima QRIS. Terima kasih, datang lagi ya!",
    jv: "Saged, kula nampi QRIS. Matur nuwun, rawuh malih nggih!",
  },
];

export default function UmkmTrackPage() {
  const t = useT();
  const { lang } = useLang();

  const levels = CURRICULUM.umkm;
  const stageCount = levels.reduce((a, l) => a + l.stages.length, 0);
  const words = glossaryFor("umkm");
  const phrases = words.filter((w) => w.kind === "phrase").slice(0, 10);

  return (
    <PublicShell>
      <PageHero
        eyebrow={t("umkm.eyebrow")}
        title={
          <>
            {t("umkm.title1")} <span className="marker">{t("umkm.title2")}</span>
          </>
        }
        sub={t("umkm.sub")}
        accent="teal"
        aside={
          <div className="w-full max-w-sm">
            <div className="paper-card overflow-hidden">
              <div className="flex items-center gap-2 border-b border-edge bg-paper-2 px-4 py-2.5">
                <MessageSquare size={14} className="text-ink-faint" />
                <span className="label-mono text-ink-faint">di meja kasir</span>
              </div>
              <div className="space-y-3 p-4">
                {SCRIPT.slice(0, 3).map((line, i) => (
                  <Bubble key={i} line={line} lang={lang} compact />
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* ---------------- stats strip ---------------- */}
      <section className="border-b border-edge bg-paper-2">
        <dl className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-edge px-5 sm:grid-cols-4">
          {[
            { v: String(levels.length), k: t("track.levels") },
            { v: String(stageCount), k: t("track.stages") },
            { v: String(words.length), k: t("track.words") },
            { v: "3", k: t("track.games") },
          ].map((s) => (
            <div key={s.k} className="px-4 py-6 text-center first:pl-0 last:pr-0">
              <dd className="font-display text-3xl leading-none font-extrabold tracking-[0.02em]">
                {s.v}
              </dd>
              <dt className="label-mono mt-2 text-ink-faint">{s.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- the transcript, full ---------------- */}
      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Tag accent="yellow" className="mb-5">
              satu transaksi penuh
            </Tag>
            <h2 className="d-md">{t("umkm.whatTitle")}</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("umkm.whatSub")}</p>
            <Scribble className="mt-8 w-32 text-ink opacity-25" />

            <ol className="mt-8 space-y-5">
              {POINTS.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-edge bg-paper-2 text-ink">
                    <Pictogram name={p.picto} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold">
                      <span className="label-mono mr-2 text-ink-faint">0{i + 1}</span>
                      {t(p.title)}
                    </p>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t(p.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="paper-card overflow-hidden self-start">
            <div className="flex items-center gap-2 border-b border-edge bg-paper-2 px-5 py-3">
              <MessageSquare size={15} className="text-ink-faint" />
              <span className="label-mono text-ink-faint">contoh percakapan lengkap</span>
            </div>
            <div className="space-y-4 p-5">
              {SCRIPT.map((line, i) => (
                <Bubble key={i} line={line} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </PageSection>

      {/* ---------------- curriculum as a compact ledger ---------------- */}
      <PageSection tone="raised">
        <div className="max-w-xl">
          <h2 className="d-md">{t("track.curriculumTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            {t("track.curriculumSub")}
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-edge bg-paper">
          {levels.map((level, li) => (
            <div key={level.id} className="border-b border-edge last:border-b-0">
              <div className="flex flex-wrap items-center gap-3 bg-paper-2 px-5 py-3.5">
                <span className="grid h-8 w-8 place-items-center rounded-md border border-forest bg-yellow font-display text-xs font-extrabold text-forest">
                  {li + 1}
                </span>
                <h3 className="text-[16px] font-bold">{level.name[lang]}</h3>
                <span className="label-mono rounded-full border border-edge px-2 py-0.5 text-ink-faint">
                  {level.cefr}
                </span>
                <span className="label-mono ml-auto text-ink-faint">
                  {level.stages.length} {t("track.stages")}
                </span>
              </div>

              <ul className="divide-y divide-dashed divide-edge">
                {level.stages.map((stage, si) => (
                  <li key={stage.id} className="flex items-center gap-4 px-5 py-3.5">
                    <span className="label-mono w-6 shrink-0 text-ink-faint">
                      {String(si + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-forest text-forest",
                        stage.accent === "yellow" && "bg-yellow",
                        stage.accent === "mint" && "bg-mint",
                        stage.accent === "teal" && "bg-teal",
                        stage.accent === "blush" && "bg-blush",
                        stage.accent === "terracotta" && "bg-terracotta",
                      )}
                    >
                      <Pictogram name={stage.picto} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-semibold">
                        {stage.title[lang]}
                      </span>
                      <span className="block truncate text-xs text-ink-soft">
                        {stage.desc[lang]}
                      </span>
                    </span>
                    <span className="label-mono hidden shrink-0 text-ink-faint sm:block">
                      {stage.items.length} {t("admin.items")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>

      {/* ---------------- phrasebook ---------------- */}
      <PageSection>
        <div className="max-w-xl">
          <h2 className="d-md">{t("track.phrasebookTitle")}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            {t("track.phrasebookSub")}
          </p>
        </div>

        <dl className="mt-10 divide-y divide-edge border-y border-edge">
          {phrases.map((p) => (
            <div key={p.en} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8">
              <dt className="w-full max-w-xs shrink-0 text-[16px] font-semibold">{p.en}</dt>
              <dd className="text-[15px] text-ink-soft">{p.meaning[lang]}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/daftar" size="lg">
            {t("track.startCta")}
            <ArrowRight size={17} />
          </ButtonLink>
          <ButtonLink href="/kamus" variant="outline" size="lg">
            {t("nav.dictionary")}
          </ButtonLink>
        </div>
      </PageSection>

      {/* ---------------- cross link ---------------- */}
      <PageSection tone="raised">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Tag accent="mint" className="mb-3">
              {t("track.otherTrack")}
            </Tag>
            <h2 className="d-sm">{t("landing.kidsTitle")}</h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-soft">
              {t("landing.kidsDesc")}
            </p>
          </div>
          <ButtonLink href="/untuk-anak" variant="outline" size="lg" className="shrink-0">
            {t("track.seeOther")}
            <ArrowRight size={17} />
          </ButtonLink>
        </div>
        <Squiggle className="mt-8 w-24 text-ink opacity-25" />
      </PageSection>
    </PublicShell>
  );
}

function Bubble({
  line,
  lang,
  compact,
}: {
  line: { who: "seller" | "buyer"; en: string; id: string; jv: string };
  lang: "id" | "jv";
  compact?: boolean;
}) {
  const isSeller = line.who === "seller";
  return (
    <div className={cn("flex gap-3", isSeller && "flex-row-reverse")}>
      <span
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full border",
          isSeller ? "border-forest bg-mint text-forest" : "border-edge bg-paper-2 text-ink-soft",
        )}
        aria-hidden="true"
      >
        {isSeller ? <Store size={15} /> : <User size={15} />}
      </span>
      <div
        className={cn(
          "max-w-[80%] rounded-xl border px-3.5 py-2.5",
          isSeller
            ? "border-forest bg-mint text-forest"
            : "border-edge bg-paper-2 text-ink",
        )}
      >
        <p className={cn("font-medium", compact ? "text-sm" : "text-[15px]")}>{line.en}</p>
        {!compact && (
          <p className="mt-1 text-xs leading-relaxed opacity-75">{line[lang]}</p>
        )}
      </div>
    </div>
  );
}
