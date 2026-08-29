"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Eye, EyeOff, Pencil, Plus, Search } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { ACCENT_BG, Button, Switch } from "@/components/ui/kit";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Pictogram } from "@/components/doodles/Pictogram";
import { CURRICULUM, type Accent, type Stage } from "@/lib/data/curriculum";
import { useContentOverrides } from "@/lib/adminStore";
import { useLang, useT, type Track } from "@/lib/providers";
import { cn } from "@/lib/utils";

const ACCENTS: Accent[] = ["yellow", "mint", "teal", "blush", "terracotta"];
interface StageDraft {
  id: string;
  titleId: string;
  titleJv: string;
  descId: string;
  descJv: string;
  accent: Accent;
  published: boolean;
}

export default function AdminContentPage() {
  const t = useT();
  const { lang } = useLang();
  const { overrides, setStage, addStage } = useContentOverrides();
  const toast = useToast();

  const [track, setTrack] = useState<Track>("kids");
  const [openLevel, setOpenLevel] = useState<string | null>(CURRICULUM.kids[0].id);
  const [editing, setEditing] = useState<StageDraft | null>(null);
  const [creatingIn, setCreatingIn] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const levels = CURRICULUM[track];

  const counts = useMemo(() => {
    const stages = levels.reduce((a, l) => a + l.stages.length, 0);
    const items = levels.reduce(
      (a, l) => a + l.stages.reduce((b, s) => b + s.items.length, 0),
      0,
    );
    let published = 0;
    for (const l of levels) {
      for (const st of l.stages) {
        if (overrides.stages[st.id]?.published ?? st.published ?? true) published += 1;
      }
    }
    return { stages, items, published, draft: stages - published };
  }, [levels, overrides]);

  /** Case-insensitive match across both languages of title and description. */
  const matches = (stage: Stage) => {
    const q = query.trim().toLowerCase();
    if (q === "") return true;
    const o = overrides.stages[stage.id] ?? {};
    return [
      o.titleId ?? stage.title.id,
      o.titleJv ?? stage.title.jv,
      o.descId ?? stage.desc.id,
      o.descJv ?? stage.desc.jv,
      stage.id,
    ].some((v) => v.toLowerCase().includes(q));
  };

  function setLevelPublished(levelId: string, published: boolean) {
    const level = levels.find((l) => l.id === levelId);
    if (!level) return;
    for (const st of level.stages) setStage(st.id, { published });
    toast(published ? t("admin.bulkPublish") : t("admin.bulkDraft"), published ? "ok" : "info");
  }

  function stageView(stage: Stage) {
    const o = overrides.stages[stage.id] ?? {};
    return {
      title: lang === "jv" ? (o.titleJv ?? stage.title.jv) : (o.titleId ?? stage.title.id),
      desc: lang === "jv" ? (o.descJv ?? stage.desc.jv) : (o.descId ?? stage.desc.id),
      accent: o.accent ?? stage.accent,
      published: o.published ?? stage.published ?? true,
    };
  }

  return (
    <>
      <AdminHead
        title={t("admin.content")}
        sub={t("admin.contentSub")}
        action={
          <Button
            size="sm"
            onClick={() => setCreatingIn(openLevel ?? levels[0].id)}
          >
            <Plus size={15} />
            {t("admin.addStage")}
          </Button>
        }
      />

      {/* track switch + totals */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex overflow-hidden rounded-md border border-edge">
          {(["kids", "umkm"] as Track[]).map((tr) => (
            <button
              key={tr}
              onClick={() => {
                setTrack(tr);
                setOpenLevel(CURRICULUM[tr][0].id);
                      }}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors",
                track === tr ? "bg-mint text-forest" : "text-ink-soft hover:text-ink",
              )}
            >
              {tr === "kids" ? t("ob.kid") : t("ob.umkm")}
            </button>
          ))}
        </div>
        <span className="label-mono text-ink-faint">
          {levels.length} {t("learn.level").toLowerCase()} · {counts.stages} {t("admin.stages")} ·{" "}
          {counts.items} {t("admin.items")}
        </span>

        <span className="label-mono inline-flex items-center gap-2">
          <span className="rounded-full border border-forest bg-mint px-2 py-0.5 text-forest">
            {counts.published} {t("admin.published")}
          </span>
          {counts.draft > 0 && (
            <span className="rounded-full border border-edge px-2 py-0.5 text-ink-faint">
              {counts.draft} {t("admin.draft")}
            </span>
          )}
        </span>

        <div className="relative ml-auto w-full sm:w-64">
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
          />
          <input
            className="field py-2 pl-9 text-sm"
            placeholder={t("admin.searchStage")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        {levels.map((level, li) => {
          const extras = overrides.extraStages[level.id] ?? [];
          const shown = level.stages.filter(matches);
          // A search opens every level that still has a hit, so results are
          // never hidden behind a collapsed section.
          const searching = query.trim() !== "";
          if (searching && shown.length === 0) return null;
          const expanded = searching || openLevel === level.id;

          return (
            <Panel key={level.id}>
              <button
                onClick={() => setOpenLevel(expanded ? null : level.id)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-paper-2"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-forest bg-yellow font-display text-lg font-extrabold text-forest">
                  {li + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-[17px] font-bold">{level.name[lang]}</h2>
                  <p className="label-mono mt-0.5 text-ink-faint">
                    {level.cefr} · {level.stages.length + extras.length} {t("admin.stages")}
                  </p>
                </div>
                <ChevronDown
                  size={18}
                  className={cn("shrink-0 transition-transform", expanded && "rotate-180")}
                />
              </button>

              {expanded && (
                <div className="flex flex-wrap gap-2 border-t border-edge bg-paper-2 px-5 py-2.5">
                  <button
                    onClick={() => setLevelPublished(level.id, true)}
                    className="label-mono inline-flex items-center gap-1.5 rounded-full border border-edge px-2.5 py-1 text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    <Eye size={12} /> {t("admin.bulkPublish")}
                  </button>
                  <button
                    onClick={() => setLevelPublished(level.id, false)}
                    className="label-mono inline-flex items-center gap-1.5 rounded-full border border-edge px-2.5 py-1 text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    <EyeOff size={12} /> {t("admin.bulkDraft")}
                  </button>
                  <span className="label-mono ml-auto self-center text-ink-faint">
                    {shown.length}/{level.stages.length} {t("admin.stages")}
                  </span>
                </div>
              )}

              {expanded && (
                <ul className="divide-y divide-edge border-t border-edge">
                  {shown.map((stage, si) => {
                    const v = stageView(stage);
                    return (
                      <li key={stage.id}>
                        <div className="flex items-center gap-3 px-5 py-3.5">
                          <span className="label-mono w-6 shrink-0 text-ink-faint">
                            {String(si + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-forest text-forest",
                              ACCENT_BG[v.accent],
                            )}
                          >
                            <Pictogram name={stage.picto} className="h-5 w-5" />
                          </span>

                          <Link
                            href={`/admin/konten/${stage.id}`}
                            className="min-w-0 flex-1"
                          >
                            <p className="truncate text-sm font-semibold">{v.title}</p>
                            <p className="truncate text-xs text-ink-faint">{v.desc}</p>
                          </Link>

                          <span
                            className={cn(
                              "label-mono hidden shrink-0 rounded-full border px-2 py-0.5 sm:inline-flex",
                              v.published
                                ? "border-forest bg-mint text-forest"
                                : "border-edge text-ink-faint",
                            )}
                          >
                            {v.published ? t("admin.published") : t("admin.draft")}
                          </span>

                          <span className="label-mono hidden shrink-0 text-ink-faint md:inline">
                            {stage.items.length} {t("admin.items")}
                          </span>

                          <button
                            onClick={() =>
                              setEditing({
                                id: stage.id,
                                titleId: overrides.stages[stage.id]?.titleId ?? stage.title.id,
                                titleJv: overrides.stages[stage.id]?.titleJv ?? stage.title.jv,
                                descId: overrides.stages[stage.id]?.descId ?? stage.desc.id,
                                descJv: overrides.stages[stage.id]?.descJv ?? stage.desc.jv,
                                accent: v.accent,
                                published: v.published,
                              })
                            }
                            aria-label={t("admin.editStage")}
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink"
                          >
                            <Pencil size={14} />
                          </button>

                          <Link
                            href={`/admin/konten/${stage.id}`}
                            aria-label={t("admin.stageEditor")}
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink"
                          >
                            <ChevronRight size={15} />
                          </Link>
                        </div>

                      </li>
                    );
                  })}

                  {extras.map((ex, i) => (
                    <li key={ex.id} className="flex items-center gap-3 px-5 py-3.5">
                      <span className="label-mono w-6 shrink-0 text-ink-faint">
                        {String(level.stages.length + i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-dashed border-forest text-forest",
                          ACCENT_BG[ex.accent],
                        )}
                      >
                        <Plus size={16} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {lang === "jv" ? ex.titleJv : ex.titleId}
                        </p>
                        <p className="label-mono text-ink-faint">{ex.id}</p>
                      </div>
                      <span className="label-mono shrink-0 rounded-full border border-edge px-2 py-0.5 text-ink-faint">
                        {t("admin.draft")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          );
        })}
      </div>

      {query.trim() !== "" &&
        levels.every((l) => l.stages.filter(matches).length === 0) && (
          <Panel>
            <div className="px-5 py-12 text-center">
              <p className="text-sm text-ink-faint">{t("admin.noResults")}</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={() => setQuery("")}>
                {t("admin.clearFilters")}
              </Button>
            </div>
          </Panel>
        )}

      {/* ---------- edit stage ---------- */}
      {editing && (
        <Modal open onClose={() => setEditing(null)} title={t("admin.editStage")}>
          <div className="space-y-4">
            <TextField
              label={`${t("admin.stageName")} (ID)`}
              value={editing.titleId}
              onChange={(v) => setEditing({ ...editing, titleId: v })}
            />
            <TextField
              label={`${t("admin.stageName")} (JV)`}
              value={editing.titleJv}
              onChange={(v) => setEditing({ ...editing, titleJv: v })}
            />
            <TextField
              label={`${t("admin.stageDesc")} (ID)`}
              value={editing.descId}
              onChange={(v) => setEditing({ ...editing, descId: v })}
            />
            <TextField
              label={`${t("admin.stageDesc")} (JV)`}
              value={editing.descJv}
              onChange={(v) => setEditing({ ...editing, descJv: v })}
            />

            <div>
              <p className="label-mono mb-2 text-ink-faint">Warna</p>
              <div className="flex gap-2">
                {ACCENTS.map((a) => (
                  <button
                    key={a}
                    onClick={() => setEditing({ ...editing, accent: a })}
                    aria-label={a}
                    className={cn(
                      "h-9 w-9 rounded-lg border-2 transition-transform",
                      ACCENT_BG[a],
                      editing.accent === a ? "border-ink scale-110" : "border-forest/30",
                    )}
                  />
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-md border border-edge px-4 py-3">
              <span className="text-sm font-medium">{t("admin.published")}</span>
              <Switch
                checked={editing.published}
                onChange={(v) => setEditing({ ...editing, published: v })}
              />
            </label>
          </div>

          <div className="mt-6 flex gap-2">
            <Button
              full
              onClick={() => {
                setStage(editing.id, {
                  titleId: editing.titleId,
                  titleJv: editing.titleJv,
                  descId: editing.descId,
                  descJv: editing.descJv,
                  accent: editing.accent,
                  published: editing.published,
                });
                setEditing(null);
                toast(t("admin.setSaved"));
              }}
            >
              {t("admin.saveChanges")}
            </Button>
            <Button variant="ghost" onClick={() => setEditing(null)}>
              {t("common.cancel")}
            </Button>
          </div>
        </Modal>
      )}

      {/* ---------- new stage ---------- */}
      {creatingIn && (
        <NewStageModal
          levelId={creatingIn}
          onClose={() => setCreatingIn(null)}
          onCreate={(draft) => {
            addStage(creatingIn, draft);
            setOpenLevel(creatingIn);
            setCreatingIn(null);
            toast(t("admin.setSaved"));
          }}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

function NewStageModal({
  levelId,
  onClose,
  onCreate,
}: {
  levelId: string;
  onClose: () => void;
  onCreate: (d: { id: string; titleId: string; titleJv: string; accent: Accent }) => void;
}) {
  const t = useT();
  const [titleId, setTitleId] = useState("");
  const [titleJv, setTitleJv] = useState("");
  const [accent, setAccent] = useState<Accent>("mint");

  return (
    <Modal open onClose={onClose} title={t("admin.newStage")}>
      <p className="label-mono mb-4 text-ink-faint">{levelId}</p>
      <div className="space-y-4">
        <TextField label={`${t("admin.stageName")} (ID)`} value={titleId} onChange={setTitleId} />
        <TextField label={`${t("admin.stageName")} (JV)`} value={titleJv} onChange={setTitleJv} />
        <div>
          <p className="label-mono mb-2 text-ink-faint">Warna</p>
          <div className="flex gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a}
                onClick={() => setAccent(a)}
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
      </div>

      <div className="mt-6 flex gap-2">
        <Button
          full
          disabled={!titleId.trim()}
          onClick={() =>
            onCreate({
              id: `${levelId}-x${Date.now().toString(36).slice(-4)}`,
              titleId: titleId.trim(),
              titleJv: titleJv.trim() || titleId.trim(),
              accent,
            })
          }
        >
          {t("common.add")}
        </Button>
        <Button variant="ghost" onClick={onClose}>
          {t("common.cancel")}
        </Button>
      </div>
    </Modal>
  );
}

function TextField({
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
