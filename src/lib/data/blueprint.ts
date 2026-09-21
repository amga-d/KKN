import type { Accent, Bi } from "@/lib/data/curriculum";
import type { PictoName } from "@/components/doodles/Pictogram";

/**
 * Blueprint Kampung Inggris Sardonoharjo — the public profile of the
 * programme, following the "Buku Panduan Blueprint Kampung Inggris
 * Sardonoharjo" (edisi pertama, Periode I · 2026). Kept as data so every
 * string exists in both interface languages and the page component stays pure
 * layout, the same way site.ts works.
 *
 * This is deliberately NOT the whole guide. The guide also carries the
 * placement advice for DPPM UII, the lessons from Periode I, the first-week
 * action list and the glossary; those are working notes for the next KKN unit
 * and live in the downloadable PDF (BLUEPRINT_GUIDE). What stays here: the
 * idea, the vision, the eight missions, what is taught to whom, the six unit
 * areas, who runs it, how it is handed over, and who it is built with.
 */

/* -------------------------------------------------------------------------
   The idea
   ------------------------------------------------------------------------- */

export const BLUEPRINT_VISION: Bi = {
  id: "Terwujudnya Sardonoharjo sebagai Kampung Inggris berbasis masyarakat yang mandiri, inklusif, dan berkelanjutan, di mana kemampuan berbahasa Inggris tumbuh menjadi keterampilan sosial dan bernilai ekonomi bagi warga lintas usia.",
  jv: "Kawujude Sardonoharjo dadi Kampung Inggris adhedhasar masyarakat sing mandiri, mbukak kanggo sapa wae, lan lestari, ing ngendi kabisan basa Inggris tuwuh dadi katrampilan sosial lan duwe aji ekonomi kanggo warga saka sakabehing umur.",
};

/** The guide's own plain reading of the vision. */
export const BLUEPRINT_CLAIM: Bi = {
  id: "Maksudnya: bahasa Inggris menjadi keterampilan yang dipakai sehari-hari dan bisa menambah penghasilan warga, dengan program yang dijalankan sendiri oleh masyarakat, terbuka untuk semua kalangan, dan tetap berjalan dalam jangka panjang.",
  jv: "Tegese: basa Inggris dadi katrampilan sing dienggo saben dina lan bisa nambahi pametune warga, kanthi program sing dilakoni dhewe dening masyarakat, mbukak kanggo sapa wae, lan tetep mlaku ing wektu sing suwe.",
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
      id: "Membangun fondasi Kampung Inggris lewat pemetaan potensi wilayah, penataan kelembagaan, dan penyiapan kader lokal.",
      jv: "Mbangun pondasi Kampung Inggris liwat mapping potensi wilayah, nata kelembagaan, lan nyiapake kader lokal.",
    },
    accent: "mint",
    picto: "field",
  },
  {
    title: { id: "Kemampuan lintas usia", jv: "Kabisan lintas umur" },
    body: {
      id: "Kemampuan dasar bahasa Inggris warga yang naik bertahap, dengan jalur khusus untuk anak, pelajar, warga dewasa, dan pelaku usaha.",
      jv: "Kabisan dhasar basa Inggris warga sing munggah mboko sethithik, kanthi dalan mligi kanggo bocah, pelajar, warga diwasa, lan pelaku usaha.",
    },
    accent: "teal",
    picto: "book",
  },
  {
    title: { id: "Lingkungan belajar", jv: "Lingkungan sinau" },
    body: {
      id: "Lingkungan belajar yang mudah dipraktikkan, menyenangkan, dan terbuka: zona berbahasa Inggris, praktik harian, dan ruang publik yang sudah ada.",
      jv: "Lingkungan sinau sing gampang dipraktikake, nyenengake, lan mbukak: zona basa Inggris, praktik saben dina, lan ruang umum sing wis ana.",
    },
    accent: "blush",
    picto: "bench",
  },
  {
    title: { id: "Kader penggerak", jv: "Kader panggerak" },
    body: {
      id: "Pengajar lokal, pemuda, dan relawan menjadi penggerak utama lewat pelatihan mengajar yang terstruktur.",
      jv: "Guru lokal, para nom-noman, lan relawan dadi panggerak utama liwat latihan mulang sing kasusun.",
    },
    accent: "yellow",
    picto: "hand",
  },
  {
    title: { id: "Kerja sama dan jejaring", jv: "Kerja sama lan jejaring" },
    body: {
      id: "Kerja sama dengan pihak luar untuk menambah kapasitas pengajaran dan menjaga program tetap berjalan.",
      jv: "Kerja sama karo pihak njaba kanggo nambahi kapasitas mulang lan njaga program tetep mlaku.",
    },
    accent: "mint",
    picto: "bridge",
  },
  {
    title: { id: "Nilai ekonomi", jv: "Aji ekonomi" },
    body: {
      id: "Bahasa Inggris dihubungkan dengan peluang ekonomi warga lewat pendampingan UMKM dan potensi wisata di sekitar wilayah.",
      jv: "Basa Inggris disambungake karo kalodhangan ekonomi warga liwat pendampingan UMKM lan potensi wisata ing sakiwa-tengene.",
    },
    accent: "yellow",
    picto: "stall",
  },
  {
    title: { id: "Dokumentasi digital", jv: "Dokumentasi digital" },
    body: {
      id: "Sistem informasi dan dokumentasi digital agar program dapat diteruskan lintas periode KKN.",
      jv: "Sistem informasi lan dokumentasi digital supaya program bisa diterusake ing saben periode KKN.",
    },
    accent: "teal",
    picto: "notebook",
  },
  {
    title: { id: "Peralihan mandiri", jv: "Pindhah dadi mandiri" },
    body: {
      id: "Menyiapkan pengelolaan mandiri oleh kelompok masyarakat atau lembaga desa, dengan nilai keislaman dan kearifan lokal.",
      jv: "Nyiapake pangolahan mandiri dening kelompok masyarakat utawa lembaga desa, kanthi nilai keislaman lan kawicaksanan lokal.",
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
  /** One of the two tracks Periode I starts with, or queued for later. */
  live: boolean;
  /** When the track starts, in the guide's words. */
  stage: Bi;
  /** The guide's example curriculum (not yet verified), for the first two tracks. */
  curriculum?: { core: string[]; method: Bi };
}

export const BLUEPRINT_SEGMENTS: Segment[] = [
  {
    program: "English for Kids",
    who: { id: "Anak TK sampai SD", jv: "Bocah TK nganti SD" },
    goal: {
      id: "Bahasa Inggris dasar yang menyenangkan, untuk membangun kebiasaan dan rasa percaya diri anak memakai bahasa Inggris sederhana, bukan menghafal tata bahasa.",
      jv: "Basa Inggris dhasar sing nyenengake, kanggo mbangun pakulinan lan rasa percaya dhiri bocah nganggo basa Inggris prasaja, dudu ngapalake tata basa.",
    },
    accent: "mint",
    picto: "kite",
    live: true,
    stage: { id: "Periode I", jv: "Periode I" },
    curriculum: {
      core: ["Greetings & introduction", "Numbers", "Colors", "Family", "Daily activities", "Simple questions"],
      method: {
        id: "Lagu, flashcard, games, storytelling, dan role play. Kesalahan dianggap wajar; yang dihargai usahanya.",
        jv: "Tembang, flashcard, games, storytelling, lan role play. Kaluputan dianggep lumrah; sing diajeni usahane.",
      },
    },
  },
  {
    program: "English for Business",
    who: { id: "Pelaku usaha UMKM", jv: "Pelaku usaha UMKM" },
    goal: {
      id: "Bahasa Inggris untuk usaha dan pelanggan: melayani dan bertransaksi dengan frasa yang langsung berguna, sesuai dagangan masing-masing.",
      jv: "Basa Inggris kanggo usaha lan pelanggan: ngladeni lan transaksi nganggo frasa sing langsung migunani, manut dagangane dhewe-dhewe.",
    },
    accent: "teal",
    picto: "stall",
    live: true,
    stage: { id: "Periode I", jv: "Periode I" },
    curriculum: {
      core: ["Menyapa pembeli", "Nama produk", "Harga & pembayaran", "Mencatat pesanan", "Mendeskripsikan produk", "Menangani masalah"],
      method: {
        id: "Seminggu sekali, 60 menit, pagi sebelum buka atau sore setelah jam sibuk. Role-play transaksi nyata, bukan ceramah.",
        jv: "Seminggu sepisan, 60 menit, esuk sadurunge buka utawa sore sawise jam rame. Role-play transaksi nyata, dudu ceramah.",
      },
    },
  },
  {
    program: "English for Students",
    who: { id: "Pelajar", jv: "Pelajar" },
    goal: {
      id: "Bahasa Inggris untuk keperluan akademis.",
      jv: "Basa Inggris kanggo kabutuhan sekolah.",
    },
    accent: "blush",
    picto: "backpack",
    live: false,
    stage: { id: "Menyusul", jv: "Nusul" },
  },
  {
    program: "English for Daily Life",
    who: { id: "Dewasa umum", jv: "Diwasa umum" },
    goal: {
      id: "Bahasa Inggris untuk percakapan sehari-hari.",
      jv: "Basa Inggris kanggo omong-omongan saben dina.",
    },
    accent: "yellow",
    picto: "smile",
    live: false,
    stage: { id: "Menyusul", jv: "Nusul" },
  },
  {
    program: "English of Official Business",
    who: { id: "Administrasi lokal", jv: "Administrasi lokal" },
    goal: {
      id: "Bahasa Inggris untuk keperluan resmi desa.",
      jv: "Basa Inggris kanggo kaperluan resmi desa.",
    },
    accent: "terracotta",
    picto: "envelope",
    live: false,
    stage: { id: "Paling akhir", jv: "Paling pungkasan" },
  },
];

/** The guide's warning over its example curricula. */
export const BLUEPRINT_CURRICULUM_NOTE: Bi = {
  id: "Kurikulum di atas masih contoh dan belum diverifikasi. Sumbernya direkomendasikan dari pihak profesional: mengadopsi kurikulum Rumah Inggris Jogja atau disusun bersama PBI UII.",
  jv: "Kurikulum ing ndhuwur isih conto lan durung diverifikasi. Sumbere disaranake saka pihak profesional: nganggo kurikulum Rumah Inggris Jogja utawa disusun bebarengan PBI UII.",
};

/* -------------------------------------------------------------------------
   Where it happens: the six unit areas.
   The map is drawn twice, because one drawing cannot serve both shapes: `pin`
   places the area on the wide landscape map (its own 900x560 space) and
   `pinSm` on the portrait map phones get (360x620), where there is room to
   write each name under its pin. Positions are schematic, not surveyed.
   ------------------------------------------------------------------------- */

export interface Region {
  unit: number;
  name: string;
  potential: Bi;
  problem: Bi;
  accent: Accent;
  pin: { x: number; y: number };
  pinSm: { x: number; y: number };
}

export const BLUEPRINT_REGIONS: Region[] = [
  {
    unit: 40,
    name: "Bonjotan",
    potential: {
      id: "Warga suportif; anak dan ibu-ibu antusias; ada mushola dan lapangan.",
      jv: "Warga nyengkuyung; bocah lan ibu-ibu semangat; ana mushola lan lapangan.",
    },
    problem: { id: "Bahasa Inggris masih lemah; warga sedikit.", jv: "Basa Inggris isih ringkih; wargane sithik." },
    accent: "mint",
    pin: { x: 160, y: 205 },
    pinSm: { x: 85, y: 112 },
  },
  {
    unit: 41,
    name: "Candirejo",
    potential: {
      id: "Anak dan remaja merespons baik; dekat kawasan pendidikan; ada pendatang.",
      jv: "Bocah lan remaja nanggepi apik; cedhak kawasan pendhidhikan; ana pendhatang.",
    },
    problem: {
      id: "Kemampuan beragam; motivasi turun bila terlalu formal.",
      jv: "Kabisane warna-warna; semangate mudhun yen kakehan formal.",
    },
    accent: "teal",
    pin: { x: 505, y: 185 },
    pinSm: { x: 272, y: 180 },
  },
  {
    unit: 42,
    name: "Candisari",
    potential: { id: "Dekat kampus; banyak warga usia produktif.", jv: "Cedhak kampus; akeh warga umur produktif." },
    problem: { id: "Sulit menggaet orang tua; promosi tidak mudah.", jv: "Angel narik wong tuwa; promosi ora gampang." },
    accent: "yellow",
    pin: { x: 700, y: 160 },
    pinSm: { x: 88, y: 262 },
  },
  {
    unit: 43,
    name: "Candi Karang",
    potential: {
      id: "Fasum bisa jadi perpustakaan; Karang Taruna aktif; minat baca tinggi.",
      jv: "Fasum bisa dadi perpustakaan; Karang Taruna aktif; seneng maca.",
    },
    problem: {
      id: "Pemuda belum siap mengajar; keberlanjutan program.",
      jv: "Para nom-noman durung siap mulang; kelestarian program.",
    },
    accent: "blush",
    pin: { x: 330, y: 300 },
    pinSm: { x: 270, y: 338 },
  },
  {
    unit: 44,
    name: "Candimendiro",
    potential: {
      id: "Lalu lintas warga tinggi; banyak anak; UMKM berkembang.",
      jv: "Lalu lintas warga rame; akeh bocah; UMKM ngrembaka.",
    },
    problem: { id: "Belum ada pusat kegiatan.", jv: "Durung ana pusat kegiyatan." },
    accent: "terracotta",
    pin: { x: 520, y: 330 },
    pinSm: { x: 92, y: 420 },
  },
  {
    unit: 45,
    name: "Nglanjaran",
    potential: {
      id: "Kemitraan dengan Rumah Inggris Jogja; masjid dan TPA/TK aktif; banyak UMKM.",
      jv: "Kemitraan karo Rumah Inggris Jogja; masjid lan TPA/TK aktif; akeh UMKM.",
    },
    problem: {
      id: "Warga belum merasa butuh; belum ada pemilik program.",
      jv: "Warga durung rumangsa butuh; durung ana sing ndarbeni program.",
    },
    accent: "mint",
    pin: { x: 725, y: 400 },
    pinSm: { x: 268, y: 500 },
  },
];

/** What the six unit reports found again and again. */
export const BLUEPRINT_PATTERNS: { strengths: Bi[]; problems: Bi[] } = {
  strengths: [
    { id: "Anak-anak antusias, di hampir semua unit.", jv: "Bocah-bocah semangat, meh ing kabeh unit." },
    {
      id: "Pemuda dan Karang Taruna bisa menjadi pengajar sebaya.",
      jv: "Para nom-noman lan Karang Taruna bisa dadi guru sebaya.",
    },
    { id: "Kafe dan UMKM bisa menjadi mitra dan tempat praktik.", jv: "Kafe lan UMKM bisa dadi mitra lan papan praktik." },
    {
      id: "Fasilitas yang bisa dipakai: mushola, masjid, lapangan, fasum RT, TPA/TK.",
      jv: "Fasilitas sing bisa dienggo: mushola, masjid, lapangan, fasum RT, TPA/TK.",
    },
    { id: "Dekat kampus dan kawasan pendidikan di Sleman.", jv: "Cedhak kampus lan kawasan pendhidhikan ing Sleman." },
  ],
  problems: [
    { id: "Belum ada pengajar bahasa Inggris di tingkat warga.", jv: "Durung ana guru basa Inggris ing tataran warga." },
    {
      id: "Sebagian warga belum merasa butuh, sehingga motivasi rendah.",
      jv: "Sawetara warga durung rumangsa butuh, mula semangate cendhek.",
    },
    { id: "Promosi tidak mudah; sebagian warga masih konservatif.", jv: "Promosi ora gampang; sawetara warga isih konservatif." },
    { id: "Risiko program berhenti setelah masa KKN.", jv: "Resiko program mandheg sawise KKN rampung." },
  ],
};

/** The two unit ideas the guide recommends for the whole village. */
export const BLUEPRINT_MODELS: { name: Bi; place: string; body: Bi; picto: PictoName; accent: Accent }[] = [
  {
    name: { id: "English Book Club & perpustakaan komunitas", jv: "English Book Club & perpustakaan komunitas" },
    place: "Candi Karang",
    body: {
      id: "Model keberlanjutan paling matang: keanggotaan iuran ringan, pelatihan pengajar untuk Karang Taruna, dan pendampingan bertahap.",
      jv: "Model kelestarian sing paling mateng: anggota kanthi iuran entheng, latihan mulang kanggo Karang Taruna, lan pendampingan mboko sethithik.",
    },
    picto: "book",
    accent: "yellow",
  },
  {
    name: { id: "Buku aktivitas bahasa Inggris anak", jv: "Buku aktivitas basa Inggris bocah" },
    place: "Bonjotan",
    body: {
      id: "Produk fisik yang bisa dijual dan dibuat berseri: sumber pendapatan mandiri yang tetap terpakai setelah KKN.",
      jv: "Produk fisik sing bisa didol lan digawe seri: sumber pametu mandiri sing tetep kanggo sawise KKN.",
    },
    picto: "notebook",
    accent: "mint",
  },
];

/* -------------------------------------------------------------------------
   How the programme is handed over, period by period
   ------------------------------------------------------------------------- */

export interface Period {
  label: string;
  /** Share of the work done by the KKN students; the rest is the community. */
  kkn: number;
  name: Bi;
  /** What the period sets out to reach. */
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
    name: { id: "Fondasi & Inisiasi", jv: "Pondasi & Wiwitan" },
    line: {
      id: "Blueprint selesai, penjajakan mitra berjalan, kurikulum contoh tersedia, dan tiap unit menjalankan inisiasi. Calon kader dan lokasi teridentifikasi.",
      jv: "Blueprint rampung, penjajakan mitra mlaku, conto kurikulum wis ana, lan saben unit nglakoni inisiasi. Calon kader lan lokasi wis ketemu.",
    },
    student: { id: "Perancang & pelaksana inisiasi", jv: "Perancang & pelaksana inisiasi" },
    community: { id: "Mitra awal & peserta", jv: "Mitra wiwitan & peserta" },
    fee: { id: "Gratis", jv: "Gratis" },
    accent: "mint",
  },
  {
    label: "Periode II",
    kkn: 50,
    name: { id: "Pengembangan & Alih Peran", jv: "Ngembangake & Ngalih Peran" },
    line: {
      id: "Pilot skala desa berjalan, kader direkrut dan dilatih, pengelola lokal mulai terbentuk, dan iuran ringan diterapkan.",
      jv: "Pilot skala desa mlaku, kader direkrut lan dilatih, pengelola lokal wiwit kawangun, lan iuran entheng ditrapake.",
    },
    student: { id: "Pelaksana bersama & pelatih kader", jv: "Pelaksana bebarengan & pelatih kader" },
    community: { id: "Pelaksana bersama, kader terbentuk", jv: "Pelaksana bebarengan, kader kawangun" },
    fee: { id: "Iuran ringan", jv: "Iuran entheng" },
    accent: "teal",
  },
  {
    label: "Periode III",
    kkn: 20,
    name: { id: "Kemandirian", jv: "Mandiri" },
    line: {
      id: "Program berjalan tanpa mahasiswa sebagai pelaksana; pengelola punya dasar kelembagaan dan dana sendiri.",
      jv: "Program mlaku tanpa mahasiswa minangka pelaksana; pengelola duwe dhasar kelembagaan lan dana dhewe.",
    },
    student: { id: "Pendamping & evaluator", jv: "Pendamping & evaluator" },
    community: { id: "Pelaksana utama", jv: "Pelaksana utama" },
    fee: { id: "Berbayar sesuai model bisnis", jv: "Mbayar manut model bisnis" },
    accent: "yellow",
  },
];

/** Where the three periods are meant to end up. */
export const BLUEPRINT_TARGET: Bi = {
  id: "Target akhir: kemandirian penuh. Pengajaran dipegang kader tutor lokal, pengelolaan oleh pengelola lokal. Selama pelatihan kader belum cukup, pengajaran bisa dibantu mitra tetapi dibiayai pengelola lokal.",
  jv: "Target pungkasan: mandiri kebak. Mulang dicekel kader tutor lokal, pangolahan dening pengelola lokal. Sajrone latihan kader durung cukup, mulang bisa dibantu mitra nanging dibiayai pengelola lokal.",
};

/** The guide's warning about the time between periods. */
export const BLUEPRINT_GAP: Bi = {
  id: "Masa jeda antar periode adalah masa paling rawan. Sampai ada pengelola lokal, program berhenti saat tidak ada mahasiswa di lokasi, jadi mitra perlu bersedia menjaga kegiatan tetap berjalan.",
  jv: "Wektu jeda antar periode yaiku wektu sing paling rawan. Nganti ana pengelola lokal, program mandheg nalika ora ana mahasiswa ing lokasi, mula mitra perlu gelem njaga kegiyatan tetep mlaku.",
};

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
      id: "Jadwal, kehadiran, promosi, keuangan, dan hubungan dengan mitra.",
      jv: "Jadwal, rawuhe peserta, promosi, dhuwit, lan sesambungan karo mitra.",
    },
    need: {
      id: "Tidak perlu bisa bahasa Inggris. Tingkat kesulitannya rendah dan realistis dicapai.",
      jv: "Ora kudu bisa basa Inggris. Angel-gampange cendhek lan realistis digayuh.",
    },
    accent: "mint",
    picto: "notebook",
  },
  {
    name: { id: "Kader tutor", jv: "Kader tutor" },
    task: {
      id: "Memimpin kelas atau sesi belajar.",
      jv: "Mimpin kelas utawa sesi sinau.",
    },
    need: {
      id: "Perlu kemampuan bahasa Inggris dan pelatihan mitra. Rumah Inggris Jogja sudah bersedia membantu melatih pengajar.",
      jv: "Butuh kabisan basa Inggris lan latihan saka mitra. Rumah Inggris Jogja wis gelem mbantu nglatih pengajar.",
    },
    accent: "yellow",
    picto: "hand",
  },
];

/* -------------------------------------------------------------------------
   How the thing pays for itself, end to end
   ------------------------------------------------------------------------- */

export const BLUEPRINT_FLOW: Bi[] = [
  { id: "Tim menyiapkan program", jv: "Tim nyiapake program" },
  { id: "Mitra menyediakan pengajar dan tempat", jv: "Mitra nyedhiyakake pengajar lan papan" },
  { id: "Warga mengikuti", jv: "Warga melu" },
  { id: "Minat divalidasi", jv: "Minat divalidasi" },
  { id: "Program berbayar dikembangkan", jv: "Program mbayar dikembangake" },
  { id: "Pendapatan menutup biaya operasional", jv: "Pametu nutup ragad operasional" },
  { id: "Sisanya dibagi sesuai kontribusi", jv: "Turahane dibagi manut sumbangsih" },
  { id: "Manfaat kembali ke masyarakat", jv: "Paedahe bali menyang masyarakat" },
];

/* -------------------------------------------------------------------------
   Why there are partners, and who they are
   ------------------------------------------------------------------------- */

export const BLUEPRINT_WHY_PARTNER: Bi = {
  id: "Belum ada pengajar bahasa Inggris di tingkat warga, jadi program butuh mitra. Semua kerja sama masih penjajakan. Mitra adalah lembaga yang butuh keuntungan, sehingga skema tempat saja kurang realistis: peran mereka biasanya sepaket antara tempat dan pengajar.",
  jv: "Durung ana guru basa Inggris ing tataran warga, mula program butuh mitra. Kabeh kerja sama isih penjajakan. Mitra iku lembaga sing butuh bathi, mula skema papan thok kurang realistis: perane biasane sepaket antarane papan lan pengajar.",
};

export interface Partner {
  name: string;
  role: Bi;
  gives: Bi;
}

export const BLUEPRINT_PARTNERS: Partner[] = [
  {
    name: "PBI UII",
    role: { id: "pengajar & kurikulum", jv: "pengajar & kurikulum" },
    gives: {
      id: "Menyediakan atau merekomendasikan tenaga pengajar, serta membimbing dan mereview kurikulum yang disusun tim.",
      jv: "Nyedhiyakake utawa ngrekomendasikake pengajar, sarta nuntun lan mriksa kurikulum sing disusun tim.",
    },
  },
  {
    name: "Joglo Joeara",
    role: { id: "english cafe · tempat & pengajar", jv: "english cafe · papan & pengajar" },
    gives: {
      id: "Menyediakan tempat sekaligus pengajar; kurikulum bisa milik tim atau milik mereka. Kafe mendapat pengunjung dan dikenal sebagai mitra program desa.",
      jv: "Nyedhiyakake papan sekaligus pengajar; kurikulum bisa duweke tim utawa duweke dheweke. Kafe oleh pengunjung lan dikenal minangka mitra program desa.",
    },
  },
  {
    name: "Rumah Inggris Jogja",
    role: { id: "lembaga les · rij", jv: "lembaga les · rij" },
    gives: {
      id: "Punya kelas English for Kids tiga tingkat. Anak peserta KKN bisa bergabung, pengajarnya bisa membantu di lokasi, dan RIJ bisa melatih pengajar lokal.",
      jv: "Duwe kelas English for Kids telung tingkat. Bocah peserta KKN bisa melu, pengajare bisa mbantu ing lokasi, lan RIJ bisa nglatih pengajar lokal.",
    },
  },
];

/* -------------------------------------------------------------------------
   The guide itself, offered as a download
   ------------------------------------------------------------------------- */

export const BLUEPRINT_GUIDE = {
  href: "/downloads/buku-panduan-blueprint-kampung-inggris-sardonoharjo.pdf",
  fileName: "Buku-Panduan-Blueprint-Kampung-Inggris-Sardonoharjo.pdf",
  cover: "/downloads/buku-panduan-blueprint-cover.webp",
  pages: 22,
  size: "517 KB",
  edition: { id: "Edisi pertama · Periode I · 2026", jv: "Edisi kapisan · Periode I · 2026" } as Bi,
  /** The guide's nine chapters, as titled in the book (which is written in Indonesian). */
  chapters: [
    "Cara Memakai dan Memperbarui Buku Ini",
    "Visi dan Misi",
    "Peta Wilayah dan Potensi",
    "Roadmap Program",
    "Model Bisnis dan Kemitraan",
    "Kurikulum (Contoh dan Acuan)",
    "Rekomendasi untuk DPPM UII",
    "Pembelajaran dari Periode I",
    "Tindakan Paling Awal dan Agenda",
  ],
};
