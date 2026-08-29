"use client";

import { useEffect, useMemo, useState } from "react";
import { Baby, Flame, MapPin, Store } from "lucide-react";
import { TrophySketch } from "@/components/doodles/Sketches";
import type { RankRow } from "@/lib/data/admin";
import { useProfile, useT } from "@/lib/providers";
import type { Track } from "@/lib/providers";
import { cn } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

export default function LeaderboardPage() {
  const t = useT();
  const { profile, user } = useProfile();
  const [filter, setFilter] = useState<Track | "all">("all");
  const [dbRanks, setDbRanks] = useState<RankRow[]>([]);
  const supabase = useMemo(() => createClient(), []);

  const weekXp = profile.weekXp.reduce((a, b) => a + b, 0);

  useEffect(() => {
    let active = true;
    async function loadLeaderboard() {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("id, name, xp, track, dusun")
          .order("xp", { ascending: false })
          .limit(50);

        if (!active) return;
        if (!error && data) {
          const mapped: RankRow[] = data.map((r) => ({
            name: r.name || "Peserta",
            xp: r.xp || 0,
            track: (r.track as Track) || "kids",
            dusun: r.dusun || "Candi Winangun",
            isYou: r.id === user?.id,
          }));
          setDbRanks(mapped);
        }
      } catch {
        /* fallback */
      }
    }
    loadLeaderboard();
    return () => {
      active = false;
    };
  }, [supabase, user?.id]);

  const rows = useMemo<RankRow[]>(() => {
    const list = [...dbRanks];
    const hasMe = list.some((r) => r.isYou);
    if (!hasMe && profile.name) {
      list.push({
        name: profile.name,
        xp: profile.xp || weekXp,
        track: profile.track,
        dusun: profile.dusun || "Candi Winangun",
        isYou: true,
      });
    }
    return list
      .filter((r) => filter === "all" || r.track === filter)
      .sort((a, b) => b.xp - a.xp);
  }, [dbRanks, filter, profile.name, profile.track, profile.xp, profile.dusun, weekXp]);

  const myRank = Math.max(1, rows.findIndex((r) => r.isYou) + 1);

  return (
    <div className="mx-auto max-w-[760px] px-4 pt-6 pb-16 sm:px-6">
      {/* podium header — the only place the trophy sketch appears at size */}
      <header className="relative overflow-hidden rounded-xl border border-forest bg-yellow p-6 text-forest">
        <TrophySketch className="pointer-events-none absolute -right-4 -bottom-6 w-40 opacity-25" />
        <div className="relative">
          <h1 className="d-sm">{t("rank.title")}</h1>
          <p className="mt-2 max-w-xs text-sm leading-relaxed opacity-80">{t("rank.sub")}</p>

          <div className="mt-5 flex items-end gap-5">
            <div>
              <p className="font-display text-4xl leading-none font-extrabold">#{myRank}</p>
              <p className="label-mono mt-1 opacity-70">{t("rank.you")}</p>
            </div>
            <div className="border-l border-forest/30 pl-5">
              <p className="font-display text-4xl leading-none font-extrabold">{profile.xp || weekXp}</p>
              <p className="label-mono mt-1 opacity-70">
                {t("common.xp")} · Total
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* group filter */}
      <div className="mt-6 flex gap-2">
        {(
          [
            { k: "all" as const, label: t("common.all"), icon: null },
            { k: "kids" as const, label: t("rank.kidsGroup"), icon: <Baby size={14} /> },
            { k: "umkm" as const, label: t("rank.umkmGroup"), icon: <Store size={14} /> },
          ]
        ).map((f) => (
          <button
            key={f.k}
            onClick={() => setFilter(f.k)}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
              filter === f.k
                ? "border-forest bg-mint text-forest"
                : "border-edge text-ink-soft hover:border-ink hover:text-ink",
            )}
          >
            {f.icon}
            {f.label}
          </button>
        ))}
      </div>

      {/* the ladder */}
      <ol className="mt-6">
        {rows.map((r, i) => {
          const rank = i + 1;
          return (
            <li
              key={`${r.name}-${i}`}
              className={cn(
                "flex items-center gap-4 border-b border-dashed border-edge py-3.5 last:border-b-0",
                r.isYou && "-mx-3 rounded-lg border-b-0 bg-yellow/25 px-3",
              )}
            >
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-extrabold",
                  rank === 1 && "border border-forest bg-yellow text-forest",
                  rank === 2 && "border border-forest bg-teal text-forest",
                  rank === 3 && "border border-forest bg-blush text-forest",
                  rank > 3 && "border border-edge text-ink-faint",
                )}
              >
                {rank}
              </span>

              <div className="min-w-0 flex-1">
                <p className={cn("truncate font-medium", r.isYou && "font-bold")}>
                  {r.name}
                  {r.isYou && (
                    <span className="label-mono ml-2 rounded-full bg-forest px-2 py-0.5 text-cream">
                      {t("rank.you")}
                    </span>
                  )}
                </p>
                <p className="label-mono mt-0.5 flex items-center gap-1 text-ink-faint">
                  <MapPin size={10} />
                  {r.dusun}
                </p>
              </div>

              <span className="shrink-0 text-right">
                <span className="block font-display text-lg font-extrabold">{r.xp}</span>
                <span className="label-mono text-ink-faint">{t("common.xp")}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <p className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-faint">
        <Flame size={14} className="text-terracotta" />
        {t("rank.sub")}
      </p>
    </div>
  );
}
