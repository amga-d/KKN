"use client";

import { useMemo, useState } from "react";
import { Download, MapPin, TrendingDown, Users } from "lucide-react";
import { AdminHead, Panel } from "@/components/layout/AdminShell";
import { Button } from "@/components/ui/kit";
import { useToast } from "@/components/ui/Toast";
import {
  DUSUN_ACTIVITY,
  HARDEST_QUESTIONS,
  HOURLY_ACTIVITY,
  RETENTION_WEEKS,
} from "@/lib/data/community";
import { ADMIN_USERS } from "@/lib/data/admin";
import { curriculumStats } from "@/lib/data/curriculum";
import { useLang, useT, type Track } from "@/lib/providers";
import { cn } from "@/lib/utils";

export default function AdminReportsPage() {
  const t = useT();
  const { lang } = useLang();
  const [track, setTrack] = useState<"all" | Track>("all");
  const toast = useToast();

  const stats = curriculumStats();

  const hardest = useMemo(
    () => HARDEST_QUESTIONS.filter((h) => track === "all" || h.track === track),
    [track],
  );

  const totalXp = DUSUN_ACTIVITY.reduce((a, d) => a + d.xp, 0);
  const totalLearners = DUSUN_ACTIVITY.reduce((a, d) => a + d.learners, 0);
  const avgXp = Math.round(totalXp / Math.max(1, totalLearners));
  const maxDusunXp = Math.max(...DUSUN_ACTIVITY.map((d) => d.xp));
  const maxHour = Math.max(...HOURLY_ACTIVITY.map((h) => h.value));

  function exportReport() {
    const rows = [
      ["dusun", "warga", "aktif", "xp"],
      ...DUSUN_ACTIVITY.map((d) => [d.dusun, d.learners, d.active, d.xp]),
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
            {[...DUSUN_ACTIVITY]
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

/** Aggregated from the seeded user table so the two screens never disagree. */
function segments() {
  const map = new Map<string, { segment: string; track: Track; count: number; total: number }>();
  for (const u of ADMIN_USERS) {
    if (!u.segment || u.accuracy === 0) continue;
    const row = map.get(u.segment);
    if (row) {
      row.count += 1;
      row.total += u.accuracy;
    } else {
      map.set(u.segment, { segment: u.segment, track: u.track, count: 1, total: u.accuracy });
    }
  }
  return [...map.values()]
    .map((r) => ({ ...r, accuracy: Math.round(r.total / r.count) }))
    .sort((a, b) => b.count - a.count);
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
