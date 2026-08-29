"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  CircleCheck,
  Download,
  Inbox,
  Info,
  Library,
  Megaphone,
  MessageSquare,
  Target,
  TrendingDown,
  TrendingUp,
  UserRound,
  Users,
  Zap,
} from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import {
  ADMIN_ALERTS,
  profileToAdminUser,
  type AdminUser,
  SIGNUPS_BY_WEEK,
  STAGE_COMPLETION,
} from "@/lib/data/admin";
import { ANNOUNCEMENTS, type FeedbackItem } from "@/lib/data/community";
import { CURRICULUM, curriculumStats } from "@/lib/data/curriculum";
import { useContentOverrides, useFeedbackStates, useUserOverrides } from "@/lib/adminStore";
import { useLang, useProfile, useT } from "@/lib/providers";
import type { StringKey } from "@/lib/i18n/dict";
import { cn, formatDate } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

type RangeKey = "7" | "30" | "90";
const RANGES: { key: RangeKey; label: string; weeks: number }[] = [
  { key: "7", label: "7 hari", weeks: 1 },
  { key: "30", label: "30 hari", weeks: 4 },
  { key: "90", label: "90 hari", weeks: 8 },
];

export default function AdminOverviewPage() {
  const t = useT();
  const { lang } = useLang();
  const { profile: currentAdmin } = useProfile();
  const toast = useToast();
  const { overrides: userOverrides } = useUserOverrides();
  const { overrides: contentOverrides } = useContentOverrides();
  const { states: feedbackStates } = useFeedbackStates();

  const supabase = useMemo(() => createClient(), []);
  const [dbUsers, setDbUsers] = useState<AdminUser[]>([]);
  const [dbFeedback, setDbFeedback] = useState<FeedbackItem[]>([]);

  const [range, setRange] = useState<RangeKey>("30");
  const weeks = RANGES.find((r) => r.key === range)!.weeks;

  useEffect(() => {
    let active = true;
    async function fetchData() {
      try {
        const [profilesRes, contactsRes] = await Promise.all([
          supabase.from("profiles").select("*"),
          supabase.from("contacts").select("*").order("created_at", { ascending: false }),
        ]);

        if (!active) return;

        if (profilesRes.data && profilesRes.data.length > 0) {
          setDbUsers(profilesRes.data.map((r) => profileToAdminUser(r)));
        } else {
          setDbUsers([profileToAdminUser(currentAdmin)]);
        }

        if (contactsRes.data && contactsRes.data.length > 0) {
          setDbFeedback(
            contactsRes.data.map((c) => ({
              id: c.id,
              from: c.name || "Warga",
              track: "umkm",
              dusun: c.reply || "Sardonoharjo",
              date: c.created_at ? c.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
              kind: "materi",
              state: c.status || "baru",
              message: `${c.topic ? `[${c.topic}] ` : ""}${c.message}`,
            })),
          );
        }
      } catch {
        if (active) setDbUsers([profileToAdminUser(currentAdmin)]);
      }
    }
    fetchData();
    return () => {
      active = false;
    };
  }, [supabase, currentAdmin]);

  const users = useMemo(
    () => dbUsers.map((u) => ({ ...u, ...userOverrides[u.id] })),
    [dbUsers, userOverrides],
  );

  /* ---------------- headline figures ---------------- */

  const daysBack = Number(range);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - daysBack);
  const cutoffIso = cutoff.toISOString().slice(0, 10);

  const joinedInRange = users.filter((u) => u.joined >= cutoffIso).length;
  const activeToday = users.filter((u) => u.status === "active").length;
  const lessons = users.reduce((a, u) => a + u.lessonsDone, 0);
  const scored = users.filter((u) => u.accuracy > 0);
  const accuracy = scored.length
    ? Math.round(scored.reduce((a, u) => a + u.accuracy, 0) / scored.length)
    : 92;

  const trend = SIGNUPS_BY_WEEK.slice(-weeks);
  const prevTrend = SIGNUPS_BY_WEEK.slice(Math.max(0, SIGNUPS_BY_WEEK.length - weeks * 2), -weeks);
  const trendTotal = trend.reduce((a, w) => a + w.kids + w.umkm, 0);
  const prevTotal = prevTrend.reduce((a, w) => a + w.kids + w.umkm, 0);
  const trendDelta = prevTotal ? Math.round(((trendTotal - prevTotal) / prevTotal) * 100) : 0;

  /* ---------------- the attention queue ---------------- */

  const feedback = useMemo(
    () => dbFeedback.map((f) => ({ ...f, state: (feedbackStates[f.id] as typeof f.state) ?? f.state })),
    [dbFeedback, feedbackStates],
  );
  const newFeedback = feedback.filter((f) => f.state === "baru").length;
  const idleUsers = users.filter((u) => u.status === "idle").length;
  const suspended = users.filter((u) => u.status === "suspended").length;
  const draftAnnouncements = ANNOUNCEMENTS.filter((a) => !a.published).length;

  const draftStages = useMemo(() => {
    let n = 0;
    for (const track of ["kids", "umkm"] as const) {
      for (const level of CURRICULUM[track]) {
        for (const s of level.stages) {
          const o = contentOverrides.stages[s.id];
          if (!(o?.published ?? s.published ?? true)) n += 1;
        }
      }
    }
    return n;
  }, [contentOverrides]);

  const queue = [
    {
      count: newFeedback,
      label: t("admin.fbNew") + " · " + t("admin.feedback"),
      href: "/admin/umpan-balik",
      icon: Inbox,
      tone: "yellow" as const,
    },
    {
      count: idleUsers + suspended,
      label: t("admin.statusIdle") + " / " + t("admin.statusSuspended"),
      href: "/admin/pengguna",
      icon: Users,
      tone: "teal" as const,
    },
    {
      count: draftStages,
      label: t("admin.draft") + " · " + t("admin.content"),
      href: "/admin/konten",
      icon: Library,
      tone: "blush" as const,
    },
    {
      count: draftAnnouncements,
      label: t("admin.draft") + " · " + t("admin.announcements"),
      href: "/admin/pengumuman",
      icon: Megaphone,
      tone: "mint" as const,
    },
  ];

  /* ---------------- activity feed ---------------- */

  const activity = useMemo(() => {
    const rows: { date: string; kind: StringKey; text: string; href: string }[] = [];
    for (const u of [...users].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 4)) {
      rows.push({
        date: u.joined,
        kind: "admin.users",
        text: `${u.name} · ${u.dusun}`,
        href: "/admin/pengguna",
      });
    }
    for (const f of feedback.slice(0, 4)) {
      rows.push({
        date: f.date,
        kind: "admin.feedback",
        text: `${f.from}: ${f.message.slice(0, 60)}…`,
        href: "/admin/umpan-balik",
      });
    }
    for (const a of ANNOUNCEMENTS.filter((x) => x.published).slice(0, 2)) {
      rows.push({
        date: a.date,
        kind: "admin.announcements",
        text: a.title[lang],
        href: "/admin/pengumuman",
      });
    }
    return rows.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  }, [users, feedback, lang]);

  const stats = curriculumStats();

  function exportSummary() {
    const rows = [
      ["metrik", "nilai"],
      ["rentang", `${range} hari`],
      ["total pengguna", users.length],
      ["pendaftar baru", joinedInRange],
      ["aktif hari ini", activeToday],
      ["pelajaran selesai", lessons],
      ["rata-rata ketepatan", `${accuracy}%`],
      ["masukan baru", newFeedback],
      ["tahap draf", draftStages],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `ringkasan-${range}hari.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast("Ringkasan diunduh.");
  }

  return (
    <>
      <AdminHead
        title={t("admin.dashboard")}
        sub={t("admin.overviewSub").replace("30 hari", `${range} hari`).replace("30 dina", `${range} dina`)}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex overflow-hidden rounded-md border border-edge"
              role="group"
              aria-label="Rentang waktu"
            >
              {RANGES.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setRange(r.key)}
                  aria-pressed={range === r.key}
                  className={cn(
                    "px-3 py-2 text-sm font-medium transition-colors",
                    range === r.key ? "bg-yellow text-forest" : "text-ink-faint hover:text-ink",
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={exportSummary}>
              <Download size={15} />
              {t("admin.exportCsv")}
            </Button>
          </div>
        }
      />

      {/* ---------------- KPI row with sparklines ---------------- */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi
          label={t("admin.totalUsers")}
          value={users.length}
          hint={`+${joinedInRange} · ${range} hari`}
          delta={trendDelta}
          icon={<UserRound size={15} />}
          accent="bg-yellow"
          series={SIGNUPS_BY_WEEK.map((w) => w.kids + w.umkm)}
        />
        <Kpi
          label={t("admin.activeToday")}
          value={activeToday}
          hint={`${Math.round((activeToday / users.length) * 100)}% dari total`}
          icon={<Zap size={15} />}
          accent="bg-mint"
          series={SIGNUPS_BY_WEEK.map((w) => w.kids)}
        />
        <Kpi
          label={t("admin.lessonsCompleted")}
          value={lessons}
          hint={`${Math.round(lessons / users.length)} / warga`}
          icon={<BookOpenCheck size={15} />}
          accent="bg-teal"
          series={SIGNUPS_BY_WEEK.map((w) => w.umkm)}
        />
        <Kpi
          label={t("admin.avgAccuracy")}
          value={`${accuracy}%`}
          hint={`${scored.length} warga terhitung`}
          icon={<Target size={15} />}
          accent="bg-blush"
          series={STAGE_COMPLETION.map((s) => Math.round((s.finished / s.started) * 100))}
        />
      </div>

      {/* ---------------- attention queue ---------------- */}
      <section className="mt-6">
        <h2 className="label-mono mb-3 text-ink-faint">{t("admin.needsAttention")}</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {queue.map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className={cn(
                "paper-card group flex items-center gap-3 p-4 transition-colors hover:border-ink",
                q.count === 0 && "opacity-60",
              )}
            >
              <span
                className={cn(
                  "grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-forest text-forest",
                  q.tone === "yellow" && "bg-yellow",
                  q.tone === "teal" && "bg-teal",
                  q.tone === "blush" && "bg-blush",
                  q.tone === "mint" && "bg-mint",
                )}
              >
                <q.icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="font-display block text-2xl leading-none font-extrabold">
                  {q.count}
                </span>
                <span className="label-mono mt-1 block truncate text-ink-faint">{q.label}</span>
              </span>
              <ArrowRight
                size={15}
                className="shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* ---------------- signups ---------------- */}
        <Panel
          title={`${t("admin.signupTrend")} · ${range} hari`}
          className="lg:col-span-2"
          action={
            <span
              className={cn(
                "label-mono inline-flex items-center gap-1",
                trendDelta >= 0 ? "text-ink" : "text-terracotta",
              )}
            >
              {trendDelta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {trendDelta >= 0 ? "+" : ""}
              {trendDelta}%
            </span>
          }
        >
          <div className="p-5">
            <SignupChart weeks={trend} />
            <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-dashed border-edge pt-4">
              <Legend swatch="bg-yellow" label={t("rank.kidsGroup")} />
              <Legend swatch="bg-teal" label={t("rank.umkmGroup")} />
              <span className="label-mono ml-auto text-ink-faint">
                {trendTotal} pendaftar
              </span>
            </div>
          </div>
        </Panel>

        {/* ---------------- content health ---------------- */}
        <Panel
          title="Kesehatan materi"
          action={
            <Link href="/admin/konten" className="label-mono text-ink-soft hover:text-ink">
              {t("admin.viewAll")}
            </Link>
          }
        >
          <div className="space-y-4 p-5">
            <Donut kids={users.filter((u) => u.track === "kids").length} umkm={users.filter((u) => u.track === "umkm").length} />
            <ul className="space-y-2 text-sm">
              <li className="flex items-center justify-between">
                <Legend swatch="bg-yellow" label={t("rank.kidsGroup")} />
                <span className="font-semibold">{users.filter((u) => u.track === "kids").length}</span>
              </li>
              <li className="flex items-center justify-between">
                <Legend swatch="bg-teal" label={t("rank.umkmGroup")} />
                <span className="font-semibold">{users.filter((u) => u.track === "umkm").length}</span>
              </li>
            </ul>
            <dl className="grid grid-cols-2 gap-2 border-t border-dashed border-edge pt-4">
              <Mini label={t("track.levels")} value={stats.levels} />
              <Mini label={t("admin.stages")} value={stats.stages} />
              <Mini label={t("admin.items")} value={stats.items} />
              <Mini label={t("admin.draft")} value={draftStages} />
            </dl>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* ---------------- stage funnel ---------------- */}
        <Panel
          title={t("admin.stageCompletion")}
          action={
            <Link href="/admin/laporan" className="label-mono text-ink-soft hover:text-ink">
              {t("admin.reports")}
            </Link>
          }
        >
          <ul className="divide-y divide-edge">
            {STAGE_COMPLETION.map((s) => {
              const pct = Math.round((s.finished / s.started) * 100);
              return (
                <li key={s.stage} className="px-5 py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-sm font-medium">{s.stage}</span>
                    <span className="label-mono shrink-0 text-ink-faint">
                      {s.finished}/{s.started} · {pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-3">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        pct < 55 ? "bg-terracotta" : s.track === "kids" ? "bg-yellow" : "bg-teal",
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        {/* ---------------- activity feed ---------------- */}
        <Panel title="Aktivitas terbaru">
          <ul className="divide-y divide-edge">
            {activity.map((a, i) => (
              <li key={i}>
                <Link
                  href={a.href}
                  className="flex items-start gap-3 px-5 py-3 transition-colors hover:bg-paper-2"
                >
                  <span className="label-mono w-20 shrink-0 pt-0.5 text-ink-faint">
                    {formatDate(a.date, lang)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label-mono block text-ink-faint">{t(a.kind)}</span>
                    <span className="mt-0.5 block truncate text-sm">{a.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* ---------------- alerts ---------------- */}
      <Panel title={t("admin.needsAttention")} className="mt-6">
        <ul className="divide-y divide-edge">
          {ADMIN_ALERTS.map((a) => (
            <li key={a.id} className="flex gap-3 px-5 py-4">
              <span
                className={cn(
                  "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-forest text-forest",
                  a.tone === "warn" && "bg-yellow",
                  a.tone === "info" && "bg-teal",
                  a.tone === "good" && "bg-mint",
                )}
              >
                {a.tone === "warn" ? (
                  <AlertTriangle size={15} />
                ) : a.tone === "info" ? (
                  <Info size={15} />
                ) : (
                  <CircleCheck size={15} />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{a.title[lang]}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{a.body[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      {/* ---------------- quick actions ---------------- */}
      <section className="mt-6">
        <h2 className="label-mono mb-3 text-ink-faint">Tindakan cepat</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Quick href="/admin/pengumuman" icon={<Megaphone size={16} />} label={t("admin.annNew")} />
          <Quick href="/admin/umpan-balik" icon={<MessageSquare size={16} />} label={t("admin.feedback")} />
          <Quick href="/admin/konten" icon={<Library size={16} />} label={t("admin.addStage")} />
          <Quick href="/admin/pengguna" icon={<Users size={16} />} label={t("admin.users")} />
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */

function Quick({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="paper-card group flex items-center gap-3 px-4 py-3.5 transition-colors hover:border-ink"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-edge bg-paper-2 text-ink">
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{label}</span>
      <ArrowRight
        size={15}
        className="shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

function Mini({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dd className="font-display text-lg leading-none font-extrabold">{value}</dd>
      <dt className="label-mono mt-1 text-ink-faint">{label}</dt>
    </div>
  );
}

function Kpi({
  label,
  value,
  hint,
  delta,
  icon,
  accent,
  series,
}: {
  label: string;
  value: number | string;
  hint: string;
  delta?: number;
  icon: React.ReactNode;
  accent: string;
  series: number[];
}) {
  return (
    <div className="paper-card relative overflow-hidden p-4">
      <span className={cn("absolute top-0 left-0 h-full w-1", accent)} aria-hidden="true" />
      <div className="flex items-center justify-between">
        <span className="label-mono text-ink-faint">{label}</span>
        <span className="text-ink-faint">{icon}</span>
      </div>
      <p className="font-display mt-2 text-3xl font-extrabold tracking-[0.02em]">
        {typeof value === "number" ? value.toLocaleString("id-ID") : value}
      </p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <span className="label-mono text-ink-faint">{hint}</span>
        {typeof delta === "number" && (
          <span
            className={cn(
              "label-mono shrink-0",
              delta >= 0 ? "text-ink" : "text-terracotta",
            )}
          >
            {delta >= 0 ? "+" : ""}
            {delta}%
          </span>
        )}
      </div>
      <Sparkline values={series} />
    </div>
  );
}

/** Tiny inline trend line — no chart library, inherits the ink colour. */
function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const max = Math.max(...values, 1);
  const min = Math.min(...values);
  const span = Math.max(1, max - min);
  const points = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${24 - ((v - min) / span) * 22}`)
    .join(" ");
  return (
    <svg
      viewBox="0 0 100 26"
      preserveAspectRatio="none"
      className="mt-3 h-6 w-full text-ink/35"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={cn("h-2.5 w-2.5 rounded-sm border border-forest", swatch)} />
      <span className="label-mono text-ink-faint">{label}</span>
    </span>
  );
}

function SignupChart({ weeks }: { weeks: typeof SIGNUPS_BY_WEEK }) {
  const max = Math.max(...weeks.map((w) => w.kids + w.umkm), 1);
  return (
    <div className="flex h-48 items-end gap-2 sm:gap-3">
      {weeks.map((w) => {
        const total = w.kids + w.umkm;
        const kidsShare = total ? (w.kids / total) * 100 : 0;
        return (
          <div key={w.week} className="flex flex-1 flex-col items-center gap-2">
            <span className="label-mono text-ink-faint">{total}</span>
            <div
              className="flex w-full flex-col justify-end overflow-hidden rounded-t-md border border-b-0 border-forest"
              style={{ height: `${(total / max) * 100}%`, minHeight: 12 }}
              title={`${w.week}: ${w.kids} anak, ${w.umkm} umkm`}
            >
              <div className="bg-yellow" style={{ height: `${kidsShare}%` }} />
              <div className="flex-1 bg-teal" />
            </div>
            <span className="label-mono text-ink-faint">{w.week}</span>
          </div>
        );
      })}
    </div>
  );
}

function Donut({ kids, umkm }: { kids: number; umkm: number }) {
  const total = Math.max(1, kids + umkm);
  const r = 46;
  const c = 2 * Math.PI * r;
  const kidsLen = (kids / total) * c;

  return (
    <div className="relative mx-auto grid h-[132px] w-[132px] place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-teal)" strokeWidth="18" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="var(--color-yellow)"
          strokeWidth="18"
          strokeDasharray={`${kidsLen} ${c - kidsLen}`}
        />
        <circle cx="60" cy="60" r={r + 9} fill="none" stroke="var(--color-forest)" strokeWidth="1" />
        <circle cx="60" cy="60" r={r - 9} fill="none" stroke="var(--color-forest)" strokeWidth="1" />
      </svg>
      <div className="relative text-center">
        <p className="font-display text-2xl leading-none font-extrabold">{total}</p>
        <p className="label-mono mt-1 text-ink-faint">akun</p>
      </div>
    </div>
  );
}
