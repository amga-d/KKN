"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Gamepad2,
  Image as ImageIcon,
  Keyboard,
  ListChecks,
  Type,
  Volume2,
} from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { ACCENT_BG, Button, Switch } from "@/components/ui/kit";
import { Pictogram } from "@/components/doodles/Pictogram";
import { findStage, type Accent, type ItemType, type PathItem, type Question } from "@/lib/data/curriculum";
import { useContentOverrides } from "@/lib/adminStore";
import { useLang, useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

const ACCENTS: Accent[] = ["yellow", "mint", "teal", "blush", "terracotta"];
const TYPE_ICON: Record<ItemType, typeof BookOpen> = {
  lesson: BookOpen,
  quiz: ListChecks,
  game: Gamepad2,
};
const Q_ICON = {
  picture: ImageIcon,
  translate: Type,
  listen: Volume2,
  build: Keyboard,
} as const;

export default function StageEditorPage() {
  const params = useParams<{ stageId: string }>();
  const t = useT();
  const { lang } = useLang();
  const { overrides, setStage, setItem } = useContentOverrides();

  const found = findStage(params.stageId);
  const [openItem, setOpenItem] = useState<string | null>(null);

  if (!found) {
    return (
      <>
        <AdminHead title={t("admin.stageEditor")} sub={t("admin.notFound")} />
        <Link href="/admin/konten" className="btn btn-outline px-4 py-2.5 text-sm">
          <ArrowLeft size={15} />
          {t("admin.stageBack")}
        </Link>
      </>
    );
  }

  const { stage, level, track, index } = found;
  const o = overrides.stages[stage.id] ?? {};
  const accent = o.accent ?? stage.accent;
  const published = o.published ?? stage.published ?? true;
  const title = lang === "jv" ? (o.titleJv ?? stage.title.jv) : (o.titleId ?? stage.title.id);
  const desc = lang === "jv" ? (o.descJv ?? stage.desc.jv) : (o.descId ?? stage.desc.id);

  const cards = stage.items.reduce((a, i) => a + (i.cards?.length ?? 0), 0);
  const questions = stage.items.reduce((a, i) => a + (i.questions?.length ?? 0), 0);

  return (
    <>
      <Link
        href="/admin/konten"
        className="label-mono mb-5 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-ink"
      >
        <ArrowLeft size={13} />
        {t("admin.stageBack")}
      </Link>

      <AdminHead
        title={title}
        sub={desc}
        action={
          <Link href="/belajar" className="btn btn-outline px-4 py-2.5 text-sm">
            <ExternalLink size={15} />
            {t("admin.preview")}
          </Link>
        }
      />

      {/* ---------------- summary strip ---------------- */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Meta label={t("learn.level")} value={`${level.name[lang]} · ${level.cefr}`} />
        <Meta label={t("learn.stage")} value={`${index + 1}`} />
        <Meta label={t("admin.cardCount")} value={String(cards)} />
        <Meta label={t("admin.questionCount")} value={String(questions)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* ---------------- stage settings ---------------- */}
        <Panel title={t("admin.editStage")} className="self-start">
          <div className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-forest text-forest",
                  ACCENT_BG[accent],
                )}
              >
                <Pictogram name={stage.picto} className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <p className="label-mono text-ink-faint">{stage.id}</p>
                <p className="truncate text-sm font-semibold">
                  {track === "kids" ? t("ob.kid") : t("ob.umkm")}
                </p>
              </div>
            </div>

            <Field
              label={`${t("admin.stageName")} (ID)`}
              value={o.titleId ?? stage.title.id}
              onChange={(v) => setStage(stage.id, { titleId: v })}
            />
            <Field
              label={`${t("admin.stageName")} (JV)`}
              value={o.titleJv ?? stage.title.jv}
              onChange={(v) => setStage(stage.id, { titleJv: v })}
            />
            <Field
              label={`${t("admin.stageDesc")} (ID)`}
              value={o.descId ?? stage.desc.id}
              onChange={(v) => setStage(stage.id, { descId: v })}
            />
            <Field
              label={`${t("admin.stageDesc")} (JV)`}
              value={o.descJv ?? stage.desc.jv}
              onChange={(v) => setStage(stage.id, { descJv: v })}
            />

            <div>
              <p className="label-mono mb-2 text-ink-faint">Warna</p>
              <div className="flex gap-2">
                {ACCENTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setStage(stage.id, { accent: a })}
                    aria-label={a}
                    className={cn(
                      "h-9 w-9 rounded-lg border-2 transition-transform",
                      ACCENT_BG[a],
                      accent === a ? "border-ink scale-110" : "border-forest/30",
                    )}
                  />
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-md border border-edge px-4 py-3">
              <span className="text-sm font-medium">{t("admin.published")}</span>
              <Switch
                checked={published}
                onChange={(v) => setStage(stage.id, { published: v })}
                label={t("admin.published")}
              />
            </label>
          </div>
        </Panel>

        {/* ---------------- items ---------------- */}
        <div className="space-y-3">
          <h2 className="label-mono text-ink-faint">{t("admin.stageItems")}</h2>

          {stage.items.map((item) => {
            const Icon = TYPE_ICON[item.type];
            const io = overrides.items[item.id] ?? {};
            const isOpen = openItem === item.id;
            const itemTitle =
              lang === "jv" ? (io.titleJv ?? item.title.jv) : (io.titleId ?? item.title.id);

            return (
              <section key={item.id} className="paper-card overflow-hidden">
                <div className="flex flex-wrap items-center gap-3 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-edge bg-paper-2 text-ink">
                    <Icon size={17} />
                  </span>

                  <input
                    className="min-w-0 flex-1 rounded border border-transparent bg-transparent px-2 py-1.5 text-[15px] font-semibold outline-none transition-colors hover:border-edge focus:border-ink"
                    value={itemTitle}
                    onChange={(e) =>
                      setItem(
                        item.id,
                        lang === "jv" ? { titleJv: e.target.value } : { titleId: e.target.value },
                      )
                    }
                  />

                  <span className="label-mono shrink-0 rounded-full border border-edge px-2 py-0.5 text-ink-faint">
                    {item.type === "lesson"
                      ? t("admin.itemLesson")
                      : item.type === "quiz"
                        ? t("admin.itemQuiz")
                        : t("admin.itemGame")}
                  </span>

                  <label className="flex shrink-0 items-center gap-1.5">
                    <span className="label-mono text-ink-faint">xp</span>
                    <input
                      type="number"
                      className="w-16 rounded border border-edge bg-paper px-2 py-1 text-sm outline-none focus:border-ink"
                      value={io.xp ?? item.xp}
                      onChange={(e) => setItem(item.id, { xp: Number(e.target.value) })}
                    />
                  </label>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setOpenItem(isOpen ? null : item.id)}
                  >
                    {isOpen ? t("common.close") : t("common.edit")}
                  </Button>
                </div>

                {isOpen && (
                  <div className="anim-rise border-t border-dashed border-edge bg-paper-2 p-4">
                    <ItemDetail item={item} lang={lang} />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */

function ItemDetail({ item, lang }: { item: PathItem; lang: "id" | "jv" }) {
  const t = useT();

  if (item.type === "lesson") {
    return (
      <>
        <p className="label-mono mb-3 text-ink-faint">{t("admin.cardsInLesson")}</p>
        <ul className="space-y-2">
          {item.cards?.map((c) => (
            <li key={c.en} className="flex items-start gap-3 rounded-lg bg-paper p-3">
              <span
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-lg border",
                  c.picto ? "border-forest bg-mint text-forest" : "border-dashed border-edge",
                )}
              >
                {c.picto ? <Pictogram name={c.picto} className="h-6 w-6" /> : <Type size={14} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold">{c.en}</p>
                <p className="text-sm text-ink-soft">{c.meaning[lang]}</p>
                <p className="mt-1 text-xs text-ink-faint italic">&ldquo;{c.exampleEn}&rdquo;</p>
              </div>
            </li>
          ))}
        </ul>
      </>
    );
  }

  if (item.type === "quiz") {
    return (
      <>
        <p className="label-mono mb-3 text-ink-faint">{t("admin.questionsInQuiz")}</p>
        <ol className="space-y-2">
          {item.questions?.map((q, i) => (
            <li key={i} className="rounded-lg bg-paper p-3">
              <QuestionRow q={q} index={i} lang={lang} />
            </li>
          ))}
        </ol>
      </>
    );
  }

  return (
    <>
      <p className="label-mono mb-3 text-ink-faint">
        {t("admin.gameWords")} · {item.game}
      </p>
      <ul className="flex flex-wrap gap-2">
        {item.words?.map((w) => (
          <li
            key={w}
            className="rounded-md border border-edge bg-paper px-3 py-1.5 font-mono text-sm"
          >
            {w}
          </li>
        ))}
      </ul>
    </>
  );
}

function QuestionRow({ q, index, lang }: { q: Question; index: number; lang: "id" | "jv" }) {
  const Icon = Q_ICON[q.type];
  const prompt =
    q.type === "picture"
      ? q.picto
      : q.type === "translate"
        ? q.en
        : q.type === "listen"
          ? q.en
          : q.meaning[lang];
  const answer =
    q.type === "translate" ? q.options[q.answer][lang] : q.type === "build" ? q.answer : q.answer;

  return (
    <div className="flex items-start gap-3">
      <span className="label-mono w-5 shrink-0 pt-0.5 text-ink-faint">
        {String(index + 1).padStart(2, "0")}
      </span>
      <Icon size={15} className="mt-0.5 shrink-0 text-ink-faint" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium break-words">{prompt}</p>
        <p className="label-mono mt-1 text-ink-faint">
          {q.type} · {answer}
        </p>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="paper-card p-3.5">
      <p className="label-mono text-ink-faint">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold">{value}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="label-mono mb-1.5 block text-ink-faint">{label}</span>
      <input className="field" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
