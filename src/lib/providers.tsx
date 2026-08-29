"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, type Lang, type StringKey } from "@/lib/i18n/dict";
import { THEME_KEY as KEY_THEME } from "@/lib/theme-script";
import { ToastProvider } from "@/components/ui/Toast";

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
   Frontend-only: everything lives in localStorage. No network, no Supabase.
   ========================================================================== */

export type Track = "kids" | "umkm";

export interface Profile {
  name: string;
  email: string;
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
  joinedAt: string;
  onboarded: boolean;
}

const DEFAULT_PROFILE: Profile = {
  name: "Teman Belajar",
  email: "belajar@sardonoharjo.id",
  track: "kids",
  ageBand: "ob.age1",
  bizType: "",
  dailyGoal: 10,
  levelIndex: 0,
  unlockedLevels: [0],
  xp: 340,
  streak: 4,
  completed: ["k1-l1", "k1-q1", "k1-g1", "k2-l1"],
  badges: ["first-step", "word-collector", "streak-3"],
  bestScores: {},
  weekXp: [20, 45, 0, 60, 35, 50, 30],
  joinedAt: "2026-08-02",
  onboarded: false,
};

interface ProfileCtxValue {
  profile: Profile;
  ready: boolean;
  update: (patch: Partial<Profile>) => void;
  completeItem: (id: string, xp: number) => void;
  isDone: (id: string) => boolean;
  recordScore: (gameId: string, score: number) => void;
  awardBadge: (id: string) => void;
  reset: () => void;
}

const ProfileCtx = createContext<ProfileCtxValue>({
  profile: DEFAULT_PROFILE,
  ready: false,
  update: () => {},
  completeItem: () => {},
  isDone: () => false,
  recordScore: () => {},
  awardBadge: () => {},
  reset: () => {},
});

export const useProfile = () => useContext(ProfileCtx);

/* ==========================================================================
   Root provider
   ========================================================================== */

/**
 * The theme is written to a `data-theme` attribute rather than a class on
 * <html>. React renders <html className={...}> itself, so toggling a class
 * there means two owners for one attribute; `data-theme` is ours alone.
 */
function applyTheme(next: Theme) {
  document.documentElement.setAttribute("data-theme", next);
}


const KEY_LANG = "ks.lang";
const KEY_PROFILE = "ks.profile";

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [lang, setLangState] = useState<Lang>("id");
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [ready, setReady] = useState(false);

  /* Hydrate from localStorage once on mount. This has to be an effect: the
     server render cannot see localStorage, so stored values can only be
     adopted after the first client paint. */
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
    setReady(true);
  }, []);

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

  const persist = useCallback((next: Profile) => {
    setProfile(next);
    try {
      localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
    } catch {}
  }, []);

  const update = useCallback(
    (patch: Partial<Profile>) => {
      setProfile((prev) => {
        const next = { ...prev, ...patch };
        try {
          localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
        } catch {}
        return next;
      });
    },
    [],
  );

  const completeItem = useCallback((itemId: string, xp: number) => {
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
      return next;
    });
  }, []);

  const recordScore = useCallback((gameId: string, score: number) => {
    setProfile((prev) => {
      const best = Math.max(prev.bestScores[gameId] ?? 0, score);
      const next = { ...prev, bestScores: { ...prev.bestScores, [gameId]: best } };
      try {
        localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const awardBadge = useCallback((badgeId: string) => {
    setProfile((prev) => {
      if (prev.badges.includes(badgeId)) return prev;
      const next = { ...prev, badges: [...prev.badges, badgeId] };
      try {
        localStorage.setItem(KEY_PROFILE, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const reset = useCallback(() => persist(DEFAULT_PROFILE), [persist]);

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
    () => ({ profile, ready, update, completeItem, isDone, recordScore, awardBadge, reset }),
    [profile, ready, update, completeItem, isDone, recordScore, awardBadge, reset],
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

/**
 * Runs before paint so a dark-mode visitor never sees a cream flash.
 * Injected as a raw <script> in the root layout.
 */
