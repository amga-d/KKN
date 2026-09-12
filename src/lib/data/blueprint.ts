import type { Accent, Bi } from "@/lib/data/curriculum";
import type { PictoName } from "@/components/doodles/Pictogram";

/**
 * Blueprint Kampung Inggris Sardonoharjo — the public profile of the
 * programme. Kept as data so every string exists in both interface languages
 * and the page component stays pure layout, the same way site.ts works.
 *
 * This is deliberately NOT the whole blueprint. The working documents also
 * carry revenue-sharing percentages, the inter-period handover checklist, the
 * period-exit criteria and the open decision list; all of that is internal
 * negotiation material and would bury the thing a visitor actually came for.
 * What stays here: the idea, the vision, the eight missions, what is taught to
 * whom, where it happens, who runs it, and how it is handed over.
 */

/* -------------------------------------------------------------------------
   The idea
   ------------------------------------------------------------------------- */

export const BLUEPRINT_VISION: Bi = {
  id: "Terwujudnya Sardonoharjo sebagai Kampung Inggris berbasis masyarakat yang mandiri, inklusif, dan berkelanjutan, di mana kemampuan berbahasa Inggris tumbuh menjadi keterampilan sosial dan bernilai ekonomi bagi warga lintas usia.",
  jv: "Kawujude Sardonoharjo dadi Kampung Inggris adhedhasar masyarakat sing mandiri, mbukak kanggo sapa wae, lan lestari, ing ngendi kabisan basa Inggris tuwuh dadi katrampilan sosial lan duwe aji ekonomi kanggo warga saka sakabehing umur.",
};

/** The one line the whole document is built to defend. */
export const BLUEPRINT_CLAIM: Bi = {
  id: "Program ini dimiliki masyarakat sejak hari pertama. Mahasiswa mengerjakan bagian terbesar di awal, lalu perlahan mundur.",
  jv: "Program iki diduweni masyarakat wiwit dina kapisan. Mahasiswa nggarap perangan paling gedhe ing wiwitan, banjur alon-alon mundur.",
};

/* -------------------------------------------------------------------------
   Eight missions
   ------------------------------------------------------------------------- */

export interface Mission {
  title: Bi;
  body: Bi;
  accent: Accent;
  picto: PictoName;
}

export const BLUEPRINT_MISSIONS: Mission[] = [
  {
    title: { id: "Fondasi ekosistem", jv: "Pondasi ekosistem" },
    body: {
      id: "Pemetaan potensi wilayah, penataan kelembagaan, dan penyiapan kader lokal sebagai penggerak jangka panjang.",
      jv: "Mapping potensi wilayah, nata kelembagaan, lan nyiapake kader lokal minangka panggerak jangka panjang.",
    },
    accent: "mint",
    picto: "field",
  },
  {
    title: { id: "Kemampuan lintas usia", jv: "Kabisan lintas umur" },
    body: {
      id: "Kemampuan dasar berbahasa Inggris yang naik bertahap, dengan jalur khusus untuk anak, pelajar, warga dewasa, dan pelaku usaha.",
      jv: "Kabisan dhasar basa Inggris sing munggah mboko sethithik, kanthi dalan mligi kanggo bocah, pelajar, warga diwasa, lan pelaku usaha.",
    },
    accent: "teal",
    picto: "book",
  },
  {
    title: { id: "Lingkungan yang dipakai", jv: "Papan sing kanggo" },
    body: {
      id: "Zona berbahasa Inggris dan praktik harian di ruang publik serta fasilitas yang sudah ada di kalurahan.",
      jv: "Zona basa Inggris lan praktik saben dina ing ruang umum sarta fasilitas sing wis ana ing kalurahan.",
    },
    accent: "blush",
    picto: "bench",
  },
  {
    title: { id: "Kader penggerak", jv: "Kader panggerak" },
    body: {
      id: "Pengajar lokal, pemuda, dan relawan warga dilatih secara terstruktur untuk memimpin kelas sendiri.",
      jv: "Guru lokal, para nom-noman, lan relawan warga dilatih kanthi kasusun supaya bisa mimpin kelas dhewe.",
    },
    accent: "yellow",
    picto: "hand",
  },
  {
    title: { id: "Sinergi dan jejaring", jv: "Sinergi lan jejaring" },
    body: {
      id: "Jejaring eksternal memperkuat kapasitas pengajaran sekaligus menjaga ekosistem tetap hidup.",
      jv: "Jejaring saka njaba nguwatake kapasitas mulang sekaligus njaga ekosistem tetep urip.",
    },
    accent: "mint",
    picto: "bridge",
  },
  {
    title: { id: "Nilai ekonomi", jv: "Aji ekonomi" },
    body: {
      id: "Bahasa Inggris disambungkan ke peluang nyata: UMKM, hunian kos, dan potensi wisata di sekitar wilayah.",
      jv: "Basa Inggris disambungake menyang kalodhangan nyata: UMKM, papan kos, lan potensi wisata ing sakiwa-tengene.",
    },
    accent: "yellow",
    picto: "stall",
  },
  {
    title: { id: "Dokumentasi digital", jv: "Dokumentasi digital" },
    body: {
      id: "Sistem informasi dan arsip digital agar program bisa diteruskan lintas periode tanpa kehilangan jejak.",
      jv: "Sistem informasi lan arsip digital supaya program bisa diterusake ing saben periode tanpa kelangan tilas.",
    },
    accent: "teal",
    picto: "notebook",
  },
  {
    title: { id: "Transisi mandiri", jv: "Owah dadi mandiri" },
    body: {
      id: "Pengelolaan diserahkan kepada kelompok warga atau lembaga desa, dengan nilai keislaman dan kearifan lokal di dalamnya.",
      jv: "Pangolahan dipasrahake marang kelompok warga utawa lembaga desa, kanthi nilai keislaman lan kawicaksanan lokal ing jerone.",
    },
    accent: "blush",
    picto: "mosque",
  },
];

/* -------------------------------------------------------------------------
   What is taught, and to whom
   ------------------------------------------------------------------------- */

export interface Segment {
  program: string;
  who: Bi;
  goal: Bi;
  accent: Accent;
  picto: PictoName;
  /** Running now, or queued for a later period. */
  live: boolean;
}

export const BLUEPRINT_SEGMENTS: Segment[] = [
  {
    program: "English for Kids",
    who: { id: "Anak TK dan SD", jv: "Bocah TK lan SD" },
    goal: {
      id: "Membangun kebiasaan dan rasa percaya diri anak memakai bahasa Inggris sederhana sehari-hari, lewat gambar, suara, dan permainan.",
      jv: "Mbangun pakulinan lan rasa percaya dhiri bocah nganggo basa Inggris prasaja saben dina, liwat gambar, swara, lan dolanan.",
    },
    accent: "mint",
    picto: "kite",
    live: true,
  },
  {
    program: "English for Business",
    who: { id: "Pelaku usaha UMKM", jv: "Pelaku usaha UMKM" },
    goal: {
      id: "Bahasa Inggris yang langsung dipakai berjualan: menyambut pembeli, menyebut harga, dan menjelaskan produk.",
      jv: "Basa Inggris sing langsung dienggo dodolan: nampa pembeli, nyebut rega, lan njlentrehake produk.",
    },
    accent: "teal",
    picto: "stall",
    live: true,
  },
  {
    program: "English for Students",
    who: { id: "Pelajar SMP dan SMA", jv: "Pelajar SMP lan SMA" },
    goal: {
      id: "Bahasa Inggris yang lebih mendalam untuk keperluan akademis.",
      jv: "Basa Inggris sing luwih jero kanggo kabutuhan sekolah.",
    },
    accent: "blush",
    picto: "backpack",
    live: false,
  },
  {
    program: "English for Daily Life",
    who: { id: "Warga dewasa umum", jv: "Warga diwasa umum" },
    goal: {
      id: "Bahasa Inggris untuk percakapan sehari-hari.",
      jv: "Basa Inggris kanggo omong-omongan saben dina.",
    },
    accent: "yellow",
    picto: "smile",
    live: false,
  },
  {
    program: "English of Official Business",
    who: { id: "Administrasi kalurahan", jv: "Administrasi kalurahan" },
    goal: {
      id: "Bahasa Inggris untuk keperluan resmi dan surat-menyurat lembaga.",
      jv: "Basa Inggris kanggo kaperluan resmi lan layang-layangan lembaga.",
    },
    accent: "terracotta",
    picto: "envelope",
    live: false,
  },
];

/* -------------------------------------------------------------------------
   Where it happens.
   The map is drawn twice, because one drawing cannot serve both shapes: `pin`
   places the venue on the wide landscape map (its own 900x560 space) and
   `pinSm` on the portrait map phones get (360x620), where there is room to
   write each name under its pin. Both keep the pins and the numbered list in
   sync with each other.
   ------------------------------------------------------------------------- */

export interface Venue {
  name: string;
  kind: Bi;
  role: Bi;
  picto: PictoName;
  accent: Accent;
  pin: { x: number; y: number };
  pinSm: { x: number; y: number };
}

export const BLUEPRINT_VENUES: Venue[] = [
  {
    name: "English Cafe",
    kind: { id: "Joglo Joeara", jv: "Joglo Joeara" },
    role: {
      id: "Tempat dan fasilitas kegiatan, sekaligus ruang praktik yang santai untuk kelas sore.",
      jv: "Papan lan fasilitas kegiyatan, sekaligus ruang praktik sing santai kanggo kelas sore.",
    },
    picto: "cup",
    accent: "terracotta",
    pin: { x: 330, y: 300 },
    pinSm: { x: 80, y: 120 },
  },
  {
    name: "Rumah Inggris",
    kind: { id: "Mitra kelas", jv: "Mitra kelas" },
    role: {
      id: "Tempat kelas dengan pengalaman menjalankan les, membuka jangkauan peserta baru.",
      jv: "Papan kelas kanthi pengalaman njalanake les, mbukak jangkauan peserta anyar.",
    },
    picto: "house",
    accent: "teal",
    pin: { x: 800, y: 172 },
    pinSm: { x: 270, y: 190 },
  },
  {
    name: "Perpustakaan RT 01",
    kind: { id: "Titik kegiatan anak", jv: "Titik kegiyatan bocah" },
    role: {
      id: "Ruang baca warga yang menjadi rumah tetap kelas anak dan English Corner.",
      jv: "Ruang maca warga sing dadi omah tetep kelas bocah lan English Corner.",
    },
    picto: "book",
    accent: "mint",
    pin: { x: 520, y: 320 },
    pinSm: { x: 95, y: 300 },
  },
  {
    name: "Sekolah dan TPA",
    kind: { id: "Pintu masuk peserta", jv: "Lawang mlebu peserta" },
    role: {
      id: "Membuka akses ke anak-anak dan menjadi sumber calon kader tutor dari guru dan pengurus.",
      jv: "Mbukak dalan menyang bocah-bocah lan dadi sumber calon kader tutor saka guru lan pengurus.",
    },
    picto: "school",
    accent: "blush",
    pin: { x: 185, y: 450 },
    pinSm: { x: 265, y: 395 },
  },
  {
    name: "Tempat usaha warga",
    kind: { id: "Ruang praktik UMKM", jv: "Ruang praktik UMKM" },
    role: {
      id: "Warung, lapak kuliner, dan tempat kerajinan dipakai untuk praktik melayani pembeli langsung.",
      jv: "Warung, lapak kuliner, lan papan kerajinan dienggo praktik ngladeni pembeli langsung.",
    },
    picto: "basket",
    accent: "yellow",
    pin: { x: 720, y: 435 },
    pinSm: { x: 105, y: 495 },
  },
];

/* -------------------------------------------------------------------------
   How the programme is handed over, in one line per period
   ------------------------------------------------------------------------- */

export interface Period {
  label: string;
  /** Share of the work done by the KKN students; the rest is the community. */
  kkn: number;
  name: Bi;
  line: Bi;
  /** The three rows of the roadmap table a reader actually needs. */
  student: Bi;
  community: Bi;
  fee: Bi;
  accent: Accent;
}

export const BLUEPRINT_PERIODS: Period[] = [
  {
    label: "Periode I",
    kkn: 80,
    name: { id: "Fondasi dan Inisiasi", jv: "Pondasi lan Wiwitan" },
    line: {
      id: "Mahasiswa memimpin. Kelas percontohan anak dan UMKM berjalan gratis, kader pertama direkrut.",
      jv: "Mahasiswa mimpin. Kelas percontohan bocah lan UMKM mlaku gratis, kader kapisan direkrut.",
    },
    student: { id: "Pelaksana utama", jv: "Pelaksana utama" },
    community: { id: "Mitra awal", jv: "Mitra wiwitan" },
    fee: { id: "Gratis", jv: "Gratis" },
    accent: "mint",
  },
  {
    label: "Periode II",
    kkn: 50,
    name: { id: "Pengembangan dan Alih Peran", jv: "Ngembangake lan Ngalih Peran" },
    line: {
      id: "Kader mulai mengajar dengan pengawasan, pengelola lokal dibentuk, iuran ringan diuji coba.",
      jv: "Kader wiwit mulang kanthi diawasi, pengelola lokal dibentuk, iuran entheng dijajal.",
    },
    student: { id: "Rekan pelaksana", jv: "Kanca pelaksana" },
    community: { id: "Pelaksana bersama", jv: "Pelaksana bebarengan" },
    fee: { id: "Iuran ringan", jv: "Iuran entheng" },
    accent: "teal",
  },
  {
    label: "Periode III",
    kkn: 20,
    name: { id: "Kemandirian", jv: "Mandiri" },
    line: {
      id: "Warga menjalankan sendiri. Mahasiswa hanya mendampingi dan mengevaluasi.",
      jv: "Warga nglakoni dhewe. Mahasiswa mung ngancani lan ngevaluasi.",
    },
    student: { id: "Pendamping dan evaluator", jv: "Pendamping lan evaluator" },
    community: { id: "Pelaksana utama", jv: "Pelaksana utama" },
    fee: { id: "Berbayar sesuai model bisnis", jv: "Mbayar manut model bisnis" },
    accent: "yellow",
  },
];

/* -------------------------------------------------------------------------
   Who actually runs it.

   The blueprint splits the cadre role in two, because expecting one resident
   to both run the books and teach English was the assumption most likely to
   break. The two tracks need not be walked by the same person.
   ------------------------------------------------------------------------- */

export interface Cadre {
  name: Bi;
  task: Bi;
  need: Bi;
  accent: Accent;
  picto: PictoName;
}

export const BLUEPRINT_CADRES: Cadre[] = [
  {
    name: { id: "Kader pengelola", jv: "Kader pengelola" },
    task: {
      id: "Jadwal, kehadiran peserta, promosi, keuangan, dan hubungan dengan mitra.",
      jv: "Jadwal, rawuhe peserta, promosi, dhuwit, lan sesambungan karo mitra.",
    },
    need: {
      id: "Tidak perlu bisa bahasa Inggris. Jalur ini yang wajib berhasil lebih dulu, karena menjadi dasar pengelola lokal ke depan.",
      jv: "Ora kudu bisa basa Inggris. Dalan iki sing kudu kasil dhisik, amarga dadi dhasare pengelola lokal mengko.",
    },
    accent: "mint",
    picto: "notebook",
  },
  {
    name: { id: "Kader tutor", jv: "Kader tutor" },
    task: {
      id: "Memimpin kelas atau sesi belajar di depan peserta.",
      jv: "Mimpin kelas utawa sesi sinau ing ngarepe peserta.",
    },
    need: {
      id: "Perlu kemampuan bahasa Inggris dan pelatihan dari mitra pengajar, jadi dibangun bertahap.",
      jv: "Butuh kabisan basa Inggris lan latihan saka mitra pengajar, mula dibangun mboko sethithik.",
    },
    accent: "yellow",
    picto: "hand",
  },
];

/* -------------------------------------------------------------------------
   How the thing runs, end to end
   ------------------------------------------------------------------------- */

export const BLUEPRINT_FLOW: Bi[] = [
  { id: "KKN menyusun kurikulum dan program", jv: "KKN nyusun kurikulum lan program" },
  { id: "PBI UII mendukung dengan pengajar", jv: "PBI UII nyengkuyung kanthi pengajar" },
  { id: "Mitra menyediakan tempat dan fasilitas", jv: "Mitra nyedhiyakake papan lan fasilitas" },
  { id: "Warga mengikuti program", jv: "Warga melu program" },
  { id: "Kampung Inggris berjalan", jv: "Kampung Inggris mlaku" },
  { id: "Manfaat kembali ke masyarakat", jv: "Paedahe bali menyang masyarakat" },
];

/* -------------------------------------------------------------------------
   Why there are partners at all, and the rules the partnership follows
   ------------------------------------------------------------------------- */

export const BLUEPRINT_WHY_PARTNER: Bi = {
  id: "Tim KKN tidak punya anggota dari Pendidikan Bahasa Inggris, dan belum ada pengajar bahasa Inggris di tingkat warga. Karena itu program butuh mitra yang menyediakan pengajar sekaligus menjaga kegiatan tetap jalan saat tidak ada mahasiswa di lokasi.",
  jv: "Tim KKN ora duwe anggota saka Pendidikan Basa Inggris, lan durung ana guru basa Inggris ing tataran warga. Mula program butuh mitra sing nyedhiyakake pengajar sekaligus njaga kegiyatan tetep mlaku nalika ora ana mahasiswa ing lokasi.",
};

export interface Principle {
  name: string;
  body: Bi;
}

export const BLUEPRINT_PRINCIPLES: Principle[] = [
  {
    name: "Win-win",
    body: {
      id: "Setiap pihak memperoleh manfaat dari kontribusinya.",
      jv: "Saben pihak oleh paedah saka sumbangsihe.",
    },
  },
  {
    name: "Sustainable",
    body: {
      id: "Tidak bergantung pada mahasiswa KKN setelah program selesai.",
      jv: "Ora gumantung marang mahasiswa KKN sawise program rampung.",
    },
  },
  {
    name: "Community-based",
    body: {
      id: "Masyarakat menjadi bagian aktif sekaligus penerima manfaat.",
      jv: "Masyarakat dadi perangan aktif sekaligus sing nampa paedah.",
    },
  },
  {
    name: "Flexible",
    body: {
      id: "Detail kerja sama disesuaikan dengan kapasitas masing-masing mitra.",
      jv: "Rinciane kerja sama disesuaikake karo kapasitase saben mitra.",
    },
  },
];

/* -------------------------------------------------------------------------
   Who makes it possible
   ------------------------------------------------------------------------- */

export interface Partner {
  name: string;
  role: Bi;
  gives: Bi;
}

export const BLUEPRINT_PARTNERS: Partner[] = [
  {
    name: "PBI UII",
    role: { id: "sumber pengajar", jv: "sumber guru" },
    gives: {
      id: "Menyediakan atau merekomendasikan pengajar, sekaligus mereview kurikulum.",
      jv: "Nyedhiyakake utawa ngrekomendasikake pengajar, sekaligus mriksa kurikulum.",
    },
  },
  {
    name: "English Cafe",
    role: { id: "tempat kegiatan", jv: "papan kegiyatan" },
    gives: {
      id: "Menyediakan tempat dan fasilitas kegiatan di Joglo Joeara.",
      jv: "Nyedhiyakake papan lan fasilitas kegiyatan ing Joglo Joeara.",
    },
  },
  {
    name: "Rumah Inggris",
    role: { id: "tempat kelas", jv: "papan kelas" },
    gives: {
      id: "Menyediakan tempat dan mendukung kelas, dengan pengalaman menjalankan les.",
      jv: "Nyedhiyakake papan lan nyengkuyung kelas, kanthi pengalaman njalanake les.",
    },
  },
  {
    name: "Kalurahan Sardonoharjo",
    role: { id: "naungan program", jv: "payung program" },
    gives: {
      id: "Menaungi program secara kelembagaan sampai pengelola lokal berdiri sendiri.",
      jv: "Dadi payung kelembagaan nganti pengelola lokal bisa ngadeg dhewe.",
    },
  },
];
