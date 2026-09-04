"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Baby,
  BookOpen,
  ChevronRight,
  Flame,
  LogOut,
  Pencil,
  RotateCcw,
  Star,
  Store,
  Target,
} from "lucide-react";
import { ACCENT_BG, Button, ProgressBar } from "@/components/ui/kit";
import { Modal } from "@/components/ui/Modal";
import { LangToggle, ThemeToggle } from "@/components/layout/Controls";
import { BADGES } from "@/lib/data/badges";
import { CURRICULUM } from "@/lib/data/curriculum";
import { useLang, useProfile, useT } from "@/lib/providers";
import { cn, formatDate } from "@/lib/utils";
import type { StringKey } from "@/lib/i18n/dict";

export default function ProfilePage() {
  const t = useT();
  const router = useRouter();
  const { lang } = useLang();
  const { profile, update, switchTrack, reset, signOut } = useProfile();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [switchOpen, setSwitchOpen] = useState(false);

  const otherTrack = profile.track === "kids" ? "umkm" : "kids";
  const otherTrackLabel = otherTrack === "kids" ? t("ob.kid") : t("ob.umkm");
  const hasOtherProgress = Boolean(profile.trackData?.[otherTrack]);

  const level = CURRICULUM[profile.track][Math.min(profile.levelIndex, 2)];
  const owned = BADGES.filter((b) => profile.badges.includes(b.id));
  const lessonsDone = profile.completed.filter((c) => c.includes("-l")).length;
  const goalXp = profile.dailyGoal * 5;

  const DAY_KEYS: StringKey[] = [
    "profile.mon",
    "profile.tue",
    "profile.wed",
    "profile.thu",
    "profile.fri",
    "profile.sat",
    "profile.sun",
  ];
  const todayIdx = (new Date().getDay() + 6) % 7;
  const maxDay = Math.max(...profile.weekXp, goalXp, 1);

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      {/* ---------- identity card, styled like a school report cover ---------- */}
      <header className="paper-card relative overflow-hidden p-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0 31px, var(--rule) 31px 32px)",
          }}
          aria-hidden="true"
        />
        <div className="relative flex items-start gap-5">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-forest bg-mint font-display text-3xl font-extrabold text-forest">
            {profile.name.trim().charAt(0).toUpperCase() || "?"}
          </span>

          <div className="min-w-0 flex-1">
            {editing ? (
              <div className="flex gap-2">
                <input
                  className="field py-2"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  autoFocus
                />
                <Button
                  size="sm"
                  onClick={() => {
                    update({ name: draftName.trim() || profile.name });
                    setEditing(false);
                  }}
                >
                  {t("common.save")}
                </Button>
              </div>
            ) : (
              <h1 className="d-sm truncate">{profile.name}</h1>
            )}

            <p className="label-mono mt-1.5 truncate text-ink-faint">
              {profile.username ? `@${profile.username}` : profile.email}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-forest bg-yellow px-2.5 py-1 text-forest">
                {profile.track === "kids" ? <Baby size={12} /> : <Store size={12} />}
                <span className="label-mono">
                  {profile.track === "kids" ? t("ob.kid") : t("ob.umkm")}
                </span>
              </span>
              <span className="label-mono rounded-full border border-edge px-2.5 py-1 text-ink-soft">
                {t("learn.level")} {profile.levelIndex + 1} · {level.cefr}
              </span>
            </div>
          </div>

          {!editing && (
            <button
              onClick={() => {
                setDraftName(profile.name);
                setEditing(true);
              }}
              aria-label={t("profile.editProfile")}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-edge text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              <Pencil size={15} />
            </button>
          )}
        </div>

        <p className="label-mono relative mt-5 border-t border-dashed border-edge pt-4 text-ink-faint">
          {t("profile.joined")} {formatDate(profile.joinedAt, lang)}
        </p>
      </header>

      {/* ---------- stats ---------- */}
      <section className="mt-8">
        <h2 className="label-mono mb-4 text-ink-faint">{t("profile.stats")}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard icon={<Star size={16} />} value={profile.xp} label={t("profile.totalXp")} accent="yellow" />
          <StatCard
            icon={<Flame size={16} />}
            value={profile.streak}
            label={`${t("profile.streak")} (${t("profile.days")})`}
            accent="terracotta"
          />
          <StatCard icon={<BookOpen size={16} />} value={lessonsDone} label={t("profile.lessonsDone")} accent="mint" />
          <StatCard icon={<Target size={16} />} value={owned.length} label={t("app.badges")} accent="teal" />
        </div>
      </section>

      {/* ---------- week strip: a bar chart drawn as pencil columns ---------- */}
      <section className="mt-8">
        <h2 className="label-mono mb-4 text-ink-faint">{t("profile.weekActivity")}</h2>
        <div className="paper-card p-5">
          <div className="flex h-32 items-end gap-2">
            {profile.weekXp.map((xp, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <span className="label-mono text-ink-faint">{xp || ""}</span>
                <span
                  className={cn(
                    "w-full rounded-t-md border border-b-0",
                    xp >= goalXp
                      ? "border-forest bg-yellow"
                      : xp > 0
                        ? "border-forest bg-mint"
                        : "border-dashed border-edge bg-transparent",
                  )}
                  style={{ height: `${Math.max(4, (xp / maxDay) * 88)}px` }}
                />
                <span
                  className={cn(
                    "label-mono",
                    i === todayIdx ? "font-bold text-ink" : "text-ink-faint",
                  )}
                >
                  {t(DAY_KEYS[i])}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-dashed border-edge pt-4">
            <div className="mb-2 flex items-baseline justify-between">
              <span className="label-mono text-ink-faint">{t("learn.dailyGoal")}</span>
              <span className="text-sm font-semibold">
                {profile.weekXp[todayIdx] ?? 0}/{goalXp} {t("common.xp")}
              </span>
            </div>
            <ProgressBar value={profile.weekXp[todayIdx] ?? 0} max={goalXp} tone="yellow" />
          </div>
        </div>
      </section>

      {/* ---------- badges preview ---------- */}
      <section className="mt-8">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="label-mono text-ink-faint">{t("profile.myBadges")}</h2>
          <Link href="/lencana" className="text-sm font-medium text-ink underline underline-offset-4">
            {t("profile.viewAll")}
          </Link>
        </div>
        {owned.length === 0 ? (
          <p className="rounded-xl border border-dashed border-edge p-5 text-center text-sm text-ink-faint">
            {t("badges.locked")}
          </p>
        ) : (
          <ul className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {owned.map((b) => (
              <li key={b.id} className="shrink-0 text-center">
                <span
                  className={cn(
                    "grid h-16 w-16 place-items-center rounded-xl border border-forest text-forest",
                    ACCENT_BG[b.accent],
                  )}
                >
                  <b.icon size={26} strokeWidth={1.8} />
                </span>
                <span className="mt-1.5 block max-w-[64px] text-[10px] leading-tight">
                  {b.name[lang]}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------- settings ---------- */}
      <section className="mt-8">
        <h2 className="label-mono mb-4 text-ink-faint">{t("profile.settings")}</h2>
        <div className="paper-card divide-y divide-edge">
          <Row label={t("common.language")}>
            <LangToggle />
          </Row>
          <Row label={t("common.theme")}>
            <ThemeToggle />
          </Row>
          <Row label={t("profile.track")}>
            <button
              onClick={() => setSwitchOpen(true)}
              className="flex items-center gap-1.5 text-sm font-medium text-ink"
            >
              {profile.track === "kids" ? t("ob.kid") : t("ob.umkm")}
              <ChevronRight size={15} />
            </button>
          </Row>
          <Row label={t("learn.dailyGoal")}>
            <div className="flex gap-1.5">
              {[5, 10, 20, 30].map((g) => (
                <button
                  key={g}
                  onClick={() => update({ dailyGoal: g })}
                  className={cn(
                    "label-mono rounded-md border px-2 py-1.5 transition-colors",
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
        </div>
      </section>

      <div className="mt-8 grid gap-2 sm:grid-cols-2">
        <Button variant="outline" size="md" onClick={reset}>
          <RotateCcw size={15} />
          {t("admin.resetProgress")}
        </Button>
        <button
          type="button"
          onClick={async () => {
            await signOut();
            router.push("/");
          }}
          className="btn btn-ghost py-3 text-[15px] text-terracotta cursor-pointer"
        >
          <LogOut size={15} />
          {t("profile.signOut")}
        </button>
      </div>

      {/* ---------- track switch confirmation ---------- */}
      <Modal
        open={switchOpen}
        onClose={() => setSwitchOpen(false)}
        title="Ganti Jalur Belajar"
        size="sm"
        footer={
          <div className="flex gap-3">
            <Button variant="outline" size="md" full onClick={() => setSwitchOpen(false)}>
              {t("common.cancel") || "Batal"}
            </Button>
            <Button
              size="md"
              full
              onClick={() => {
                switchTrack(otherTrack);
                setSwitchOpen(false);
              }}
            >
              {otherTrack === "kids" ? <Baby size={16} /> : <Store size={16} />}
              {otherTrackLabel}
            </Button>
          </div>
        }
      >
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-forest bg-mint text-forest">
            {otherTrack === "kids" ? <Baby size={22} /> : <Store size={22} />}
          </span>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Kamu akan pindah ke jalur <strong className="text-ink">{otherTrackLabel}</strong>.
            Kemajuanmu di jalur{" "}
            <strong className="text-ink">
              {profile.track === "kids" ? t("ob.kid") : t("ob.umkm")}
            </strong>{" "}
            (XP, level, dan pelajaran) tetap tersimpan dan bisa kamu lanjutkan kapan saja.
            Lencana dan streak berlaku untuk kedua jalur.
          </p>
        </div>
        <p className="mt-4 rounded-lg border border-dashed border-edge bg-paper-2 px-4 py-3 text-sm text-ink-soft">
          {hasOtherProgress
            ? `Kamu akan melanjutkan ${otherTrackLabel} dari kemajuan terakhirmu.`
            : `Ini pertama kalinya kamu membuka ${otherTrackLabel} — kamu akan mulai dari awal.`}
        </p>
      </Modal>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  accent,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  accent: "yellow" | "terracotta" | "mint" | "teal";
}) {
  return (
    <div className="paper-card relative overflow-hidden p-4">
      <span className={cn("absolute top-0 left-0 h-full w-1", ACCENT_BG[accent])} aria-hidden="true" />
      <span className="text-ink-faint">{icon}</span>
      <p className="font-display mt-2 text-2xl font-extrabold tracking-[0.02em]">
        {value.toLocaleString("id-ID")}
      </p>
      <p className="label-mono mt-0.5 text-ink-faint">{label}</p>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4">
      <span className="text-[15px] font-medium">{label}</span>
      {children}
    </div>
  );
}
