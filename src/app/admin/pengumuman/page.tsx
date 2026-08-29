"use client";

import { useMemo, useState } from "react";
import { Baby, Eye, EyeOff, Pin, PinOff, Plus, Store, Trash2, Users } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { ACCENT_BG, Button, Switch } from "@/components/ui/kit";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ANNOUNCEMENTS, type Audience } from "@/lib/data/community";
import { useAnnouncementStore, type AnnouncementDraft } from "@/lib/adminStore";
import type { Accent } from "@/lib/data/curriculum";
import { useLang, useT } from "@/lib/providers";
import { cn, formatDate } from "@/lib/utils";

const ACCENTS: Accent[] = ["yellow", "mint", "teal", "blush", "terracotta"];
const AUDIENCE_ICON = { all: Users, kids: Baby, umkm: Store } as const;

interface Row {
  id: string;
  title: string;
  body: string;
  date: string;
  audience: Audience;
  accent: Accent;
  pinned: boolean;
  published: boolean;
  isDraft: boolean;
}

export default function AdminAnnouncementsPage() {
  const t = useT();
  const { lang } = useLang();
  const { overrides, setOverride, drafts, addDraft, removeDraft, patchDraft } =
    useAnnouncementStore();
  const toast = useToast();

  const [composing, setComposing] = useState(false);

  const rows = useMemo<Row[]>(() => {
    const seeded: Row[] = ANNOUNCEMENTS.map((a) => {
      const o = overrides[a.id] ?? {};
      return {
        id: a.id,
        title: lang === "jv" ? (o.titleJv ?? a.title.jv) : (o.titleId ?? a.title.id),
        body: lang === "jv" ? (o.bodyJv ?? a.body.jv) : (o.bodyId ?? a.body.id),
        date: a.date,
        audience: a.audience,
        accent: a.accent,
        pinned: o.pinned ?? a.pinned,
        published: o.published ?? a.published,
        isDraft: false,
      };
    });

    const written: Row[] = drafts.map((d) => ({
      id: d.id,
      title: d.titleId,
      body: d.bodyId,
      date: d.date,
      audience: d.audience,
      accent: d.accent,
      pinned: d.pinned,
      published: d.published,
      isDraft: true,
    }));

    return [...written, ...seeded].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.date.localeCompare(a.date);
    });
  }, [overrides, drafts, lang]);

  const audienceLabel = (a: Audience) =>
    a === "kids" ? t("news.forKids") : a === "umkm" ? t("news.forUmkm") : t("news.forAll");

  function toggle(row: Row, field: "pinned" | "published") {
    const next = !row[field];
    if (row.isDraft) patchDraft(row.id, { [field]: next } as Partial<AnnouncementDraft>);
    else setOverride(row.id, { [field]: next });
    if (field === "published") toast(next ? t("admin.annPublish") : t("admin.annUnpublish"), "info");
    else toast(next ? t("admin.annPinned") : t("common.done"), "info");
  }

  return (
    <>
      <AdminHead
        title={t("admin.announcements")}
        sub={t("admin.announcementsSub")}
        action={
          <Button size="sm" onClick={() => setComposing(true)}>
            <Plus size={15} />
            {t("admin.annNew")}
          </Button>
        }
      />

      {rows.length === 0 ? (
        <Panel>
          <p className="px-5 py-14 text-center text-sm text-ink-faint">{t("admin.annEmpty")}</p>
        </Panel>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => {
            const Icon = AUDIENCE_ICON[row.audience];
            return (
              <li
                key={row.id}
                className={cn("paper-card overflow-hidden", !row.published && "opacity-70")}
              >
                <div className="flex">
                  <span className={cn("w-1.5 shrink-0", ACCENT_BG[row.accent])} aria-hidden="true" />
                  <div className="min-w-0 flex-1 p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "label-mono rounded-full border px-2.5 py-1",
                          row.published
                            ? "border-forest bg-mint text-forest"
                            : "border-edge text-ink-faint",
                        )}
                      >
                        {row.published ? t("admin.published") : t("admin.draft")}
                      </span>
                      {row.pinned && (
                        <span className="label-mono inline-flex items-center gap-1 rounded-full border border-forest bg-yellow px-2.5 py-1 text-forest">
                          <Pin size={10} /> {t("news.pinned")}
                        </span>
                      )}
                      <span className="label-mono inline-flex items-center gap-1.5 text-ink-faint">
                        <Icon size={11} />
                        {audienceLabel(row.audience)}
                      </span>
                      <time className="label-mono text-ink-faint" dateTime={row.date}>
                        {formatDate(row.date, lang)}
                      </time>
                      {row.isDraft && (
                        <span className="label-mono rounded-full border border-dashed border-edge px-2 py-0.5 text-ink-faint">
                          baru
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-[17px] font-bold">{row.title}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-soft">
                      {row.body}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-dashed border-edge pt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggle(row, "published")}
                      >
                        {row.published ? <EyeOff size={14} /> : <Eye size={14} />}
                        {row.published ? t("admin.annUnpublish") : t("admin.annPublish")}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => toggle(row, "pinned")}>
                        {row.pinned ? <PinOff size={14} /> : <Pin size={14} />}
                        {t("admin.annPinned")}
                      </Button>
                      {row.isDraft && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-terracotta"
                          onClick={() => {
                            removeDraft(row.id);
                            toast(t("common.delete"), "warn");
                          }}
                        >
                          <Trash2 size={14} />
                          {t("common.delete")}
                        </Button>
                      )}
                      <span className="label-mono ml-auto self-center text-ink-faint">
                        {row.id}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {composing && (
        <Composer
          onClose={() => setComposing(false)}
          onCreate={(d) => {
            addDraft(d);
            setComposing(false);
            toast(t("admin.setSaved"));
          }}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */

function Composer({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (d: AnnouncementDraft) => void;
}) {
  const t = useT();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState<Audience>("all");
  const [accent, setAccent] = useState<Accent>("yellow");
  const [pinned, setPinned] = useState(false);
  const [published, setPublished] = useState(true);

  const audienceLabel = (a: Audience) =>
    a === "kids" ? t("news.forKids") : a === "umkm" ? t("news.forUmkm") : t("news.forAll");

  return (
    <Modal
      open
      onClose={onClose}
      title={t("admin.annNew")}
      size="lg"
      footer={
        <div className="flex gap-2">
          <Button
            full
            disabled={!title.trim() || !body.trim()}
            onClick={() =>
              onCreate({
                id: `an-x${Date.now().toString(36).slice(-5)}`,
                titleId: title.trim(),
                bodyId: body.trim(),
                audience,
                accent,
                date: new Date().toISOString().slice(0, 10),
                pinned,
                published,
              })
            }
          >
            {t("common.add")}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            {t("common.cancel")}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
          <label className="block">
            <span className="label-mono mb-1.5 block text-ink-faint">{t("admin.annTitle")}</span>
            <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>

          <label className="block">
            <span className="label-mono mb-1.5 block text-ink-faint">{t("admin.annBody")}</span>
            <textarea
              className="field min-h-[120px] resize-y"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </label>

          <div>
            <span className="label-mono mb-2 block text-ink-faint">{t("admin.annAudience")}</span>
            <div className="flex gap-2">
              {(["all", "kids", "umkm"] as Audience[]).map((a) => {
                const Icon = AUDIENCE_ICON[a];
                return (
                  <button
                    key={a}
                    onClick={() => setAudience(a)}
                    className={cn(
                      "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border px-3 py-2.5 text-sm font-medium transition-colors",
                      audience === a
                        ? "border-forest bg-mint text-forest"
                        : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                    )}
                  >
                    <Icon size={14} />
                    {audienceLabel(a)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="label-mono mb-2 block text-ink-faint">Warna</span>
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

          <label className="flex items-center justify-between rounded-md border border-edge px-4 py-3">
            <span className="text-sm font-medium">{t("admin.annPinned")}</span>
            <Switch checked={pinned} onChange={setPinned} label={t("admin.annPinned")} />
          </label>

          <label className="flex items-center justify-between rounded-md border border-edge px-4 py-3">
            <span className="text-sm font-medium">{t("admin.published")}</span>
            <Switch checked={published} onChange={setPublished} label={t("admin.published")} />
          </label>
      </div>
    </Modal>
  );
}
