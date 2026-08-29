"use client";

import { useState } from "react";
import { Check, RotateCcw, Save } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button, Switch } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import type { PlatformSettings } from "@/lib/adminStore";
import {
  DEFAULT_SETTINGS,
  usePlatformSettings,
  useContentOverrides,
  useUserOverrides,
} from "@/lib/adminStore";
import { LANGS } from "@/lib/i18n/dict";
import { useT } from "@/lib/providers";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
  const t = useT();
  const { settings, save, ready } = usePlatformSettings();
  const { clear: clearContent } = useContentOverrides();
  const { clear: clearUsers } = useUserOverrides();
  const toast = useToast();

  // `edits` stays null until the operator actually changes something, so the
  // form shows stored settings the moment they hydrate — no syncing effect.
  const [edits, setEdits] = useState<PlatformSettings | null>(null);
  const [saved, setSaved] = useState(false);

  const draft = edits ?? settings;
  const setDraft = (next: PlatformSettings) => setEdits(next);
  const dirty = ready && JSON.stringify(draft) !== JSON.stringify(settings);

  function commit() {
    save(draft);
    setEdits(null);
    toast(t("admin.setSaved"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  return (
    <>
      <AdminHead
        title={t("admin.settings")}
        sub={t("admin.settingsSub")}
        action={
          <div className="flex items-center gap-3">
            {saved && (
              <span className="anim-pop label-mono inline-flex items-center gap-1.5 rounded-full border border-forest bg-mint px-3 py-1.5 text-forest">
                <Check size={12} strokeWidth={3} />
                {t("admin.setSaved")}
              </span>
            )}
            <Button size="sm" onClick={commit} disabled={!dirty}>
              <Save size={15} />
              {t("common.save")}
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ---------- general ---------- */}
        <Panel title={t("admin.setGeneral")}>
          <div className="space-y-5 p-5">
            <label className="block">
              <span className="label-mono mb-1.5 block text-ink-faint">
                {t("admin.setPlatformName")}
              </span>
              <input
                className="field"
                value={draft.platformName}
                onChange={(e) => setDraft({ ...draft, platformName: e.target.value })}
              />
            </label>

            <div>
              <span className="label-mono mb-2 block text-ink-faint">
                {t("admin.setDefaultLang")}
              </span>
              <div className="flex gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setDraft({ ...draft, defaultLang: l.code })}
                    className={cn(
                      "flex-1 rounded-md border px-3 py-2.5 text-sm font-medium transition-colors",
                      draft.defaultLang === l.code
                        ? "border-forest bg-mint text-forest"
                        : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                    )}
                  >
                    {l.native}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        {/* ---------- learning rules ---------- */}
        <Panel title={t("admin.setLearning")}>
          <div className="space-y-5 p-5">
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="label-mono text-ink-faint">{t("admin.setHearts")}</span>
                <span className="font-display text-lg font-extrabold">{draft.hearts}</span>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((h) => (
                  <button
                    key={h}
                    onClick={() => setDraft({ ...draft, hearts: h })}
                    className={cn(
                      "h-10 flex-1 rounded-md border text-sm font-semibold transition-colors",
                      draft.hearts === h
                        ? "border-forest bg-yellow text-forest"
                        : "border-edge text-ink-soft hover:border-ink hover:text-ink",
                    )}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="label-mono text-ink-faint">{t("admin.setPassScore")}</span>
                <span className="font-display text-lg font-extrabold">{draft.passScore}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                step={5}
                value={draft.passScore}
                onChange={(e) => setDraft({ ...draft, passScore: Number(e.target.value) })}
                className="w-full accent-[var(--ink)]"
              />
            </div>

            <ToggleRow
              label={t("admin.setLevelTest")}
              checked={draft.levelTestEnabled}
              onChange={(v) => setDraft({ ...draft, levelTestEnabled: v })}
            />
          </div>
        </Panel>

        {/* ---------- registration ---------- */}
        <Panel title={t("admin.setRegistration")}>
          <div className="divide-y divide-edge">
            <div className="px-5 py-4">
              <ToggleRow
                label={t("admin.setOpenReg")}
                checked={draft.openRegistration}
                onChange={(v) => setDraft({ ...draft, openRegistration: v })}
              />
            </div>
            <div className="px-5 py-4">
              <ToggleRow
                label={t("admin.setGoogleAuth")}
                checked={draft.googleAuth}
                onChange={(v) => setDraft({ ...draft, googleAuth: v })}
              />
            </div>
          </div>
        </Panel>

        {/* ---------- data ---------- */}
        <Panel title="Data">
          <div className="space-y-3 p-5">
            <p className="text-sm leading-relaxed text-ink-soft">
              Versi tampilan ini menyimpan semua perubahan pengelola di peramban, bukan di server.
              Menghapusnya mengembalikan materi dan pengguna ke data awal.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  clearContent();
                  toast(t("admin.resetProgress"), "warn");
                }}
              >
                <RotateCcw size={14} />
                Materi
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  clearUsers();
                  toast(t("admin.resetProgress"), "warn");
                }}
              >
                <RotateCcw size={14} />
                Pengguna
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              full
              onClick={() => setDraft(DEFAULT_SETTINGS)}
              className="text-terracotta"
            >
              Kembalikan pengaturan bawaan
            </Button>
          </div>
        </Panel>
      </div>
    </>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[15px] font-medium">{label}</span>
      <Switch checked={checked} onChange={onChange} label={label} />
    </div>
  );
}
