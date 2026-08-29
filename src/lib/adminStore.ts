"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Accent } from "@/lib/data/curriculum";
import type { UserRole, UserStatus } from "@/lib/data/admin";
import { createClient } from "@/utils/supabase/client";

/**
 * The admin override layers sync with Supabase `admin_store` table while
 * maintaining optimistic local state and localStorage caching for instant feedback.
 */
function usePersistent<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    // 1. Immediate local cache hydration
    try {
      const raw = localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
    setReady(true);

    // 2. Fetch remote override from Supabase admin_store
    supabase
      .from("admin_store")
      .select("data")
      .eq("key", key)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data?.data) {
          const remoteVal = data.data as T;
          setValue(remoteVal);
          try {
            localStorage.setItem(key, JSON.stringify(remoteVal));
          } catch {}
        }
      });
  }, [key, supabase]);

  const write = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* ignore */
        }
        // Async sync to Supabase
        supabase
          .from("admin_store")
          .upsert({
            key,
            data: resolved as unknown as Record<string, unknown>,
            updated_at: new Date().toISOString(),
          })
          .then(({ error }) => {
            if (error) console.warn(`Supabase admin_store sync failed for ${key}:`, error.message);
          });
        return resolved;
      });
    },
    [key, supabase],
  );

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    setValue(initial);
    supabase
      .from("admin_store")
      .delete()
      .eq("key", key)
      .then(({ error }) => {
        if (error) console.warn(`Supabase admin_store clear failed for ${key}:`, error.message);
      });
  }, [key, initial, supabase]);

  return { value, write, clear, ready };
}

/* -------------------------------------------------------------------------
   Content overrides
   ------------------------------------------------------------------------- */

export interface StageOverride {
  published?: boolean;
  titleId?: string;
  titleJv?: string;
  descId?: string;
  descJv?: string;
  accent?: Accent;
  deleted?: boolean;
}

export interface ItemOverride {
  titleId?: string;
  titleJv?: string;
  xp?: number;
  deleted?: boolean;
}

export interface ContentOverrides {
  stages: Record<string, StageOverride>;
  items: Record<string, ItemOverride>;
  /** Stage ids created inside the admin UI, keyed by the level they belong to. */
  extraStages: Record<string, { id: string; titleId: string; titleJv: string; accent: Accent }[]>;
}

const EMPTY_CONTENT: ContentOverrides = { stages: {}, items: {}, extraStages: {} };

export function useContentOverrides() {
  const { value, write, clear, ready } = usePersistent<ContentOverrides>(
    "ks.admin.content",
    EMPTY_CONTENT,
  );

  const setStage = useCallback(
    (stageId: string, patch: StageOverride) =>
      write((prev) => ({
        ...prev,
        stages: { ...prev.stages, [stageId]: { ...prev.stages[stageId], ...patch } },
      })),
    [write],
  );

  const setItem = useCallback(
    (itemId: string, patch: ItemOverride) =>
      write((prev) => ({
        ...prev,
        items: { ...prev.items, [itemId]: { ...prev.items[itemId], ...patch } },
      })),
    [write],
  );

  const addStage = useCallback(
    (levelId: string, stage: { id: string; titleId: string; titleJv: string; accent: Accent }) =>
      write((prev) => ({
        ...prev,
        extraStages: {
          ...prev.extraStages,
          [levelId]: [...(prev.extraStages[levelId] ?? []), stage],
        },
      })),
    [write],
  );

  return { overrides: value, setStage, setItem, addStage, clear, ready };
}

/* -------------------------------------------------------------------------
   User overrides
   ------------------------------------------------------------------------- */

export interface UserOverride {
  status?: UserStatus;
  role?: UserRole;
  xp?: number;
}

export function useUserOverrides() {
  const { value, write, clear, ready } = usePersistent<Record<string, UserOverride>>(
    "ks.admin.users",
    {},
  );

  const setUser = useCallback(
    (id: string, patch: UserOverride) =>
      write((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } })),
    [write],
  );

  const setMany = useCallback(
    (ids: string[], patch: UserOverride) =>
      write((prev) => {
        const next = { ...prev };
        for (const id of ids) next[id] = { ...next[id], ...patch };
        return next;
      }),
    [write],
  );

  return { overrides: value, setUser, setMany, clear, ready };
}

/* -------------------------------------------------------------------------
   Platform settings
   ------------------------------------------------------------------------- */

export interface PlatformSettings {
  platformName: string;
  defaultLang: "id" | "jv";
  hearts: number;
  passScore: number;
  levelTestEnabled: boolean;
  openRegistration: boolean;
  googleAuth: boolean;
}

export const DEFAULT_SETTINGS: PlatformSettings = {
  platformName: "Ngomong! — Kampung Inggris Sardonoharjo",
  defaultLang: "id",
  hearts: 3,
  passScore: 70,
  levelTestEnabled: true,
  openRegistration: true,
  googleAuth: true,
};

export function usePlatformSettings() {
  const { value, write, ready } = usePersistent<PlatformSettings>(
    "ks.admin.settings",
    DEFAULT_SETTINGS,
  );
  return { settings: value, save: write, ready };
}

/* -------------------------------------------------------------------------
   Badge overrides
   ------------------------------------------------------------------------- */

export interface BadgeOverride {
  nameId?: string;
  nameJv?: string;
  howToId?: string;
  howToJv?: string;
  accent?: Accent;
  active?: boolean;
}

export function useBadgeOverrides() {
  const { value, write, clear, ready } = usePersistent<Record<string, BadgeOverride>>(
    "ks.admin.badges",
    {},
  );

  const setBadge = useCallback(
    (id: string, patch: BadgeOverride) =>
      write((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } })),
    [write],
  );

  return { overrides: value, setBadge, clear, ready };
}

/* -------------------------------------------------------------------------
   Feedback + announcement overrides
   ------------------------------------------------------------------------- */

export function useFeedbackStates() {
  const { value, write, clear, ready } = usePersistent<Record<string, string>>(
    "ks.admin.feedback",
    {},
  );

  const setState = useCallback(
    (id: string, state: string) => write((prev) => ({ ...prev, [id]: state })),
    [write],
  );

  return { states: value, setState, clear, ready };
}

export interface AnnouncementOverride {
  published?: boolean;
  pinned?: boolean;
  titleId?: string;
  titleJv?: string;
  bodyId?: string;
  bodyJv?: string;
}

export interface AnnouncementDraft {
  id: string;
  titleId: string;
  bodyId: string;
  audience: "all" | "kids" | "umkm";
  accent: Accent;
  date: string;
  pinned: boolean;
  published: boolean;
}

export function useAnnouncementStore() {
  const overrides = usePersistent<Record<string, AnnouncementOverride>>("ks.admin.ann", {});
  const drafts = usePersistent<AnnouncementDraft[]>("ks.admin.annNew", []);

  const setOverride = useCallback(
    (id: string, patch: AnnouncementOverride) =>
      overrides.write((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } })),
    [overrides],
  );

  const addDraft = useCallback(
    (draft: AnnouncementDraft) => drafts.write((prev) => [draft, ...prev]),
    [drafts],
  );

  const removeDraft = useCallback(
    (id: string) => drafts.write((prev) => prev.filter((d) => d.id !== id)),
    [drafts],
  );

  const patchDraft = useCallback(
    (id: string, patch: Partial<AnnouncementDraft>) =>
      drafts.write((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d))),
    [drafts],
  );

  return {
    overrides: overrides.value,
    setOverride,
    drafts: drafts.value,
    addDraft,
    removeDraft,
    patchDraft,
  };
}

export interface CustomBadge {
  id: string;
  nameId: string;
  nameJv: string;
  howToId: string;
  howToJv: string;
  accent: Accent;
  scope: "all" | "kids" | "umkm";
}

export function useCustomBadges() {
  const { value, write, clear, ready } = usePersistent<CustomBadge[]>("ks.admin.badgesNew", []);

  const add = useCallback((b: CustomBadge) => write((prev) => [b, ...prev]), [write]);
  const remove = useCallback(
    (id: string) => write((prev) => prev.filter((b) => b.id !== id)),
    [write],
  );
  const patch = useCallback(
    (id: string, next: Partial<CustomBadge>) =>
      write((prev) => prev.map((b) => (b.id === id ? { ...b, ...next } : b))),
    [write],
  );

  return { customBadges: value, add, remove, patch, clear, ready };
}
