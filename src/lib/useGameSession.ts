"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { findItem, type GameSlug } from "@/lib/data/curriculum";
import { DEFAULT_POOLS } from "@/lib/data/games";
import { useProfile } from "@/lib/providers";

/**
 * A mini game can be reached two ways:
 *   /main/<slug>?item=k1-g1  — as the closing node of a stage (awards its XP)
 *   /main/<slug>             — from the games hub (free play, small XP)
 * This hook resolves which of the two is happening and hands back the word
 * list, the right exit route, and a single `finish` call.
 */
export function useGameSession(slug: GameSlug) {
  const search = useSearchParams();
  const itemId = search.get("item");
  const { profile, completeItem, recordScore } = useProfile();

  const entry = useMemo(() => (itemId ? findItem(itemId) : null), [itemId]);

  const words = entry?.item.words ?? DEFAULT_POOLS[slug][profile.track];
  const exitHref = entry ? "/belajar" : "/game";
  const xp = entry?.item.xp ?? 10;
  const best = profile.bestScores[slug] ?? 0;

  const finish = useCallback(
    (score: number) => {
      recordScore(slug, score);
      if (entry) completeItem(entry.item.id, entry.item.xp);
      else completeItem(`free-${slug}-${Date.now()}`, 10);
    },
    [entry, recordScore, completeItem, slug],
  );

  return { words, exitHref, xp, best, finish, fromPath: Boolean(entry) };
}
