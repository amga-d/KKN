"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { dictionaries, type Lang, type StringKey } from "@/lib/i18n/dict";
import { THEME_KEY as KEY_THEME } from "@/lib/theme-script";
import { ToastProvider } from "@/components/ui/Toast";
import { createClient } from "@/utils/supabase/client";

/* ==========================================================================
   Theme
   ========================================================================== */

type Theme = "light" | "dark";

const ThemeCtx = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}>({ theme: "light", setTheme: () => {}, toggle: () => {} });

export const useTheme = () => useContext(ThemeCtx);

/* ==========================================================================
   Language
   ========================================================================== */

const LangCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: StringKey) => string;
}>({ lang: "id", setLang: () => {}, t: (k) => k });

export const useLang = () => useContext(LangCtx);

/** Shorthand: `const t = useT()` then `t("nav.home")`. */
export function useT() {
  return useContext(LangCtx).t;
}

/* ==========================================================================
   Learner profile + progress
   ========================================================================== */

export type Track = "kids" | "umkm";

/**
 * The slice of progression that belongs to a single track. The learner's
 * ACTIVE track lives in the flat `Profile` fields (so the leaderboard and admin
 * dashboards keep reading `xp`/`track` unchanged); every OTHER track the learner
 * has touched is stashed in `Profile.trackData`. Switching tracks snapshots the
 * flat fields here and swaps in the saved slice — so progress is never lost.
 *
 * Deliberately excludes `badges` and `streak`: those are account-wide and shared
 * across both tracks.
 */
export interface TrackProgress {
  ageBand: string;
  bizType: string;
  dailyGoal: number;
  levelIndex: number;
  unlockedLevels: number[];
  xp: number;
  completed: string[];
  bestScores: Record<string, number>;
  weekXp: number[];
}

export interface Profile {
  name: string;
  email: string;
  /** Set for emailless (username + password) accounts; empty otherwise. */
  username: string;
  track: Track;
  ageBand: string;
  bizType: string;
  dailyGoal: number;
  levelIndex: number;
  unlockedLevels: number[];
  xp: number;
  streak: number;
  completed: string[];
  badges: string[];
  bestScores: Record<string, number>;
  weekXp: number[];
  /** Saved progression for the tracks that are NOT currently active. */
  trackData: Partial<Record<Track, TrackProgress>>;
  joinedAt: string;
  onboarded: boolean;
  role?: "learner" | "mentor" | "admin";
  status?: "active" | "idle" | "suspended";
  dusun?: string;
}

/** Fresh progression for a track the learner is opening for the first time. */
export function freshTrackProgress(track: Track): TrackProgress {
  return {
    ageBand: track === "kids" ? "ob.age1" : "",
    bizType: track === "umkm" ? "ob.biz1" : "",
    dailyGoal: 10,
    levelIndex: 0,
    unlockedLevels: [0],
    xp: 0,
    completed: [],
    bestScores: {},
    weekXp: [0, 0, 0, 0, 0, 0, 0],
  };
}

export const DEFAULT_PROFILE: Profile = {
  name: "",
  email: "",
  username: "",
  track: "kids",
  ageBand: "ob.age1",
  bizType: "",
  dailyGoal: 10,
  levelIndex: 0,
  unlockedLevels: [0],
  xp: 0,
  streak: 0,
  completed: [],
  badges: [],
  bestScores: {},
  weekXp: [0, 0, 0, 0, 0, 0, 0],
  trackData: {},
  joinedAt: new Date().toISOString().slice(0, 10),
  onboarded: false,
  role: "learner",
  status: "active",
  dusun: "Candi Winangun",
};

interface ProfileCtxValue {
  profile: Profile;
  ready: boolean;
  user: User | null;
  update: (patch: Partial<Profile>) => void;
  switchTrack: (track: Track) => void;
  completeItem: (id: string, xp: number) => void;
  isDone: (id: string) => boolean;
  recordScore: (gameId: string, score: number) => void;
  awardBadge: (id: string) => void;
  reset: () => void;
  signOut: () => Promise<void>;
}

const ProfileCtx = createContext<ProfileCtxValue>({
  profile: DEFAULT_PROFILE,
  ready: false,
  user: null,
  update: () => {},
  switchTrack: () => {},
  completeItem: () => {},
  isDone: () => false,
  recordScore: () => {},
  awardBadge: () => {},
  reset: () => {},
  signOut: async () => {},
});

export const useProfile = () => useContext(ProfileCtx);

/* ==========================================================================
   Root provider
   ========================================================================== */

function applyTheme(next: Theme) {
  document.documentElement.setAttribute("data-theme", next);
}

const KEY_LANG = "ks.lang";
const KEY_PROFILE = "ks.profile";

function dbToProfile(row: Record<string, unknown>, fallback: Profile): Profile {
  return {
    name: typeof row.name === "string" ? row.name : fallback.name,
    email: typeof row.email === "string" ? row.email : fallback.email,
    username: typeof row.username === "string" ? row.username : fallback.username,
    track: row.track === "umkm" ? "umkm" : "kids",
    ageBand: typeof row.age_band === "string" ? row.age_band : fallback.ageBand,
    bizType: typeof row.biz_type === "string" ? row.biz_type : fallback.bizType,
    dailyGoal: typeof row.daily_goal === "number" ? row.daily_goal : fallback.dailyGoal,
    levelIndex: typeof row.level_index === "number" ? row.level_index : fallback.levelIndex,
    unlockedLevels: Array.isArray(row.unlocked_levels)
      ? (row.unlocked_levels as number[])
      : fallback.unlockedLevels,
    xp: typeof row.xp === "number" ? row.xp : fallback.xp,
    streak: typeof row.streak === "number" ? row.streak : fallback.streak,
    completed: Array.isArray(row.completed) ? (row.completed as string[]) : fallback.completed,
    badges: Array.isArray(row.badges) ? (row.badges as string[]) : fallback.badges,
    bestScores:
      row.best_scores && typeof row.best_scores === "object"
        ? (row.best_scores as Record<string, number>)
        : fallback.bestScores,
    weekXp: Array.isArray(row.week_xp) ? (row.week_xp as number[]) : fallback.weekXp,
    trackData:
      row.track_data && typeof row.track_data === "object" && !Array.isArray(row.track_data)
        ? (row.track_data as Partial<Record<Track, TrackProgress>>)
        : fallback.trackData ?? {},
    joinedAt:
      typeof row.joined_at === "string"
        ? row.joined_at.slice(0, 10)
        : fallback.joinedAt,
    onboarded: Boolean(row.onboarded),
    role: (row.role as "learner" | "mentor" | "admin") ?? fallback.role ?? "learner",
    status: (row.status as "active" | "idle" | "suspended") ?? fallback.status ?? "active",
    dusun: typeof row.dusun === "string" ? row.dusun : fallback.dusun ?? "Candi Winangun",
  };
}

function profileToDb(p: Profile) {
  return {
    name: p.name,
    email: p.email,
    // Empty username maps to NULL so it doesn't collide with the unique index
    // (Postgres treats NULLs as distinct; multiple email/Google users are fine).
    username: p.username ? p.username : null,
    track: p.track,
    age_band: p.ageBand,
    biz_type: p.bizType,
    daily_goal: p.dailyGoal,
    level_index: p.levelIndex,
    unlocked_levels: p.unlockedLevels,
    xp: p.xp,
    streak: p.streak,
    completed: p.completed,
    badges: p.badges,
    best_scores: p.bestScores,
    week_xp: p.weekXp,
    track_data: p.trackData ?? {},
    onboarded: p.onboarded,
    role: p.role ?? "learner",
    status: p.status ?? "active",
    dusun: p.dusun ?? "Candi Winangun",
    updated_at: new Date().toISOString(),
  };
}

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [lang, setLangState] = useState<Lang>("id");
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  const supabase = useMemo(() => createClient(), []);
  const userRef = useRef<User | null>(null);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  // Fetch profile from Supabase profiles table
  const syncFromSupabase = useCallback(
    async (authUser: User) => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", authUser.id)
          .maybeSingle();

        if (error) {
          console.warn("Supabase profile fetch error:", error.message);
          return;
        }

        if (data) {
          setProfile((prev) => {
            const loaded = dbToProfile(data as Record<string, unknown>, prev);
            try {
              localStorage.setItem(KEY_PROFILE, JSON.stringify(loaded));
            } catch {}
            return loaded;
          });
        } else {
          // Profile row doesn't exist yet: insert current local profile
          setProfile((prev) => {
            const initial: Profile = {
              ...prev,
              email: authUser.email ?? prev.email,
              name:
                (authUser.user_metadata?.name as string) ||
                authUser.email?.split("@")[0] ||
                prev.name,
            };
            supabase
              .from("profiles")
              .upsert({
                id: authUser.id,
                ...profileToDb(initial),
              })
              .then(({ error: insertErr }) => {
                if (insertErr) console.warn("Supabase profile create error:", insertErr.message);
              });
            try {
              localStorage.setItem(KEY_PROFILE, JSON.stringify(initial));
            } catch {}
            return initial;
          });
        }
      } catch (err) {
        console.warn("Error syncing profile with Supabase:", err);
      }
    },
    [supabase],
  );

  // Sync profile update to Supabase
  const syncToSupabase = useCallback(
    (next: Profile) => {
      const currentUser = userRef.current;
      if (!currentUser) return;
      supabase
        .from("profiles")
        .upsert({
          id: currentUser.id,
          ...profileToDb(next),
        })
        .then(({ error }) => {
          if (error) console.warn("Failed to persist profile to Supabase:", error.message);
        });
    },
    [supabase],
  );

  // Hydrate local cache and initialise Supabase Auth + Profile
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem(KEY_THEME) as Theme | null;
      const initialTheme =
        storedTheme ??
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState(initialTheme);
      applyTheme(initialTheme);

      const storedLang = localStorage.getItem(KEY_LANG) as Lang | null;
      if (storedLang === "id" || storedLang === "jv") setLangState(storedLang);

      const storedProfile = localStorage.getItem(KEY_PROFILE);
      if (storedProfile) {
        setProfile({ ...DEFAULT_PROFILE, ...(JSON.parse(storedProfile) as Partial<Profile>) });
      }
    } catch {
      /* storage unavailable — fall back to defaults */
    }

    // Check current auth user
    supabase.auth.getUser().then(({ data: { user: currentUser } }) => {
      if (currentUser) {
        setUser(currentUser);
        syncFromSupabase(currentUser);
      } else {
        setUser(null);
        setProfile(DEFAULT_PROFILE);
        try {
          localStorage.removeItem(KEY_PROFILE);
        } catch {}
      }
      setReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        await syncFromSupabase(nextUser);
      } else {
        setProfile(DEFAULT_PROFILE);
        try {
          localStorage.removeItem(KEY_PROFILE);
        } catch {}
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase, syncFromSupabase]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyTheme(next);
    try {
      localStorage.setItem(KEY_THEME, next);
    } catch {}
  }, []);

  const toggle = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme, setTheme],
  );

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(KEY_LANG, next);
    } catch {}
  }, []);

  const persist = useCallback(
    (next: Profile) => {
      setProfile(next);
      try {
        localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
      } catch {}
      syncToSupabase(next);
    },
    [syncToSupabase],
  );

  const update = useCallback(
    (patch: Partial<Profile>) => {
      setProfile((prev) => {
        const next = { ...prev, ...patch };
        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
        } catch {}
        syncToSupabase(next);
        return next;
      });
    },
    [syncToSupabase],
  );

  // Swap the active track while preserving each track's own progression.
  // The current flat fields are snapshotted into trackData[oldTrack]; the target
  // track's saved slice (or a fresh one) is loaded into the flat fields. Badges
  // and streak stay untouched — they are account-wide.
  const switchTrack = useCallback(
    (next: Track) => {
      setProfile((prev) => {
        if (prev.track === next) return prev;

        const snapshot: TrackProgress = {
          ageBand: prev.ageBand,
          bizType: prev.bizType,
          dailyGoal: prev.dailyGoal,
          levelIndex: prev.levelIndex,
          unlockedLevels: prev.unlockedLevels,
          xp: prev.xp,
          completed: prev.completed,
          bestScores: prev.bestScores,
          weekXp: prev.weekXp,
        };

        const incoming = prev.trackData?.[next] ?? freshTrackProgress(next);

        const nextProfile: Profile = {
          ...prev,
          track: next,
          ageBand: incoming.ageBand,
          bizType: incoming.bizType,
          dailyGoal: incoming.dailyGoal,
          levelIndex: incoming.levelIndex,
          unlockedLevels: incoming.unlockedLevels,
          xp: incoming.xp,
          completed: incoming.completed,
          bestScores: incoming.bestScores,
          weekXp: incoming.weekXp,
          trackData: { ...prev.trackData, [prev.track]: snapshot },
        };

        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(nextProfile));
        } catch {}
        syncToSupabase(nextProfile);
        return nextProfile;
      });
    },
    [syncToSupabase],
  );

  const completeItem = useCallback(
    (itemId: string, xp: number) => {
      setProfile((prev) => {
        const already = prev.completed.includes(itemId);
        const week = [...prev.weekXp];
        // JS getDay(): 0 = Sunday. Our week strip starts on Monday.
        const dayIdx = (new Date().getDay() + 6) % 7;
        week[dayIdx] = (week[dayIdx] ?? 0) + xp;
        const next: Profile = {
          ...prev,
          xp: prev.xp + xp,
          weekXp: week,
          completed: already ? prev.completed : [...prev.completed, itemId],
        };
        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
        } catch {}
        syncToSupabase(next);
        return next;
      });
    },
    [syncToSupabase],
  );

  const recordScore = useCallback(
    (gameId: string, score: number) => {
      setProfile((prev) => {
        const best = Math.max(prev.bestScores[gameId] ?? 0, score);
        const next = { ...prev, bestScores: { ...prev.bestScores, [gameId]: best } };
        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
        } catch {}
        syncToSupabase(next);
        return next;
      });
    },
    [syncToSupabase],
  );

  const awardBadge = useCallback(
    (badgeId: string) => {
      setProfile((prev) => {
        if (prev.badges.includes(badgeId)) return prev;
        const next = { ...prev, badges: [...prev.badges, badgeId] };
        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
        } catch {}
        syncToSupabase(next);
        return next;
      });
    },
    [syncToSupabase],
  );

  const reset = useCallback(() => persist(DEFAULT_PROFILE), [persist]);

  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch {}
    setUser(null);
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(KEY_PROFILE);
    } catch {}
  }, [supabase]);

  const isDone = useCallback(
    (itemId: string) => profile.completed.includes(itemId),
    [profile.completed],
  );

  const t = useCallback(
    (key: StringKey) => dictionaries[lang][key] ?? dictionaries.id[key] ?? key,
    [lang],
  );

  const themeValue = useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle]);
  const langValue = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  const profileValue = useMemo(
    () => ({
      profile,
      ready,
      user,
      update,
      switchTrack,
      completeItem,
      isDone,
      recordScore,
      awardBadge,
      reset,
      signOut,
    }),
    [profile, ready, user, update, switchTrack, completeItem, isDone, recordScore, awardBadge, reset, signOut],
  );

  return (
    <ThemeCtx.Provider value={themeValue}>
      <LangCtx.Provider value={langValue}>
        <ProfileCtx.Provider value={profileValue}>
          <ToastProvider>{children}</ToastProvider>
        </ProfileCtx.Provider>
      </LangCtx.Provider>
    </ThemeCtx.Provider>
  );
}
