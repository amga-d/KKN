import type { Bi } from "@/lib/data/curriculum";
import type { PictoName } from "@/components/doodles/Pictogram";

/**
 * Editorial content for the public pages: about, guides, contact, help and
 * the legal texts. Kept as data so every string exists in both languages and
 * the page components stay pure layout.
 */

/* -------------------------------------------------------------------------
   About — the KKN programme behind the platform
   ------------------------------------------------------------------------- */

export interface TimelineEntry {
  period: Bi;
  title: Bi;
  body: Bi;
  done: boolean;
}

export const PROGRAM_TIMELINE: TimelineEntry[] = [
  {
    period: { id: "Minggu 1", jv: "Minggu 1" },
    title: { id: "Pemetaan kebutuhan", jv: "Mapping kabutuhan" },
    body: {
      id: "Wawancara dengan perangkat kalurahan, guru SD, dan 24 pelaku UMKM untuk tahu kebutuhan bahasa Inggris yang paling mendesak.",
      jv: "Wawancara karo perangkat kalurahan, guru SD, lan 24 pelaku UMKM kanggo ngerti kabutuhan basa Inggris sing paling penting.",
    },
    done: true,
  },
  {
    period: { id: "Minggu 2-3", jv: "Minggu 2-3" },
    title: { id: "Penyusunan materi", jv: "Nyusun materi" },
    body: {
      id: "Menulis 46 tahap pembelajaran untuk dua jalur, lengkap dengan contoh kalimat berbahasa Indonesia dan Jawa.",
      jv: "Nulis 46 tahapan sinau kanggo rong dalan, jangkep karo conto ukara basa Indonesia lan Jawa.",
    },
    done: true,
  },
  {
    period: { id: "Minggu 4-5", jv: "Minggu 4-5" },
    title: { id: "Pembuatan platform", jv: "Nggawe platform" },
    body: {
      id: "Membangun aplikasi web yang ringan dan mengutamakan tampilan HP, karena hampir semua warga mengakses lewat ponsel.",
      jv: "Mbangun aplikasi web sing entheng lan ngutamakake tampilan HP, amarga meh kabeh warga mbukak liwat ponsel.",
    },
    done: true,
  },
  {
    period: { id: "Minggu 6", jv: "Minggu 6" },
    title: { id: "Uji coba bersama warga", jv: "Njajal bareng warga" },
    body: {
      id: "Sesi pendampingan di balai dusun: anak-anak mencoba mini game, pelaku UMKM melatih percakapan menyambut tamu.",
      jv: "Sesi pendampingan ing balai dusun: bocah-bocah njajal dolanan, pelaku UMKM gladhen omongan nampa tamu.",
    },
    done: false,
  },
  {
    period: { id: "Setelah KKN", jv: "Sawise KKN" },
    title: { id: "Diserahkan ke kalurahan", jv: "Dipasrahake kalurahan" },
    body: {
      id: "Platform dan panduan pengelolaan diserahkan agar bisa diteruskan oleh karang taruna dan perangkat kalurahan.",
      jv: "Platform lan panduan pangurusan dipasrahake supaya bisa diterusake karang taruna lan perangkat kalurahan.",
    },
    done: false,
  },
];

export interface ValueCard {
  title: Bi;
  body: Bi;
  picto: PictoName;
  accent: "yellow" | "mint" | "teal" | "blush" | "terracotta";
}

export const PROGRAM_VALUES: ValueCard[] = [
  {
    title: { id: "Sederhana dulu", jv: "Prasaja dhisik" },
    body: {
      id: "Tidak ada menu bertingkat, tidak ada istilah asing. Kalau nenek berumur 60 tahun bisa memakainya, berarti sudah benar.",
      jv: "Ora ana menu susun-susun, ora ana tembung manca. Yen mbah umur 60 taun bisa nganggo, tegese wis bener.",
    },
    picto: "leaf",
    accent: "mint",
  },
  {
    title: { id: "Lima menit sehari", jv: "Limang menit sedina" },
    body: {
      id: "Materi sengaja dipotong pendek. Lebih baik lima menit setiap hari daripada dua jam sekali sebulan.",
      jv: "Materine sengaja dicendhakake. Luwih becik limang menit saben dina tinimbang rong jam sepisan sesasi.",
    },
    picto: "clock",
    accent: "yellow",
  },
  {
    title: { id: "Bahasa sendiri dulu", jv: "Basane dhewe dhisik" },
    body: {
      id: "Penjelasan selalu dalam bahasa Indonesia atau Jawa. Bahasa Inggris adalah yang dipelajari, bukan yang menghalangi.",
      jv: "Katrangane tansah nganggo basa Indonesia utawa Jawa. Basa Inggris kuwi sing disinau, dudu sing ngalangi.",
    },
    picto: "book",
    accent: "teal",
  },
  {
    title: { id: "Langsung dipakai", jv: "Langsung dienggo" },
    body: {
      id: "Setiap kalimat dipilih karena benar-benar dipakai: menyambut tamu, menyebut harga, bercerita soal kampung.",
      jv: "Saben ukara dipilih amarga tenanan dienggo: nampa tamu, nyebut rega, crita bab kampung.",
    },
    picto: "money",
    accent: "blush",
  },
];

export interface TeamRole {
  role: Bi;
  name: string;
  detail: Bi;
}

export const PROGRAM_TEAM: TeamRole[] = [
  {
    role: { id: "Penanggung jawab program", jv: "Sing tanggung jawab program" },
    name: "Tim KKN UII Angkatan 73",
    detail: {
      id: "Kelompok KKN Universitas Islam Indonesia yang bertugas di Kalurahan Sardonoharjo.",
      jv: "Klompok KKN Universitas Islam Indonesia sing tugas ing Kalurahan Sardonoharjo.",
    },
  },
  {
    role: { id: "Mitra kalurahan", jv: "Mitra kalurahan" },
    name: "Pemerintah Kalurahan Sardonoharjo",
    detail: {
      id: "Menyediakan data warga, tempat pelatihan, dan jalur koordinasi dengan tiap dusun.",
      jv: "Nyediakake data warga, panggonan latihan, lan dalan koordinasi karo saben dusun.",
    },
  },
  {
    role: { id: "Pendamping belajar", jv: "Pendamping sinau" },
    name: "Karang Taruna & Guru SD",
    detail: {
      id: "Mendampingi anak-anak di rumah belajar dan membantu pelaku UMKM saat sesi latihan.",
      jv: "Ngancani bocah-bocah ing omah sinau lan mbantu pelaku UMKM nalika sesi latihan.",
    },
  },
];

export const PROGRAM_FACTS: { label: Bi; value: string }[] = [
  { label: { id: "Dusun terjangkau", jv: "Dusun sing kegayuh" }, value: "8" },
  { label: { id: "Pelaku UMKM terdata", jv: "Pelaku UMKM kedata" }, value: "24" },
  { label: { id: "Anak peserta", jv: "Bocah sing melu" }, value: "60+" },
  { label: { id: "Biaya untuk warga", jv: "Ragad kanggo warga" }, value: "Rp0" },
];

/* -------------------------------------------------------------------------
   Guides — how to actually use the thing
   ------------------------------------------------------------------------- */

export interface GuideStep {
  title: Bi;
  body: Bi;
}

export interface GuideSection {
  id: string;
  audience: "kids" | "umkm" | "all";
  title: Bi;
  intro: Bi;
  picto: PictoName;
  accent: "yellow" | "mint" | "teal" | "blush" | "terracotta";
  steps: GuideStep[];
}

export const GUIDES: GuideSection[] = [
  {
    id: "orangtua",
    audience: "kids",
    title: { id: "Panduan untuk orang tua", jv: "Panduan kanggo wong tuwa" },
    intro: {
      id: "Anak usia 6-8 tahun sebaiknya ditemani sepuluh menit pertama. Setelah itu biasanya sudah bisa jalan sendiri.",
      jv: "Bocah umur 6-8 taun becike ditemoni sepuluh menit kapisan. Sawise kuwi biasane wis bisa mlaku dhewe.",
    },
    picto: "rabbit",
    accent: "mint",
    steps: [
      {
        title: { id: "Pilih jalur Anak saat mendaftar", jv: "Pilih dalan Bocah nalika ndaftar" },
        body: {
          id: "Jalur Anak memberi materi bergambar dengan kalimat pendek. Jalur bisa diganti kapan saja dari halaman Profil.",
          jv: "Dalan Bocah menehi materi nganggo gambar lan ukara cendhak. Dalane bisa diganti kapan wae saka kaca Profil.",
        },
      },
      {
        title: { id: "Nyalakan suara", jv: "Uripake swara" },
        body: {
          id: "Tiap kata punya tombol Dengarkan. Minta anak menirukan dulu sebelum menjawab kuis.",
          jv: "Saben tembung ana tombol Rungokna. Jaluken bocah nirokake dhisik sadurunge mangsuli kuis.",
        },
      },
      {
        title: { id: "Berhenti sebelum bosan", jv: "Mandheg sadurunge bosen" },
        body: {
          id: "Satu tahap cukup untuk satu hari. Target harian bisa diatur 5 menit di halaman Profil.",
          jv: "Siji tahapan wis cukup kanggo sedina. Target saben dina bisa disetel 5 menit ing kaca Profil.",
        },
      },
      {
        title: { id: "Rayakan lencananya", jv: "Rayakna lencanane" },
        body: {
          id: "Lencana adalah alasan anak kembali besok. Lihat bersama di halaman Lencana setelah selesai belajar.",
          jv: "Lencana kuwi alesane bocah bali sesuk. Deleng bareng ing kaca Lencana sawise rampung sinau.",
        },
      },
    ],
  },
  {
    id: "umkm",
    audience: "umkm",
    title: { id: "Panduan untuk pelaku UMKM", jv: "Panduan kanggo pelaku UMKM" },
    intro: {
      id: "Materi disusun mengikuti urutan kejadian nyata di warung: menyambut, menawarkan, menyebut harga, menutup transaksi.",
      jv: "Materine disusun manut urutan kedadeyan nyata ing warung: nampa, nawakake, nyebut rega, nutup transaksi.",
    },
    picto: "cup",
    accent: "yellow",
    steps: [
      {
        title: { id: "Mulai dari Menyambut Tamu", jv: "Wiwit saka Nampa Tamu" },
        body: {
          id: "Lima kalimat di tahap pertama sudah cukup untuk melayani 80% pembeli asing yang mampir.",
          jv: "Limang ukara ing tahapan kapisan wis cukup kanggo nglayani 80% pembeli manca sing mampir.",
        },
      },
      {
        title: { id: "Latih menyebut angka", jv: "Gladhen nyebut angka" },
        body: {
          id: "Angka adalah bagian yang paling sering salah. Ulangi tahap Menyebut Harga sampai terasa otomatis.",
          jv: "Angka kuwi bagean sing paling kerep luput. Baleni tahapan Nyebut Rega nganti krasa otomatis.",
        },
      },
      {
        title: { id: "Simpan kalimat favorit", jv: "Simpen ukara favorit" },
        body: {
          id: "Buka halaman Kamus dan cari kalimat yang sering dipakai. Bisa dicatat di kertas dan ditempel di kasir.",
          jv: "Bukak kaca Kamus lan golek ukara sing kerep dienggo. Bisa dicathet ing kertas lan ditempel ing kasir.",
        },
      },
      {
        title: { id: "Latihan sebelum ramai", jv: "Gladhen sadurunge rame" },
        body: {
          id: "Sepuluh menit sebelum buka adalah waktu terbaik. Materi ringan dan tidak memakan kuota besar.",
          jv: "Sepuluh menit sadurunge bukak kuwi wektu paling apik. Materine entheng lan ora entek kuota akeh.",
        },
      },
    ],
  },
  {
    id: "pendamping",
    audience: "all",
    title: { id: "Panduan untuk pendamping", jv: "Panduan kanggo pendamping" },
    intro: {
      id: "Karang taruna dan guru yang mendampingi sesi belajar di balai dusun bisa mengikuti alur ini.",
      jv: "Karang taruna lan guru sing ngancani sesi sinau ing balai dusun bisa manut alur iki.",
    },
    picto: "backpack",
    accent: "teal",
    steps: [
      {
        title: { id: "Siapkan satu HP untuk dua anak", jv: "Cepakna siji HP kanggo bocah loro" },
        body: {
          id: "Belajar berpasangan membuat anak saling mengoreksi pengucapan dan tidak cepat bosan.",
          jv: "Sinau sakloron ndadekake bocah padha mbenerake pangucapan lan ora gampang bosen.",
        },
      },
      {
        title: { id: "Mulai dengan mini game", jv: "Wiwit nganggo dolanan cilik" },
        body: {
          id: "Buka halaman Permainan lebih dulu untuk mencairkan suasana, baru masuk ke jalur belajar.",
          jv: "Bukak kaca Dolanan dhisik kanggo nglenturake swasana, banjur mlebu dalan sinau.",
        },
      },
      {
        title: { id: "Pantau dari halaman Pengelola", jv: "Pantau saka kaca Pangurus" },
        body: {
          id: "Halaman Pengelola menampilkan tahap mana yang paling sering diulang, sehingga bisa dibahas ulang bersama.",
          jv: "Kaca Pangurus nuduhake tahapan endi sing paling kerep dibaleni, dadi bisa dirembug maneh bareng.",
        },
      },
    ],
  },
];

/* -------------------------------------------------------------------------
   Help centre
   ------------------------------------------------------------------------- */

export interface HelpTopic {
  id: string;
  question: Bi;
  answer: Bi;
  category: "akun" | "belajar" | "teknis";
}

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "h1",
    category: "akun",
    question: { id: "Bagaimana cara mengganti jalur belajar?", jv: "Kepriye carane ngganti dalan sinau?" },
    answer: {
      id: "Buka halaman Profil, lalu pada baris Jalur belajar ketuk nama jalur yang sedang aktif. Jalur akan berganti dan kemajuan tingkat dimulai ulang dari tingkat pertama jalur baru.",
      jv: "Bukak kaca Profil, banjur ing baris Dalan sinau kethok jeneng dalan sing lagi aktif. Dalane bakal ganti lan kemajuan tingkat diwiwiti maneh saka tingkat kapisan dalan anyar.",
    },
  },
  {
    id: "h2",
    category: "akun",
    question: { id: "Apakah saya perlu email untuk mendaftar?", jv: "Apa aku butuh email kanggo ndaftar?" },
    answer: {
      id: "Tidak wajib. Anda bisa memakai akun Google, atau mengisi nama panggilan dan email seadanya. Pada versi tampilan ini belum ada verifikasi apa pun.",
      jv: "Ora wajib. Sampeyan bisa nganggo akun Google, utawa ngisi jeneng timbalan lan email sakanane. Ing versi tampilan iki durung ana verifikasi apa-apa.",
    },
  },
  {
    id: "h3",
    category: "belajar",
    question: { id: "Kenapa tahap berikutnya masih terkunci?", jv: "Kena apa tahapan sabanjure isih kekunci?" },
    answer: {
      id: "Satu tahap terbuka setelah semua bagian di tahap sebelumnya selesai — pelajaran, kuis, dan mini game. Cek lingkaran mana yang masih bergaris putus-putus pada jalur belajar.",
      jv: "Siji tahapan mbukak sawise kabeh bagean ing tahapan sadurunge rampung — piwulang, kuis, lan dolanan cilik. Priksanen bunderan endi sing isih garise pedhot-pedhot ing dalan sinau.",
    },
  },
  {
    id: "h4",
    category: "belajar",
    question: { id: "Nyawa saya habis di tengah kuis, apa yang terjadi?", jv: "Nyawaku entek ing tengah kuis, kepriye?" },
    answer: {
      id: "Kuis berhenti dan tidak ada XP yang diberikan, tetapi tidak ada hukuman lain. Ketuk Ulangi tahap dan kerjakan lagi pelan-pelan; jawaban yang benar akan diingat.",
      jv: "Kuise mandheg lan ora ana XP sing diwenehake, nanging ora ana ukuman liya. Kethok Baleni tahapan lan garap maneh alon-alon; wangsulan sing bener bakal kelingan.",
    },
  },
  {
    id: "h5",
    category: "belajar",
    question: { id: "Bisakah saya mengulang tahap yang sudah selesai?", jv: "Apa aku bisa mbaleni tahapan sing wis rampung?" },
    answer: {
      id: "Bisa. Ketuk lingkaran bercentang pada jalur belajar untuk mengulang kapan saja. XP tetap bertambah, jadi mengulang adalah cara aman menaikkan peringkat mingguan.",
      jv: "Bisa. Kethok bunderan sing ana centange ing dalan sinau kanggo mbaleni kapan wae. XP tetep tambah, dadi mbaleni kuwi cara aman munggahake peringkat mingguan.",
    },
  },
  {
    id: "h6",
    category: "teknis",
    question: { id: "Tombol Dengarkan tidak berbunyi.", jv: "Tombol Rungokna ora muni." },
    answer: {
      id: "Suara memakai pembaca teks bawaan peramban. Pastikan HP tidak dalam mode senyap, dan coba peramban Chrome versi terbaru. Kalau tetap diam, materi tetap bisa dikerjakan tanpa suara.",
      jv: "Swarane nganggo pamaca teks gawan peramban. Pastikake HP ora ing mode meneng, lan coba peramban Chrome versi paling anyar. Yen tetep meneng, materine tetep bisa digarap tanpa swara.",
    },
  },
  {
    id: "h7",
    category: "teknis",
    question: { id: "Kemajuan saya hilang setelah menghapus riwayat.", jv: "Kemajuanku ilang sawise mbusak riwayat." },
    answer: {
      id: "Pada versi tampilan ini seluruh kemajuan disimpan di peramban HP Anda, bukan di server. Menghapus data situs akan mengosongkannya. Versi dengan akun sungguhan sedang disiapkan.",
      jv: "Ing versi tampilan iki kabeh kemajuan disimpen ing peramban HP sampeyan, dudu ing server. Mbusak data situs bakal ngosongake. Versi nganggo akun tenanan lagi disiapake.",
    },
  },
  {
    id: "h8",
    category: "teknis",
    question: { id: "Apakah bisa dipakai tanpa internet?", jv: "Apa bisa dienggo tanpa internet?" },
    answer: {
      id: "Halaman perlu internet saat pertama dibuka. Setelah terbuka, satu sesi belajar berjalan ringan dan tidak mengunduh gambar besar karena semua ilustrasi digambar langsung oleh peramban.",
      jv: "Kacane butuh internet nalika sepisanan dibukak. Sawise mbukak, siji sesi sinau mlaku entheng lan ora ngundhuh gambar gedhe amarga kabeh ilustrasine digambar langsung dening peramban.",
    },
  },
];

/* -------------------------------------------------------------------------
   Contact
   ------------------------------------------------------------------------- */

export const CONTACT_CHANNELS: {
  label: Bi;
  value: string;
  note: Bi;
  kind: "address" | "email" | "phone" | "hours";
}[] = [
  {
    kind: "address",
    label: { id: "Kantor Kalurahan", jv: "Kantor Kalurahan" },
    value: "Jl. Bonjotan, RT.3/RW.14, Candi Winangun, Sardonoharjo, Kec. Ngaglik, Kab. Sleman, D.I. Yogyakarta 55581",
    note: {
      id: "Sesi pendampingan tatap muka diadakan di balai dusun bergantian.",
      jv: "Sesi pendampingan tatap muka dianakake ing balai dusun gantian.",
    },
  },
  {
    kind: "email",
    label: { id: "Surel program", jv: "Surel program" },
    value: "kkn73@sardonoharjo.id",
    note: {
      id: "Untuk pertanyaan materi, kerja sama, atau laporan kendala teknis.",
      jv: "Kanggo pitakon materi, kerja sama, utawa laporan alangan teknis.",
    },
  },
  {
    kind: "phone",
    label: { id: "WhatsApp pendamping", jv: "WhatsApp pendamping" },
    value: "0812-0000-0073",
    note: {
      id: "Dijawab oleh pendamping dusun pada jam kerja.",
      jv: "Diwangsuli pendamping dusun ing jam kerja.",
    },
  },
  {
    kind: "hours",
    label: { id: "Jam layanan", jv: "Jam layanan" },
    value: "Senin - Jumat, 08.00 - 15.00 WIB",
    note: {
      id: "Di luar jam tersebut pesan tetap masuk dan dibalas keesokan harinya.",
      jv: "Ing njaba jam kuwi pesen tetep mlebu lan diwangsuli esuke.",
    },
  },
];

/* -------------------------------------------------------------------------
   Legal
   ------------------------------------------------------------------------- */

export interface LegalSection {
  heading: Bi;
  body: Bi[];
}

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: { id: "Data yang kami simpan", jv: "Data sing disimpen" },
    body: [
      {
        id: "Versi tampilan ini tidak mengirim data ke server mana pun. Nama panggilan, jalur belajar, XP, runtutan, dan lencana disimpan di peramban perangkat Anda sendiri.",
        jv: "Versi tampilan iki ora ngirim data menyang server ngendi wae. Jeneng timbalan, dalan sinau, XP, runtutan, lan lencana disimpen ing peramban piranti sampeyan dhewe.",
      },
      {
        id: "Karena itu, membersihkan data situs pada peramban akan menghapus seluruh kemajuan belajar dan tidak bisa dipulihkan.",
        jv: "Mula, ngresiki data situs ing peramban bakal mbusak kabeh kemajuan sinau lan ora bisa dibalekake.",
      },
    ],
  },
  {
    heading: { id: "Data anak-anak", jv: "Datane bocah-bocah" },
    body: [
      {
        id: "Kami tidak meminta tanggal lahir, alamat rumah, foto, atau nomor telepon anak. Rentang usia hanya dipakai untuk memilih tingkat kesulitan materi.",
        jv: "Kula ora njaluk tanggal lair, alamat omah, foto, utawa nomer telpon bocah. Rentang umur mung dienggo milih tingkat angele materi.",
      },
      {
        id: "Peringkat kampung menampilkan nama panggilan, bukan nama lengkap. Nama panggilan bisa diubah kapan saja dari halaman Profil.",
        jv: "Peringkat kampung nampilake jeneng timbalan, dudu jeneng jangkep. Jeneng timbalan bisa diowahi kapan wae saka kaca Profil.",
      },
    ],
  },
  {
    heading: { id: "Jika nanti ada akun sungguhan", jv: "Yen mengko ana akun tenanan" },
    body: [
      {
        id: "Saat versi dengan akun diaktifkan, data yang disimpan hanya nama panggilan, surel, jalur belajar, dan kemajuan materi. Tidak ada iklan dan tidak ada penjualan data kepada pihak ketiga.",
        jv: "Nalika versi nganggo akun diuripake, data sing disimpen mung jeneng timbalan, surel, dalan sinau, lan kemajuan materi. Ora ana iklan lan ora ana adol data marang pihak katelu.",
      },
    ],
  },
  {
    heading: { id: "Menghubungi kami", jv: "Ngubungi kula" },
    body: [
      {
        id: "Pertanyaan mengenai data dapat dikirim ke kkn73@sardonoharjo.id atau disampaikan langsung ke kantor kalurahan pada jam layanan.",
        jv: "Pitakon bab data bisa dikirim menyang kkn73@sardonoharjo.id utawa diaturake langsung menyang kantor kalurahan ing jam layanan.",
      },
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: { id: "Siapa yang boleh memakai", jv: "Sapa sing kena nganggo" },
    body: [
      {
        id: "Platform ini dibuat untuk warga Kalurahan Sardonoharjo dan dapat dipakai tanpa biaya. Warga di luar kalurahan tetap dipersilakan belajar, hanya saja pendampingan tatap muka diprioritaskan untuk warga setempat.",
        jv: "Platform iki digawe kanggo warga Kalurahan Sardonoharjo lan bisa dienggo tanpa ragad. Warga njaba kalurahan tetep kepareng sinau, mung wae pendampingan tatap muka diprioritasake kanggo warga kene.",
      },
    ],
  },
  {
    heading: { id: "Materi belajar", jv: "Materi sinau" },
    body: [
      {
        id: "Seluruh materi disusun oleh tim KKN dan boleh dipakai ulang untuk kegiatan belajar non-komersial di lingkungan kalurahan, dengan mencantumkan sumbernya.",
        jv: "Kabeh materi disusun tim KKN lan kena dienggo maneh kanggo kegiatan sinau non-komersial ing lingkungan kalurahan, kanthi nyebutake sumbere.",
      },
      {
        id: "Contoh kalimat sengaja disederhanakan agar mudah dihafal. Untuk keperluan resmi seperti dokumen atau kontrak, tetap dianjurkan memakai penerjemah profesional.",
        jv: "Conto ukara sengaja diprasajakake supaya gampang diapalake. Kanggo kaperluan resmi kaya dokumen utawa kontrak, tetep dianjurake nganggo penerjemah profesional.",
      },
    ],
  },
  {
    heading: { id: "Perilaku pengguna", jv: "Tumindake pangguna" },
    body: [
      {
        id: "Gunakan nama panggilan yang sopan. Pengelola berhak menangguhkan akun yang memakai nama tidak pantas atau mengganggu peserta lain di papan peringkat.",
        jv: "Nganggoa jeneng timbalan sing sopan. Pangurus duwe hak nundha akun sing nganggo jeneng ora patut utawa ngganggu peserta liya ing papan peringkat.",
      },
    ],
  },
  {
    heading: { id: "Ketersediaan layanan", jv: "Cumepake layanan" },
    body: [
      {
        id: "Platform disediakan apa adanya sebagai program pengabdian. Tidak ada jaminan bebas gangguan, dan kemajuan belajar sepenuhnya bergantung pada peramban perangkat Anda.",
        jv: "Platform disedhiyakake apa anane minangka program pengabdian. Ora ana jaminan bebas gangguan, lan kemajuan sinau gumantung sakabehe ing peramban piranti sampeyan.",
      },
    ],
  },
];
