import type { Track, Profile } from "@/lib/providers";

export type UserStatus = "active" | "idle" | "suspended";
export type UserRole = "learner" | "mentor" | "admin";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  track: Track;
  /** Sub-group label: age band for kids, business type for UMKM. */
  segment: string;
  level: number;
  xp: number;
  streak: number;
  lessonsDone: number;
  accuracy: number;
  lastSeen: string;
  joined: string;
  status: UserStatus;
  role: UserRole;
  dusun: string;
}

export const DUSUN = [
  "Candi Winangun",
  "Jetisjogopaten",
  "Sanggrahan",
  "Ngemplak Caban",
  "Rejodani",
  "Gondanglegi",
  "Nglaban",
  "Karang Mojo",
];

export function profileToAdminUser(p: Profile & { id?: string; updated_at?: string }): AdminUser {
  const completedLessons = (p.completed || []).filter((c) => c.includes("-l")).length;
  return {
    id: p.id || p.email || "u-user",
    name: p.name || "Peserta",
    email: p.email || "",
    track: p.track || "kids",
    segment: p.track === "kids" ? p.ageBand || "6-8 tahun" : p.bizType || "Warung makan",
    level: p.levelIndex || 0,
    xp: p.xp || 0,
    streak: p.streak || 0,
    lessonsDone: completedLessons,
    accuracy: 90,
    lastSeen: p.joinedAt || new Date().toISOString().slice(0, 10),
    joined: p.joinedAt || new Date().toISOString().slice(0, 10),
    status: p.status || "active",
    role: p.role || "learner",
    dusun: p.dusun || DUSUN[0],
  };
}

// Default empty real users set
export const ADMIN_USERS: AdminUser[] = [];

/* -------------------------------------------------------------------------
   Aggregates for the admin overview
   ------------------------------------------------------------------------- */

export const SIGNUPS_BY_WEEK = [
  { week: "M1", kids: 2, umkm: 1 },
  { week: "M2", kids: 5, umkm: 3 },
  { week: "M3", kids: 7, umkm: 4 },
  { week: "M4", kids: 12, umkm: 8 },
];

export const STAGE_COMPLETION = [
  { stage: "Hewan di Sekitar", track: "kids" as Track, started: 12, finished: 10 },
  { stage: "Alam Sekitar", track: "kids" as Track, started: 8, finished: 6 },
  { stage: "Barang di Rumah", track: "kids" as Track, started: 5, finished: 4 },
  { stage: "Menyambut Tamu", track: "umkm" as Track, started: 9, finished: 7 },
  { stage: "Menyebut Harga", track: "umkm" as Track, started: 6, finished: 4 },
];

export const ADMIN_ALERTS: {
  id: string;
  tone: "info" | "warn" | "good";
  title: { id: string; jv: string };
  body: { id: string; jv: string };
}[] = [
  {
    id: "a1",
    tone: "info",
    title: { id: "Selamat datang di Panel Pengelola", jv: "Sugeng rawuh ing Panel Pengelola" },
    body: {
      id: "Platform Ngomong! terhubung langsung ke database Supabase.",
      jv: "Platform Ngomong! kasambung langsung menyang database Supabase.",
    },
  },
];

/* -------------------------------------------------------------------------
   Leaderboard (learner-facing)
   ------------------------------------------------------------------------- */

export interface RankRow {
  name: string;
  xp: number;
  track: Track;
  dusun: string;
  isYou?: boolean;
}

export const LEADERBOARD: RankRow[] = [];
