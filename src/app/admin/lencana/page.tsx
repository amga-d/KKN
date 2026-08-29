"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Sparkles, Trash2, Users } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { ACCENT_BG, Button, Switch } from "@/components/ui/kit";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { BADGES, type Badge } from "@/lib/data/badges";
import { useBadgeOverrides, useCustomBadges, type CustomBadge } from "@/lib/adminStore";
import type { Accent } from "@/lib/data/curriculum";
import { useLang, useT } from "@/lib/providers";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

const ACCENTS: Accent[] = ["yellow", "mint", "teal", "blush", "terracotta"];
type Scope = "all" | "kids" | "umkm";

/** A seeded badge and an operator-created one, flattened to one shape. */
interface Row {
  id: string;
  name: string;
  howTo: string;
  accent: Accent;
  scope: Scope;
  holders: number;
  active: boolean;
  custom: boolean;
  icon: Badge["icon"] | null;
}

export default function AdminBadgesPage() {
  const t = useT();
  const { lang } = useLang();
  const toast = useToast();
  const { overrides, setBadge } = useBadgeOverrides();
  const { customBadges, add, remove, patch } = useCustomBadges();
  const supabase = useMemo(() => createClient(), []);

  const [badgeCounts, setBadgeCounts] = useState<Record<string, number>>({});
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<"all" | "kids" | "umkm">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [composing, setComposing] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadHolders() {
      try {
        const { data, error } = await supabase.from("profiles").select("badges");
        if (!active) return;
        if (!error && data) {
          const counts: Record<string, number> = {};
          for (const row of data) {
            const badges = Array.isArray(row.badges) ? (row.badges as string[]) : [];
            for (const b of badges) {
              counts[b] = (counts[b] || 0) + 1;
            }
          }
          setBadgeCounts(counts);
        }
      } catch {}
    }
    loadHolders();
    return () => {
      active = false;
    };
  }, [supabase]);

  const rows = useMemo<Row[]>(() => {
    const seeded: Row[] = BADGES.map((b) => {
      const o = overrides[b.id] ?? {};
      return {
        id: b.id,
        name: lang === "jv" ? (o.nameJv ?? b.name.jv) : (o.nameId ?? b.name.id),
        howTo: lang === "jv" ? (o.howToJv ?? b.howTo.jv) : (o.howToId ?? b.howTo.id),
        accent: o.accent ?? b.accent,
        scope: b.scope,
        holders: badgeCounts[b.id] ?? 0,
        active: o.active ?? true,
        custom: false,
        icon: b.icon,
      };
    });

    const made: Row[] = customBadges.map((b) => ({
      id: b.id,
      name: lang === "jv" ? b.nameJv : b.nameId,
      howTo: lang === "jv" ? b.howToJv : b.howToId,
      accent: b.accent,
      scope: b.scope,
      holders: badgeCounts[b.id] ?? 0,
      active: true,
      custom: true,
      icon: null,
    }));

    const q = query.trim().toLowerCase();
    return [...made, ...seeded].filter(
      (r) =>
        (scope === "all" || r.scope === scope || r.scope === "all") &&
        (q === "" || r.name.toLowerCase().includes(q) || r.howTo.toLowerCase().includes(q)),
    );
  }, [overrides, customBadges, badgeCounts, lang, query, scope]);

  const open = openId ? rows.find((r) => r.id === openId) ?? null : null;
  const openOverride = openId ? (overrides[openId] ?? {}) : {};
  const openSeed = openId ? BADGES.find((b) => b.id === openId) : undefined;
  const openCustom = openId ? customBadges.find((b) => b.id === openId) : undefined;

  const maxHolders = Math.max(...BADGES.map((b) => b.holders), 1);

  function setOpenField(field: "name" | "howTo", langKey: "id" | "jv", value: string) {
    if (!openId) return;
    if (openCustom) {
      patch(openId, field === "name"
        ? (langKey === "id" ? { nameId: value } : { nameJv: value })
        : (langKey === "id" ? { howToId: value } : { howToJv: value }));
    } else {
      setBadge(openId, field === "name"
        ? (langKey === "id" ? { nameId: value } : { nameJv: value })
        : (langKey === "id" ? { howToId: value } : { howToJv: value }));
    }
  }

  return (
    <>
      <AdminHead
        title={t("admin.badges")}
        sub={t("admin.badgesSub")}
        action={
          <Button size="sm" onClick={() => setComposing(true)}>
            <Plus size={15} />
            {t("admin.addBadge")}
          </Button>
        }
      />

      <Panel className="mb-4">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-faint"
            />
            <input
              className="field pl-9"
              placeholder={t("common.search")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {(
              [
                ["all", t("common.all")],
                ["kids", t("ob.kid")],
                ["umkm", t("ob.umkm")],
              ] as [typeof scope, string][]
            ).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setScope(v)}
                aria-pressed={scope === v}
                className={cn(
                  "rounded-md border px-3 py-2 text-sm font-medium transition-colors",
                  scope === v
                    ? "border-forest bg-mint text-forest"
                    : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <span className="label-mono shrink-0 text-ink-faint">
            {rows.length} {t("admin.badges").toLowerCase()}
          </span>
        </div>
      </Panel>

      {rows.length === 0 ? (
        <Panel>
          <p className="px-5 py-14 text-center text-sm text-ink-faint">{t("admin.noResults")}</p>
        </Panel>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((b) => {
            const Icon = b.icon;
            return (
              <button
                key={b.id}
                onClick={() => setOpenId(b.id)}
                className={cn(
                  "paper-card flex gap-4 p-4 text-left transition-colors hover:border-ink",
                  !b.active && "opacity-55",
                )}
              >
                <span
                  className={cn(
                    "grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-forest text-forest",
                    ACCENT_BG[b.accent],
                  )}
                >
                  {Icon ? <Icon size={26} strokeWidth={1.8} /> : <Sparkles size={24} strokeWidth={1.8} />}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 truncate text-[15px] font-semibold">
                    {b.name}
                    {b.custom && (
                      <span className="label-mono shrink-0 rounded-full border border-dashed border-edge px-1.5 py-0.5 text-ink-faint">
                        {t("admin.badgeCustom")}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                    {b.howTo}
                  </p>

                  <div className="mt-2.5 flex items-center gap-2">
                    <Users size={12} className="text-ink-faint" />
                    <span className="label-mono text-ink-faint">
                      {b.holders} {t("admin.badgeHolders")}
                    </span>
                    {b.scope !== "all" && (
                      <span className="label-mono rounded-full border border-edge px-1.5 py-0.5 text-ink-faint">
                        {b.scope}
                      </span>
                    )}
                  </div>

                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-3">
                    <div
                      className={cn("h-full rounded-full", ACCENT_BG[b.accent])}
                      style={{ width: `${(b.holders / maxHolders) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ---------------- edit ---------------- */}
      <Modal open={Boolean(open)} onClose={() => setOpenId(null)} title={open?.name} size="md">
        {open && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span
                className={cn(
                  "grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-forest text-forest",
                  ACCENT_BG[open.accent],
                )}
              >
                {open.icon ? (
                  <open.icon size={30} strokeWidth={1.8} />
                ) : (
                  <Sparkles size={28} strokeWidth={1.8} />
                )}
              </span>
              <p className="label-mono text-ink-faint">
                {open.holders} {t("admin.badgeHolders")} · {open.id}
              </p>
            </div>

            <Text
              label="Nama (ID)"
              value={openCustom ? openCustom.nameId : (openOverride.nameId ?? openSeed?.name.id ?? "")}
              onChange={(v) => setOpenField("name", "id", v)}
            />
            <Text
              label="Nama (JV)"
              value={openCustom ? openCustom.nameJv : (openOverride.nameJv ?? openSeed?.name.jv ?? "")}
              onChange={(v) => setOpenField("name", "jv", v)}
            />
            <Text
              label={`${t("badges.howTo")} (ID)`}
              value={openCustom ? openCustom.howToId : (openOverride.howToId ?? openSeed?.howTo.id ?? "")}
              onChange={(v) => setOpenField("howTo", "id", v)}
            />
            <Text
              label={`${t("badges.howTo")} (JV)`}
              value={openCustom ? openCustom.howToJv : (openOverride.howToJv ?? openSeed?.howTo.jv ?? "")}
              onChange={(v) => setOpenField("howTo", "jv", v)}
            />

            <div>
              <p className="label-mono mb-2 text-ink-faint">Warna</p>
              <div className="flex gap-2">
                {ACCENTS.map((a) => (
                  <button
                    key={a}
                    onClick={() =>
                      openCustom ? patch(open.id, { accent: a }) : setBadge(open.id, { accent: a })
                    }
                    aria-label={a}
                    className={cn(
                      "h-9 w-9 rounded-lg border-2 transition-transform",
                      ACCENT_BG[a],
                      open.accent === a ? "border-ink scale-110" : "border-forest/30",
                    )}
                  />
                ))}
              </div>
            </div>

            {!openCustom && (
              <label className="flex items-center justify-between rounded-md border border-edge px-4 py-3">
                <span className="text-sm font-medium">{t("admin.published")}</span>
                <Switch
                  checked={openOverride.active ?? true}
                  onChange={(v) => {
                    setBadge(open.id, { active: v });
                    toast(v ? t("admin.annPublish") : t("admin.annUnpublish"), "info");
                  }}
                  label={t("admin.published")}
                />
              </label>
            )}

            {openCustom && (
              <Button
                variant="ghost"
                full
                className="text-terracotta"
                onClick={() => {
                  remove(open.id);
                  setOpenId(null);
                  toast(t("admin.badgeRemoved"), "warn");
                }}
              >
                <Trash2 size={15} />
                {t("admin.badgeDelete")}
              </Button>
            )}
          </div>
        )}
      </Modal>

      {/* ---------------- create ---------------- */}
      <BadgeComposer
        open={composing}
        onClose={() => setComposing(false)}
        onCreate={(b) => {
          add(b);
          setComposing(false);
          toast(t("admin.badgeCreated"));
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */

function BadgeComposer({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (b: CustomBadge) => void;
}) {
  const t = useT();
  const [nameId, setNameId] = useState("");
  const [nameJv, setNameJv] = useState("");
  const [howToId, setHowToId] = useState("");
  const [howToJv, setHowToJv] = useState("");
  const [accent, setAccent] = useState<Accent>("yellow");
  const [scope, setScope] = useState<Scope>("all");

  const valid = nameId.trim() !== "" && howToId.trim() !== "";

  function create() {
    onCreate({
      id: `b-x${Date.now().toString(36).slice(-5)}`,
      nameId: nameId.trim(),
      nameJv: nameJv.trim() || nameId.trim(),
      howToId: howToId.trim(),
      howToJv: howToJv.trim() || howToId.trim(),
      accent,
      scope,
    });
    setNameId("");
    setNameJv("");
    setHowToId("");
    setHowToJv("");
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("admin.badgeNew")}
      size="md"
      footer={
        <div className="flex gap-2">
          <Button full disabled={!valid} onClick={create}>
            {t("common.add")}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            {t("common.cancel")}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Text label="Nama (ID)" value={nameId} onChange={setNameId} />
        <Text label="Nama (JV)" value={nameJv} onChange={setNameJv} />
        <Text label={`${t("badges.howTo")} (ID)`} value={howToId} onChange={setHowToId} />
        <Text label={`${t("badges.howTo")} (JV)`} value={howToJv} onChange={setHowToJv} />

        <div>
          <p className="label-mono mb-2 text-ink-faint">{t("admin.badgeScope")}</p>
          <div className="flex gap-2">
            {(
              [
                ["all", t("common.all")],
                ["kids", t("ob.kid")],
                ["umkm", t("ob.umkm")],
              ] as [Scope, string][]
            ).map(([v, l]) => (
              <button
                key={v}
                onClick={() => setScope(v)}
                aria-pressed={scope === v}
                className={cn(
                  "flex-1 rounded-md border px-3 py-2.5 text-sm font-medium transition-colors",
                  scope === v
                    ? "border-forest bg-mint text-forest"
                    : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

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
    </Modal>
  );
}

function Text({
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
