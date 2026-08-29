import type { Bi } from "@/lib/data/curriculum";
import type { Track } from "@/lib/providers";

/* -------------------------------------------------------------------------
   Announcements — written in the console, shown to learners
   ------------------------------------------------------------------------- */

export type Audience = "all" | Track;

export interface Announcement {
  id: string;
  title: Bi;
  body: Bi;
  date: string;
  audience: Audience;
  accent: "yellow" | "mint" | "teal" | "blush" | "terracotta";
  pinned: boolean;
  published: boolean;
}

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "an-007",
    date: "2026-08-26",
    audience: "all",
    accent: "mint",
    pinned: true,
    published: true,
    title: {
      id: "Tiga tingkat baru di setiap jalur",
      jv: "Telung tingkat anyar ing saben dalan",
    },
    body: {
      id: "Jalur Anak menambah Tubuh dan Rasa, Bermain dan Berteman, serta Cerita Panjang. Jalur UMKM menambah Bahan dan Cara Buat, Bisnis Sehari-hari, dan Melebarkan Usaha. Total kini 7 tingkat per jalur, 46 tahap, dan 232 kata.",
      jv: "Dalan Bocah nambah Awak lan Rasa, Dolanan lan Kekancan, sarta Crita Dawa. Dalan UMKM nambah Bahan lan Carane Gawe, Bisnis Saben Dina, lan Ngembangake Usaha. Saiki total 7 tingkat saben dalan, 46 tahapan, lan 232 tembung.",
    },
  },

  {
    id: "an-006",
    date: "2026-08-24",
    audience: "all",
    accent: "yellow",
    pinned: false,
    published: true,
    title: {
      id: "Materi baru: 10 tahap tambahan sudah terbuka",
      jv: "Materi anyar: 10 tahapan tambahan wis mbukak",
    },
    body: {
      id: "Jalur Anak menambah tahap Hewan Lain, Pemandangan Kampung, Isi Kamarku, Minum & Jajan, Pakaian & Bawaan, dan Cerita Liburan. Jalur UMKM menambah Alat & Perlengkapan, Pesanan & Pengiriman, Jam Buka & Reservasi, dan Berbicara dengan Turis.",
      jv: "Dalan Bocah nambah tahapan Kewan Liyane, Pemandangan Kampung, Isine Kamarku, Ngombe lan Jajan, Sandhangan lan Gawan, lan Crita Liburan. Dalan UMKM nambah Piranti lan Perlengkapan, Pesenan lan Kiriman, Jam Bukak lan Reservasi, lan Ngobrol karo Turis.",
    },
  },
  {
    id: "an-005",
    date: "2026-08-20",
    audience: "umkm",
    accent: "teal",
    pinned: false,
    published: true,
    title: {
      id: "Sesi latihan bersama di Balai Dusun Rejodani",
      jv: "Sesi gladhen bareng ing Balai Dusun Rejodani",
    },
    body: {
      id: "Sabtu, 30 Agustus, pukul 15.30. Bawa daftar menu atau produk Anda; kita latih menyebut harga dan menyambut pembeli asing langsung dengan pendamping.",
      jv: "Setu, 30 Agustus, jam 15.30. Gawaa dhaptar menu utawa produkmu; kita gladhen nyebut rega lan nampa pembeli manca langsung karo pendamping.",
    },
  },
  {
    id: "an-004",
    date: "2026-08-16",
    audience: "kids",
    accent: "blush",
    pinned: false,
    published: true,
    title: {
      id: "Lomba Tebak Gambar antar dusun",
      jv: "Lomba Bedhek Gambar antar dusun",
    },
    body: {
      id: "Skor tertinggi di mini game Tebak Gambar selama satu minggu akan mendapat hadiah alat tulis dari karang taruna. Mainkan sepuasnya, skor terbaik yang dihitung.",
      jv: "Skor paling dhuwur ing dolanan Bedhek Gambar sajrone saminggu bakal oleh hadiah alat tulis saka karang taruna. Dolanan sakarepe, skor paling apik sing diitung.",
    },
  },
  {
    id: "an-003",
    date: "2026-08-11",
    audience: "all",
    accent: "mint",
    pinned: false,
    published: true,
    title: {
      id: "Kamus kata sekarang bisa dibuka",
      jv: "Kamus tembung saiki bisa dibukak",
    },
    body: {
      id: "Semua kata yang pernah diajarkan kini bisa dicari di halaman Kamus, lengkap dengan arti dan contoh kalimat. Cocok untuk mengulang sebelum tidur.",
      jv: "Kabeh tembung sing tau diwulangake saiki bisa digoleki ing kaca Kamus, jangkep karo teges lan conto ukara. Cocog kanggo mbaleni sadurunge turu.",
    },
  },
  {
    id: "an-002",
    date: "2026-08-04",
    audience: "all",
    accent: "terracotta",
    pinned: false,
    published: true,
    title: {
      id: "Bahasa Jawa kini tersedia penuh",
      jv: "Basa Jawa saiki cumepak kebak",
    },
    body: {
      id: "Seluruh tampilan dan arti kata sudah tersedia dalam Basa Jawa. Ganti lewat tombol ID / JV di pojok atas atau di halaman Profil.",
      jv: "Kabeh tampilan lan teges tembung wis cumepak nganggo Basa Jawa. Gantia liwat tombol ID / JV ing pojok ndhuwur utawa ing kaca Profil.",
    },
  },
  {
    id: "an-001",
    date: "2026-07-28",
    audience: "all",
    accent: "yellow",
    pinned: false,
    published: false,
    title: {
      id: "Draf: rencana kelas tatap muka bulan depan",
      jv: "Draf: rencana kelas tatap muka sasi ngarep",
    },
    body: {
      id: "Belum diterbitkan. Menunggu konfirmasi jadwal balai dusun sebelum diumumkan ke semua pengguna.",
      jv: "Durung diterbitake. Ngenteni konfirmasi jadwal balai dusun sadurunge diumumake menyang kabeh pangguna.",
    },
  },
];

/* -------------------------------------------------------------------------
   Feedback inbox — what learners send back
   ------------------------------------------------------------------------- */

export type FeedbackKind = "bug" | "materi" | "usul" | "pujian";
export type FeedbackState = "baru" | "diproses" | "selesai";

export interface FeedbackItem {
  id: string;
  from: string;
  track: Track;
  dusun: string;
  date: string;
  kind: FeedbackKind;
  state: FeedbackState;
  message: string;
  /** Stage the message refers to, when the learner picked one. */
  stage?: string;
}

export const FEEDBACK: FeedbackItem[] = [
  {
    id: "f-012",
    from: "Siti Marfuah",
    track: "umkm",
    dusun: "Candi Winangun",
    date: "2026-08-25",
    kind: "materi",
    state: "baru",
    stage: "Menyebut Harga",
    message:
      "Angka ratusan ribu belum ada contohnya. Kalau ada tamu beli oleh-oleh banyak, saya bingung menyebut seratus lima puluh ribu.",
  },
  {
    id: "f-011",
    from: "Bagas Nur Setiawan",
    track: "kids",
    dusun: "Jetisjogopaten",
    date: "2026-08-25",
    kind: "usul",
    state: "baru",
    message: "Tambahin game baru dong, yang tebak suara hewan. Yang sekarang sudah hafal semua.",
  },
  {
    id: "f-010",
    from: "Pak Sugeng Riyadi",
    track: "umkm",
    dusun: "Ngemplak Caban",
    date: "2026-08-24",
    kind: "bug",
    state: "diproses",
    stage: "Menunjukkan Arah",
    message:
      "Tombol dengarkan tidak bunyi di HP saya. Merek Oppo, browsernya bawaan. Kalau pakai Chrome bisa.",
  },
  {
    id: "f-009",
    from: "Nabila Zahra",
    track: "kids",
    dusun: "Sanggrahan",
    date: "2026-08-24",
    kind: "pujian",
    state: "selesai",
    message: "Aku suka gambarnya, kayak digambar tangan. Kelincinya lucu.",
  },
  {
    id: "f-008",
    from: "Wulan Sari",
    track: "umkm",
    dusun: "Jetisjogopaten",
    date: "2026-08-23",
    kind: "materi",
    state: "diproses",
    stage: "Produk Saya",
    message:
      "Perlu kalimat untuk menjelaskan bahan kerajinan: rotan, pandan, enceng gondok. Sering ditanya turis.",
  },
  {
    id: "f-007",
    from: "Yoga Prasetya",
    track: "kids",
    dusun: "Jetisjogopaten",
    date: "2026-08-23",
    kind: "usul",
    state: "baru",
    message: "Boleh nggak nyawanya jadi lima? Tiga cepat habis kalau soalnya susun kalimat.",
  },
  {
    id: "f-006",
    from: "Bu Endang Wahyuni",
    track: "umkm",
    dusun: "Nglaban",
    date: "2026-08-19",
    kind: "bug",
    state: "selesai",
    message: "Tulisannya kekecilan untuk mata saya. Sudah saya besarkan dari setelan HP, sekarang bisa.",
  },
  {
    id: "f-005",
    from: "Kirana Melati",
    track: "kids",
    dusun: "Candi Winangun",
    date: "2026-08-18",
    kind: "pujian",
    state: "selesai",
    message: "Lencana Api Kecil akhirnya dapat! Sudah empat hari belajar terus.",
  },
  {
    id: "f-004",
    from: "Fajar Nugroho",
    track: "umkm",
    dusun: "Sanggrahan",
    date: "2026-08-17",
    kind: "materi",
    state: "baru",
    stage: "Balas Chat & Caption",
    message: "Minta contoh caption untuk produk baru dan diskon hari raya.",
  },
  {
    id: "f-003",
    from: "Dimas Aryanto",
    track: "kids",
    dusun: "Rejodani",
    date: "2026-08-15",
    kind: "usul",
    state: "diproses",
    message: "Kalau bisa ada mode gelap otomatis waktu malam. Sekarang harus ditekan sendiri.",
  },
  {
    id: "f-002",
    from: "Pak Marno",
    track: "umkm",
    dusun: "Gondanglegi",
    date: "2026-08-12",
    kind: "materi",
    state: "selesai",
    stage: "Menyambut Tamu",
    message: "Sudah saya tempel kalimat sapaan di angkringan. Kemarin ada bule, lancar.",
  },
  {
    id: "f-001",
    from: "Salsabila Putri",
    track: "kids",
    dusun: "Ngemplak Caban",
    date: "2026-08-10",
    kind: "bug",
    state: "selesai",
    message: "Waktu kuis, kalau HP dimiringkan tombolnya jadi ketutupan.",
  },
];

export const FEEDBACK_KIND_LABEL: Record<FeedbackKind, Bi> = {
  bug: { id: "Kendala", jv: "Alangan" },
  materi: { id: "Materi", jv: "Materi" },
  usul: { id: "Usulan", jv: "Usulan" },
  pujian: { id: "Apresiasi", jv: "Pangalembana" },
};

export const FEEDBACK_STATE_LABEL: Record<FeedbackState, Bi> = {
  baru: { id: "Baru", jv: "Anyar" },
  diproses: { id: "Diproses", jv: "Digarap" },
  selesai: { id: "Selesai", jv: "Rampung" },
};

/* -------------------------------------------------------------------------
   Reports — deeper analytics for the console
   ------------------------------------------------------------------------- */

export const DUSUN_ACTIVITY = [
  { dusun: "Candi Winangun", learners: 9, active: 7, xp: 12840 },
  { dusun: "Jetisjogopaten", learners: 8, active: 7, xp: 15320 },
  { dusun: "Ngemplak Caban", learners: 6, active: 5, xp: 9670 },
  { dusun: "Sanggrahan", learners: 5, active: 3, xp: 6420 },
  { dusun: "Rejodani", learners: 5, active: 4, xp: 7180 },
  { dusun: "Gondanglegi", learners: 3, active: 1, xp: 2310 },
  { dusun: "Nglaban", learners: 2, active: 1, xp: 1740 },
  { dusun: "Karang Mojo", learners: 2, active: 2, xp: 3050 },
];

export const HOURLY_ACTIVITY = [
  { hour: "05", value: 4 },
  { hour: "07", value: 11 },
  { hour: "09", value: 7 },
  { hour: "11", value: 5 },
  { hour: "13", value: 9 },
  { hour: "15", value: 18 },
  { hour: "17", value: 24 },
  { hour: "19", value: 31 },
  { hour: "21", value: 16 },
  { hour: "23", value: 5 },
];

export const RETENTION_WEEKS = [
  { week: { id: "Minggu 1", jv: "Minggu 1" }, pct: 100 },
  { week: { id: "Minggu 2", jv: "Minggu 2" }, pct: 78 },
  { week: { id: "Minggu 3", jv: "Minggu 3" }, pct: 61 },
  { week: { id: "Minggu 4", jv: "Minggu 4" }, pct: 54 },
  { week: { id: "Minggu 5", jv: "Minggu 5" }, pct: 49 },
  { week: { id: "Minggu 6", jv: "Minggu 6" }, pct: 46 },
];

export const HARDEST_QUESTIONS = [
  { stage: "Menyebut Harga", prompt: "twenty five thousand", missRate: 41, track: "umkm" as Track },
  { stage: "Kegiatan Harianku", prompt: "I wake up at five", missRate: 37, track: "kids" as Track },
  { stage: "Jam Buka & Reservasi", prompt: "We are closed on Monday", missRate: 34, track: "umkm" as Track },
  { stage: "Pakaian & Bawaan", prompt: "umbrella", missRate: 29, track: "kids" as Track },
  { stage: "Cerita di Balik Produk", prompt: "Every piece is different", missRate: 27, track: "umkm" as Track },
  { stage: "Pemandangan Kampung", prompt: "rainbow", missRate: 24, track: "kids" as Track },
];
