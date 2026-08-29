"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertTriangle,
  Baby,
  Download,
  ExternalLink,
  Moon,
  RotateCcw,
  Store,
  Sun,
} from "lucide-react";
import { Button, Switch } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import { LangToggle } from "@/components/layout/Controls";
import { Squiggle } from "@/components/doodles/Sketches";
import { useProfile, useT, useTheme } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn } from "@/lib/utils";

export default function AppSettingsPage() {
  const t = useT();
  const { theme, setTheme } = useTheme();
  const { profile, update, reset } = useProfile();
  const toast = useToast();

  const [name, setName] = useState(profile.name);
  const [sound, setSound] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);

  function exportData() {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ngomong-kemajuan.json";
    a.click();
    URL.revokeObjectURL(url);
    toast(t("set.exportData"));
  }

  return (
    <div className="mx-auto max-w-[640px] px-4 pt-6 pb-16 sm:px-6">
      <header>
        <h1 className="d-md">{t("set.title")}</h1>
        <p className="mt-3 text-[16px] text-ink-soft">{t("set.sub")}</p>
        <Squiggle className="mt-5 w-20 text-ink opacity-30" />
      </header>

      {/* ---------------- appearance ---------------- */}
      <Section title={t("set.appearance")}>
        <Row label={t("common.theme")}>
          <div className="flex overflow-hidden rounded-md border border-edge">
            {(
              [
                ["light", <Sun key="s" size={15} />, "common.light"],
                ["dark", <Moon key="m" size={15} />, "common.dark"],
              ] as ["light" | "dark", React.ReactNode, StringKey][]
            ).map(([mode, icon, label]) => (
              <button
                key={mode}
                onClick={() => setTheme(mode)}
                aria-pressed={theme === mode}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors",
                  theme === mode ? "bg-yellow text-forest" : "text-ink-faint hover:text-ink",
                )}
              >
                {icon}
                {t(label)}
              </button>
            ))}
          </div>
        </Row>

        <Row label={t("common.language")}>
          <LangToggle />
        </Row>

        <Row label={t("set.motion")} hint={t("set.motionNote")}>
          <span className="label-mono rounded-full border border-edge px-2.5 py-1 text-ink-faint">
            auto
          </span>
        </Row>
      </Section>

      {/* ---------------- learning ---------------- */}
      <Section title={t("set.learningSec")}>
        <Row label={t("profile.track")}>
          <div className="flex overflow-hidden rounded-md border border-edge">
            {(
              [
                ["kids", <Baby key="k" size={15} />, "ob.kid"],
                ["umkm", <Store key="u" size={15} />, "ob.umkm"],
              ] as ["kids" | "umkm", React.ReactNode, StringKey][]
            ).map(([tr, icon, label]) => (
              <button
                key={tr}
                onClick={() => update({ track: tr, levelIndex: 0, unlockedLevels: [0] })}
                aria-pressed={profile.track === tr}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors",
                  profile.track === tr ? "bg-mint text-forest" : "text-ink-faint hover:text-ink",
                )}
              >
                {icon}
                {t(label)}
              </button>
            ))}
          </div>
        </Row>

        <Row label={t("learn.dailyGoal")}>
          <div className="flex gap-1.5">
            {[5, 10, 20, 30].map((g) => (
              <button
                key={g}
                onClick={() => update({ dailyGoal: g })}
                aria-pressed={profile.dailyGoal === g}
                className={cn(
                  "label-mono rounded-md border px-2.5 py-2 transition-colors",
                  profile.dailyGoal === g
                    ? "border-forest bg-yellow text-forest"
                    : "border-edge text-ink-faint hover:text-ink",
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </Row>

        <Row label={t("set.sound")} hint={t("set.soundNote")}>
          <Switch checked={sound} onChange={setSound} label={t("set.sound")} />
        </Row>
      </Section>

      {/* ---------------- account ---------------- */}
      <Section title={t("set.account")}>
        <div className="px-5 py-4">
          <label className="block">
            <span className="label-mono mb-1.5 block text-ink-faint">{t("set.nickname")}</span>
            <div className="flex gap-2">
              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={32}
              />
              <Button
                size="sm"
                disabled={name.trim() === "" || name === profile.name}
                onClick={() => update({ name: name.trim() })}
              >
                {t("common.save")}
              </Button>
            </div>
          </label>
        </div>

        <Row label={t("auth.email")}>
          <span className="truncate text-sm text-ink-soft">{profile.email}</span>
        </Row>

        <Row label={t("learn.levelTest")}>
          <Link
            href="/tes-level"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4"
          >
            {t("learn.takeTest")}
            <ExternalLink size={13} />
          </Link>
        </Row>
      </Section>

      {/* ---------------- data ---------------- */}
      <Section title={t("set.dataSec")}>
        <div className="space-y-3 px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[15px] font-medium">{t("set.exportData")}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{t("set.exportNote")}</p>
            </div>
            <Button variant="outline" size="sm" onClick={exportData} className="shrink-0">
              <Download size={14} />
              JSON
            </Button>
          </div>
        </div>
      </Section>

      {/* ---------------- danger ---------------- */}
      <section className="mt-8 rounded-xl border border-terracotta/50 p-5">
        <p className="label-mono inline-flex items-center gap-1.5 text-terracotta">
          <AlertTriangle size={13} />
          {t("set.dangerZone")}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{t("set.resetNote")}</p>

        {confirmReset ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              size="sm"
              className="!bg-terracotta !text-cream"
              onClick={() => {
                reset();
                setName(profile.name || "");
                setConfirmReset(false);
                toast(t("admin.resetProgress"), "warn");
              }}
            >
              <RotateCcw size={14} />
              {t("admin.deleteConfirm")}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
              {t("common.cancel")}
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="!border-terracotta !text-terracotta mt-4"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={14} />
            {t("admin.resetProgress")}
          </Button>
        )}
      </section>

      <div className="mt-8 flex flex-wrap gap-4">
        {(
          [
            ["/bantuan", "nav.help"],
            ["/privasi", "legal.privacyTitle"],
            ["/syarat", "legal.termsTitle"],
            ["/kontak", "nav.contact"],
          ] as [string, StringKey][]
        ).map(([href, key]) => (
          <Link
            key={href}
            href={href}
            className="label-mono text-ink-faint transition-colors hover:text-ink"
          >
            {t(key)}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="label-mono mb-3 text-ink-faint">{title}</h2>
      <div className="paper-card divide-y divide-edge">{children}</div>
    </section>
  );
}

function Row({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <div className="min-w-0">
        <p className="text-[15px] font-medium">{label}</p>
        {hint && <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
