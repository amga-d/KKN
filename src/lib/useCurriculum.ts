"use client";

import { useMemo } from "react";
import { CURRICULUM, type Level, type PathItem, type Stage } from "@/lib/data/curriculum";
import { useContentOverrides } from "@/lib/adminStore";
import type { Track } from "@/lib/providers";

/**
 * The learner-facing view of the curriculum: seed content with the admin
 * console's override layer applied on top. Unpublished stages disappear from
 * the path entirely, which is what makes the "Terbit / Draf" toggle in the
 * console mean something.
 */
export function useCurriculum(track: Track): Level[] {
  const { overrides } = useContentOverrides();

  return useMemo(() => {
    return CURRICULUM[track].map((level) => ({
      ...level,
      stages: level.stages
        .filter((s) => {
          const o = overrides.stages[s.id];
          if (o?.deleted) return false;
          return o?.published ?? s.published ?? true;
        })
        .map((stage): Stage => {
          const o = overrides.stages[stage.id] ?? {};
          return {
            ...stage,
            title: { id: o.titleId ?? stage.title.id, jv: o.titleJv ?? stage.title.jv },
            desc: { id: o.descId ?? stage.desc.id, jv: o.descJv ?? stage.desc.jv },
            accent: o.accent ?? stage.accent,
            items: stage.items
              .filter((i) => !overrides.items[i.id]?.deleted)
              .map((item): PathItem => {
                const io = overrides.items[item.id] ?? {};
                return {
                  ...item,
                  title: { id: io.titleId ?? item.title.id, jv: io.titleJv ?? item.title.jv },
                  xp: io.xp ?? item.xp,
                };
              }),
          };
        }),
    }));
  }, [track, overrides]);
}

/** Single-item lookup with the same override layer applied. */
export function useItemOverride(itemId: string) {
  const { overrides } = useContentOverrides();
  return overrides.items[itemId];
}
