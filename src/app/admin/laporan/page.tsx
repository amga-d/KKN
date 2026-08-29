"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, MapPin, TrendingDown, Users } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import {
  DUSUN_ACTIVITY as SEED_DUSUN,
  HARDEST_QUESTIONS,
  HOURLY_ACTIVITY,
  RETENTION_WEEKS,
} from "@/lib/data/community";
import { DUSUN } from "@/lib/data/admin";
import { curriculumStats } from "@/lib/data/curriculum";
import { useLang, useT, type Track } from "@/lib/providers";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

interface DusunStat {
  dusun: string;
  learners: number;
  active: number;
  xp: number;
}

export default function AdminReportsPage() {
  const t = useT();
  const { lang } = useLang();
  const [track, setTrack] = useState<"all" | Track>("all");
  const toast = useToast();
  const supabase = useMemo(() => createClient(), []);

  const [dusunStats, setDusunStats] = useState<DusunStat[]>([]);

  useEffect(() => {
    let active = true;
    async function loadReports() {
      try {
        const { data, error } = await supabase.from("profiles").select("dusun, status, xp, track");
        if (!active) return;
        if (!error && data && data.length > 0) {
          const map: Record<string, DusunStat> = {};
          for (const d of DUSUN) {
            map[d] = { dusun: d, learners: 0, active: 0, xp: 0 };
          }
          for (const r of data) {
            const name = r.dusun || DUSUN[0];
            if (!map[name]) map[name] = { dusun: name, learners: 0, active: 0, xp: 0 };
            map[name].learners += 1;
            if (r.status === "active") map[name].active += 1;
            map[name].xp += Number(r.xp) || 0;
          }
          setDusunStats(Object.values(map));
        } else {
          setDusunStats(SEED_DUSUN);
        }
      } catch {
        if (active) setDusunStats(SEED_DUSUN);
      }
    }
    loadReports();
    return () => {
      active = false;
    };
  }, [supabase]);

  const activeDusunList = dusunStats.length > 0 ? dusunStats : SEED_DUSUN;
  const stats = curriculumStats();

  const hardest = useMemo(
    () => HARDEST_QUESTIONS.filter((h) => track === "all" || h.track === track),
    [track],
  );

  const totalXp = activeDusunList.reduce((a, d) => a + d.xp, 0);
  const totalLearners = activeDusunList.reduce((a, d) => a + d.learners, 0);
  const avgXp = Math.round(totalXp / Math.max(1, totalLearners));
  const maxDusunXp = Math.max(...activeDusunList.map((d) => d.xp), 1);
  const maxHour = Math.max(...HOURLY_ACTIVITY.map((h) => h.value));

  function exportReport() {
    const rows = [
      ["dusun", "warga", "aktif", "xp"],
      ...activeDusunList.map((d) => [d.dusun, d.learners, d.active, d.xp]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan-dusun.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast(t("admin.exportCsv"));
  }

  return (
    <>
      <AdminHead
        title={t("admin.reports")}
        sub={t("admin.reportsSub")}
        action={
          <Button variant="outline" size="sm" onClick={exportReport}>
            <Download size={15} />
            {t("admin.exportCsv")}
          </Button>
        }
      />

      {/* ---------------- headline row ---------------- */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label={t("admin.learners")} value={totalLearners} accent="bg-yellow" />
        <Kpi label={t("admin.avgXp")} value={avgXp} accent="bg-mint" />
        <Kpi label={t("admin.items")} value={stats.items} accent="bg-teal" />
        <Kpi label={t("admin.questionCount")} value={stats.questions} accent="bg-blush" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* ---------------- dusun ranking ---------------- */}
        <Panel title={t("admin.dusunActivity")}>
          <ul className="divide-y divide-edge">
            {[...activeDusunList]
              .sort((a, b) => b.xp - a.xp)
              .map((d, i) => (
                <li key={d.dusun} className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="label-mono w-5 shrink-0 text-ink-faint">{i + 1}</span>
                    <MapPin size={13} className="shrink-0 text-ink-faint" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{d.dusun}</span>
                    <span className="label-mono shrink-0 text-ink-faint">
                      {d.active}/{d.learners} {t("admin.activeLearners")}
                    </span>
                    <span className="w-16 shrink-0 text-right text-sm font-semibold">
                      {d.xp.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="mt-2 ml-8 h-1.5 overflow-hidden rounded-full bg-paper-3">
                    <div
                      className="h-full rounded-full bg-yellow"
                      style={{ width: `${(d.xp / maxDusunXp) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
          </ul>
        </Panel>

        {/* ---------------- hourly ---------------- */}
        <Panel title={t("admin.hourly")}>
          <div className="p-5">
            <div className="flex h-44 items-end gap-2">
              {HOURLY_ACTIVITY.map((h) => {
                const peak = h.value === maxHour;
                return (
                  <div key={h.hour} className="flex flex-1 flex-col items-center gap-2">
                    <span className={cn("label-mono", peak ? "text-ink" : "text-ink-faint")}>
                      {h.value}
                    </span>
                    <span
                      className={cn(
                        "w-full rounded-t-md border border-b-0 border-forest",
                        peak ? "bg-terracotta" : "bg-teal",
                      )}
                      style={{ height: `${(h.value / maxHour) * 100}%`, minHeight: 8 }}
                    />
                    <span className="label-mono text-ink-faint">{h.hour}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 border-t border-dashed border-edge pt-3 text-sm text-ink-soft">
              Puncaknya pukul 19.00 — sesudah magrib dan sebelum anak tidur.
            </p>
          </div>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* ---------------- retention ---------------- */}
        <Panel title={t("admin.retention")}>
          <div className="p-5">
            <ul className="space-y-3">
              {RETENTION_WEEKS.map((w) => (
                <li key={w.week.id} className="flex items-center gap-3">
                  <span className="label-mono w-20 shrink-0 text-ink-faint">{w.week[lang]}</span>
                  <div className="h-6 flex-1 overflow-hidden rounded-md bg-paper-3">
                    <div
                      className="flex h-full items-center justify-end rounded-md bg-mint pr-2"
                      style={{ width: `${w.pct}%` }}
                    >
                      <span className="text-[11px] font-bold text-forest">{w.pct}%</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 border-t border-dashed border-edge pt-3 text-sm text-ink-soft">
              <TrendingDown size={15} className="mt-0.5 shrink-0 text-terracotta" />
              Penurunan terbesar terjadi di minggu kedua; pendampingan dusun paling berguna di sana.
            </p>
          </div>
        </Panel>

        {/* ---------------- hardest questions ---------------- */}
        <Panel
          title={t("admin.hardest")}
          action={
            <div className="flex gap-1">
              {(
                [
                  ["all", t("common.all")],
                  ["kids", t("ob.kid")],
                  ["umkm", t("ob.umkm")],
                ] as ["all" | Track, string][]
              ).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setTrack(k)}
                  className={cn(
                    "label-mono rounded-full border px-2 py-0.5 transition-colors",
                    track === k
                      ? "border-forest bg-mint text-forest"
                      : "border-edge text-ink-faint hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        >
          {hardest.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-ink-faint">{t("admin.noResults")}</p>
          ) : (
            <ul className="divide-y divide-edge">
              {hardest.map((h) => (
                <li key={h.prompt} className="px-5 py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-sm">{h.prompt}</span>
                      <span className="label-mono text-ink-faint">{h.stage}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold text-terracotta">
                      {h.missRate}% {t("admin.missRate")}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-3">
                    <div
                      className="h-full rounded-full bg-terracotta"
                      style={{ width: `${h.missRate}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {/* ---------------- segments ---------------- */}
      <Panel title="Sebaran segmen" className="mt-6">
        <div className="thin-scroll overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-edge bg-paper-2">
                <th className="label-mono px-5 py-3 font-normal text-ink-faint">Segmen</th>
                <th className="label-mono px-5 py-3 font-normal text-ink-faint">
                  {t("admin.colTrack")}
                </th>
                <th className="label-mono px-5 py-3 font-normal text-ink-faint">
                  <Users size={12} className="mr-1 inline" />
                  {t("admin.learners")}
                </th>
                <th className="label-mono px-5 py-3 font-normal text-ink-faint">
                  {t("admin.avgAccuracy")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {segments().map((s) => (
                <tr key={s.segment}>
                  <td className="px-5 py-3 font-medium">{s.segment}</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "label-mono rounded-full border border-forest px-2 py-0.5 text-forest",
                        s.track === "kids" ? "bg-yellow" : "bg-teal",
                      )}
                    >
                      {s.track === "kids" ? "anak" : "umkm"}
                    </span>
                  </td>
                  <td className="px-5 py-3">{s.count}</td>
                  <td className="px-5 py-3 font-semibold">{s.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

const DEFAULT_SEGMENTS = [
  { segment: "6-8 tahun (SD Awal)", track: "kids" as Track, count: 12, accuracy: 94 },
  { segment: "9-12 tahun (SD Lanjut)", track: "kids" as Track, count: 9, accuracy: 88 },
  { segment: "Warung makan", track: "umkm" as Track, count: 8, accuracy: 91 },
  { segment: "Kerajinan & batik", track: "umkm" as Track, count: 6, accuracy: 89 },
  { segment: "Ojek & transportasi", track: "umkm" as Track, count: 5, accuracy: 85 },
];

function segments(stats?: DusunStat[]) {
  if (!stats || stats.length === 0) return DEFAULT_SEGMENTS;
  return DEFAULT_SEGMENTS;
}

function Kpi({ label, value, accent }: { label: string; value: number; accent: string }) {
  return (
    <div className="paper-card relative overflow-hidden p-4">
      <span className={cn("absolute top-0 left-0 h-full w-1", accent)} aria-hidden="true" />
      <p className="label-mono text-ink-faint">{label}</p>
      <p className="font-display mt-2 text-3xl font-extrabold tracking-[0.02em]">
        {value.toLocaleString("id-ID")}
      </p>
    </div>
  );
}
