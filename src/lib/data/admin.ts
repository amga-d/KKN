import type { Track } from "@/lib/providers";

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

/* Sardonoharjo is made up of several dusun; using them keeps the admin
   screens recognisable to whoever from the kalurahan ends up running this. */
const DUSUN = [
  "Candi Winangun",
  "Jetisjogopaten",
  "Sanggrahan",
  "Ngemplak Caban",
  "Rejodani",
  "Gondanglegi",
  "Nglaban",
  "Karang Mojo",
];

const rows: Array<[string, string, Track, string, number, number, number, number, number, string, string, UserStatus, UserRole, number]> = [
  ["Rara Ayu Pramesti", "rara.ayu", "kids", "6-8 tahun", 1, 1840, 22, 41, 94, "2026-08-25", "2026-06-14", "active", "learner", 0],
  ["Bagas Nur Setiawan", "bagas.nur", "kids", "9-11 tahun", 2, 3120, 31, 68, 91, "2026-08-25", "2026-05-02", "active", "learner", 1],
  ["Siti Marfuah", "siti.marfuah", "umkm", "Warung makan", 1, 1420, 12, 33, 88, "2026-08-25", "2026-06-01", "active", "learner", 0],
  ["Dwi Handoko", "dwi.handoko", "umkm", "Kerajinan", 0, 620, 5, 15, 79, "2026-08-24", "2026-07-19", "active", "learner", 4],
  ["Nabila Zahra", "nabila.zahra", "kids", "9-11 tahun", 1, 2260, 18, 52, 96, "2026-08-25", "2026-05-28", "active", "learner", 2],
  ["Pak Sugeng Riyadi", "sugeng.riyadi", "umkm", "Penginapan", 1, 1750, 9, 38, 84, "2026-08-24", "2026-04-22", "active", "mentor", 3],
  ["Alifia Ramadhani", "alifia.rama", "kids", "6-8 tahun", 0, 480, 3, 11, 86, "2026-08-23", "2026-08-01", "active", "learner", 5],
  ["Yoga Prasetya", "yoga.prasetya", "kids", "12+ tahun", 2, 4080, 44, 89, 93, "2026-08-25", "2026-03-11", "active", "learner", 1],
  ["Bu Endang Wahyuni", "endang.wahyuni", "umkm", "Toko & jasa", 0, 340, 2, 8, 71, "2026-08-19", "2026-08-05", "idle", "learner", 6],
  ["Fajar Nugroho", "fajar.nugroho", "umkm", "Kerajinan", 1, 1290, 7, 29, 82, "2026-08-24", "2026-06-30", "active", "learner", 2],
  ["Kirana Melati", "kirana.melati", "kids", "6-8 tahun", 0, 720, 6, 17, 90, "2026-08-25", "2026-07-08", "active", "learner", 0],
  ["Rizky Maulana", "rizky.maulana", "kids", "9-11 tahun", 1, 1560, 11, 36, 87, "2026-08-22", "2026-06-18", "active", "learner", 7],
  ["Bu Painem", "painem.warung", "umkm", "Warung makan", 0, 260, 1, 6, 68, "2026-08-11", "2026-08-04", "idle", "learner", 4],
  ["Dimas Aryanto", "dimas.aryanto", "kids", "12+ tahun", 2, 3640, 27, 74, 92, "2026-08-25", "2026-04-09", "active", "learner", 3],
  ["Wulan Sari", "wulan.sari", "umkm", "Kerajinan", 1, 1980, 15, 44, 89, "2026-08-25", "2026-05-16", "active", "mentor", 1],
  ["Adit Kurniawan", "adit.kurnia", "kids", "9-11 tahun", 0, 900, 8, 21, 83, "2026-08-23", "2026-07-21", "active", "learner", 5],
  ["Pak Marno", "marno.angkringan", "umkm", "Warung makan", 0, 410, 4, 10, 74, "2026-08-20", "2026-07-30", "idle", "learner", 6],
  ["Salsabila Putri", "salsa.putri", "kids", "6-8 tahun", 1, 1340, 13, 32, 95, "2026-08-25", "2026-06-25", "active", "learner", 2],
  ["Bayu Anggara", "bayu.anggara", "umkm", "Penginapan", 1, 1610, 10, 37, 85, "2026-08-24", "2026-05-30", "active", "learner", 3],
  ["Intan Permata", "intan.permata", "kids", "12+ tahun", 1, 2140, 19, 49, 91, "2026-08-25", "2026-06-06", "active", "learner", 0],
  ["Bu Tumini", "tumini.jajan", "umkm", "Warung makan", 0, 180, 0, 4, 62, "2026-07-28", "2026-07-24", "idle", "learner", 7],
  ["Galih Pratama", "galih.pratama", "kids", "9-11 tahun", 0, 640, 5, 14, 80, "2026-08-22", "2026-07-15", "active", "learner", 4],
  ["Hanifah Rahmawati", "hanifah.rahma", "umkm", "Toko & jasa", 1, 1120, 9, 26, 86, "2026-08-25", "2026-06-20", "active", "learner", 1],
  ["Tegar Wicaksono", "tegar.wicak", "kids", "12+ tahun", 2, 2980, 24, 63, 90, "2026-08-24", "2026-04-30", "active", "learner", 5],
  ["Pak Slamet Riyanto", "slamet.riyanto", "umkm", "Kerajinan", 0, 520, 3, 12, 76, "2026-08-18", "2026-07-27", "idle", "learner", 6],
  ["Zahra Aulia", "zahra.aulia", "kids", "6-8 tahun", 0, 380, 2, 9, 88, "2026-08-25", "2026-08-08", "active", "learner", 2],
  ["Andi Setiawan", "andi.setiawan", "umkm", "Toko & jasa", 0, 0, 0, 0, 0, "2026-08-06", "2026-08-06", "suspended", "learner", 3],
  ["Larasati Dewi", "laras.dewi", "kids", "9-11 tahun", 1, 1720, 16, 40, 93, "2026-08-25", "2026-06-11", "active", "learner", 0],
  ["Pak Joko Susilo", "joko.susilo", "umkm", "Penginapan", 2, 2540, 21, 56, 87, "2026-08-25", "2026-04-15", "active", "learner", 1],
  ["Naufal Hakim", "naufal.hakim", "kids", "12+ tahun", 1, 1460, 12, 34, 89, "2026-08-23", "2026-06-28", "active", "learner", 4],
  ["Bu Wagiyem", "wagiyem.oleh", "umkm", "Kerajinan", 0, 290, 1, 7, 70, "2026-08-14", "2026-08-02", "idle", "learner", 5],
  ["Citra Lestari", "citra.lestari", "kids", "6-8 tahun", 0, 810, 7, 19, 92, "2026-08-25", "2026-07-12", "active", "learner", 7],
  ["Rendra Aditya", "rendra.aditya", "umkm", "Toko & jasa", 1, 1380, 11, 31, 84, "2026-08-24", "2026-06-16", "active", "learner", 2],
  ["Mila Anggraini", "mila.anggraini", "kids", "9-11 tahun", 2, 3260, 29, 71, 94, "2026-08-25", "2026-04-27", "active", "learner", 3],
  ["Pak Darmaji", "darmaji.tani", "umkm", "Warung makan", 0, 440, 4, 11, 77, "2026-08-21", "2026-07-25", "active", "learner", 6],
  ["Aisyah Nur Fadhilah", "aisyah.nur", "kids", "6-8 tahun", 1, 1180, 10, 28, 91, "2026-08-25", "2026-06-22", "active", "learner", 0],
  ["Ilham Ramadhan", "ilham.rama", "kids", "12+ tahun", 1, 1900, 17, 45, 88, "2026-08-24", "2026-05-20", "active", "learner", 1],
  ["Bu Sri Hartati", "sri.hartati", "umkm", "Kerajinan", 1, 1540, 13, 35, 86, "2026-08-25", "2026-05-25", "active", "mentor", 4],
  ["Arif Budiman", "arif.budiman", "umkm", "Penginapan", 0, 700, 6, 16, 81, "2026-08-23", "2026-07-17", "active", "learner", 5],
  ["Tim KKN UII 73", "kkn.uii73", "kids", "Pengelola", 2, 5200, 60, 120, 98, "2026-08-25", "2026-03-01", "active", "admin", 0],
];

export const ADMIN_USERS: AdminUser[] = rows.map((r, i) => ({
  id: `u-${String(i + 1).padStart(3, "0")}`,
  name: r[0],
  email: `${r[1]}@warga.sardonoharjo.id`,
  track: r[2],
  segment: r[3],
  level: r[4],
  xp: r[5],
  streak: r[6],
  lessonsDone: r[7],
  accuracy: r[8],
  lastSeen: r[9],
  joined: r[10],
  status: r[11],
  role: r[12],
  dusun: DUSUN[r[13]],
}));

/* -------------------------------------------------------------------------
   Aggregates for the admin overview
   ------------------------------------------------------------------------- */

export const SIGNUPS_BY_WEEK = [
  { week: "M1", kids: 6, umkm: 3 },
  { week: "M2", kids: 11, umkm: 5 },
  { week: "M3", kids: 9, umkm: 8 },
  { week: "M4", kids: 14, umkm: 7 },
  { week: "M5", kids: 18, umkm: 12 },
  { week: "M6", kids: 15, umkm: 16 },
  { week: "M7", kids: 21, umkm: 14 },
  { week: "M8", kids: 24, umkm: 19 },
];

export const STAGE_COMPLETION = [
  { stage: "Hewan di Sekitar", track: "kids" as Track, started: 284, finished: 241 },
  { stage: "Alam Sekitar", track: "kids" as Track, started: 236, finished: 188 },
  { stage: "Barang di Rumah", track: "kids" as Track, started: 181, finished: 122 },
  { stage: "Makanan Kesukaan", track: "kids" as Track, started: 119, finished: 74 },
  { stage: "Menyambut Tamu", track: "umkm" as Track, started: 152, finished: 128 },
  { stage: "Menyebut Harga", track: "umkm" as Track, started: 124, finished: 79 },
  { stage: "Produk Saya", track: "umkm" as Track, started: 76, finished: 48 },
  { stage: "Balas Chat & Caption", track: "umkm" as Track, started: 45, finished: 22 },
];

export const ADMIN_ALERTS = [
  {
    id: "a1",
    tone: "warn" as const,
    title: { id: "Tahap \"Menyebut Harga\" banyak diulang", jv: "Tahapan \"Nyebut Rega\" akeh sing mbaleni" },
    body: {
      id: "36% pengguna UMKM gagal di kuis angka pada percobaan pertama. Pertimbangkan menambah satu pelajaran angka.",
      jv: "36% pangguna UMKM gagal ing kuis angka nalika njajal kapisan. Coba tambahi siji piwulang angka.",
    },
  },
  {
    id: "a2",
    tone: "info" as const,
    title: { id: "9 akun tidak aktif lebih dari 14 hari", jv: "9 akun ora aktif luwih saka 14 dina" },
    body: {
      id: "Sebagian besar dari kelompok UMKM. Pendamping dusun bisa menghubungi mereka.",
      jv: "Akeh-akehe saka klompok UMKM. Pendamping dusun bisa ngubungi.",
    },
  },
  {
    id: "a3",
    tone: "good" as const,
    title: { id: "Runtutan rata-rata naik 3 hari", jv: "Runtutan rata-rata munggah 3 dina" },
    body: {
      id: "Sejak mini game dipasang di akhir tiap tahap, rata-rata runtutan naik dari 7 ke 10 hari.",
      jv: "Wiwit dolanan cilik dipasang ing pungkasan saben tahapan, rata-rata runtutan munggah saka 7 dadi 10 dina.",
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

export const LEADERBOARD: RankRow[] = [
  { name: "Yoga Prasetya", xp: 720, track: "kids", dusun: "Jetisjogopaten" },
  { name: "Mila Anggraini", xp: 685, track: "kids", dusun: "Ngemplak Caban" },
  { name: "Pak Joko Susilo", xp: 640, track: "umkm", dusun: "Jetisjogopaten" },
  { name: "Nabila Zahra", xp: 610, track: "kids", dusun: "Sanggrahan" },
  { name: "Wulan Sari", xp: 585, track: "umkm", dusun: "Jetisjogopaten" },
  { name: "Dimas Aryanto", xp: 540, track: "kids", dusun: "Ngemplak Caban" },
  { name: "Siti Marfuah", xp: 505, track: "umkm", dusun: "Candi Winangun" },
  { name: "Intan Permata", xp: 470, track: "kids", dusun: "Candi Winangun" },
  { name: "Bagas Nur Setiawan", xp: 445, track: "kids", dusun: "Jetisjogopaten" },
  { name: "Bu Sri Hartati", xp: 420, track: "umkm", dusun: "Rejodani" },
  { name: "Tegar Wicaksono", xp: 395, track: "kids", dusun: "Rejodani" },
  { name: "Bayu Anggara", xp: 360, track: "umkm", dusun: "Ngemplak Caban" },
  { name: "Larasati Dewi", xp: 340, track: "kids", dusun: "Candi Winangun" },
  { name: "Hanifah Rahmawati", xp: 315, track: "umkm", dusun: "Sanggrahan" },
  { name: "Rizky Maulana", xp: 290, track: "kids", dusun: "Nglaban" },
];
