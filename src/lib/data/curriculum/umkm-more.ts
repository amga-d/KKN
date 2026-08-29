import { card, game, lesson, quiz, type Level } from "@/lib/data/curriculum/types";

/* ==========================================================================
   UMKM TRACK — the upper belts.
   Levels 5-7 move past the counter: explaining how a product is made, running
   the shop day to day, and growing the business beyond walk-in customers.
   ========================================================================== */

const umkmLevel4: Level = {
  id: "u-l4",
  name: { id: "Bahan dan Cara Buat", jv: "Bahan lan Carane Gawe" },
  cefr: "A2.2",
  blurb: {
    id: "Menjelaskan terbuat dari apa dan dikerjakan bagaimana — pertanyaan paling sering dari turis.",
    jv: "Nerangake digawe saka apa lan digarap kepriye — pitakon sing paling kerep saka turis.",
  },
  stages: [
    {
      id: "u11",
      title: { id: "Bahan Produk", jv: "Bahan Produk" },
      desc: { id: "Bambu, kayu, kain, dan tanah liat.", jv: "Pring, kayu, kain, lan lempung." },
      accent: "mint",
      picto: "bamboo",
      published: true,
      items: [
        lesson("u11-l1", "Terbuat dari apa", "Digawe saka apa", [
          card("bamboo", "bamboo", "bambu", "pring", "This basket is made of bamboo.", "Keranjang ini dari bambu.", "Kranjang iki saka pring."),
          card("wood", "wood", "kayu", "kayu", "The handle is wood from Sleman.", "Gagangnya kayu dari Sleman.", "Gagange kayu saka Sleman."),
          card("cloth", "cloth", "kain", "kain", "We use cotton cloth.", "Kami pakai kain katun.", "Kula ngangge kain katun."),
          card("clay", "pot", "tanah liat", "lempung", "The pot is made of clay.", "Kendinya dari tanah liat.", "Kendhine saka lempung."),
          card("silver", undefined, "perak", "salaka", "This ring is real silver.", "Cincin ini perak asli.", "Ali-ali iki salaka asli."),
          card("batik", undefined, "batik", "batik", "This is hand-drawn batik.", "Ini batik tulis.", "Iki batik tulis."),
        ]),
        quiz("u11-q1", "Latihan bahan", "Gladhen bahan", [
          { type: "picture", picto: "bamboo", options: ["wood", "bamboo", "cloth", "leaf"], answer: "bamboo" },
          {
            type: "translate",
            en: "clay",
            options: [
              { id: "kayu", jv: "kayu" },
              { id: "kain", jv: "kain" },
              { id: "tanah liat", jv: "lempung" },
              { id: "perak", jv: "salaka" },
            ],
            answer: 2,
          },
          { type: "listen", en: "cloth", options: ["wood", "cloth", "bamboo", "pot"], answer: "cloth" },
          {
            type: "build",
            meaning: { id: "Keranjang ini dari bambu.", jv: "Kranjang iki saka pring." },
            tiles: ["This", "basket", "is", "made", "of", "bamboo"],
            answer: "This basket is made of bamboo",
          },
        ]),
        game("u11-g1", "Cari pasangan bahan", "Golek pasangan bahan", "memory-match", [
          "bamboo", "wood", "cloth", "pot", "needle", "basket",
        ]),
      ],
    },
    {
      id: "u12",
      title: { id: "Cara Membuat", jv: "Carane Gawe" },
      desc: { id: "Kata kerja untuk menjelaskan prosesnya.", jv: "Tembung kriya kanggo nerangake prosese." },
      accent: "teal",
      picto: "needle",
      published: true,
      items: [
        lesson("u12-l1", "Prosesnya", "Prosese", [
          card("weave", undefined, "menganyam", "nganyam", "We weave it by hand.", "Kami menganyamnya dengan tangan.", "Kula nganyam nganggo tangan."),
          card("sew", "needle", "menjahit", "njahit", "My mother sews every bag.", "Ibu saya menjahit tiap tas.", "Ibu kula njahit saben tas."),
          card("carve", undefined, "mengukir", "ngukir", "He carves the pattern.", "Dia mengukir polanya.", "Dheweke ngukir polane."),
          card("dye", undefined, "mewarnai", "nyelup", "We dye the cloth with natural colour.", "Kami mewarnai kain dengan pewarna alami.", "Kula nyelup kain nganggo werna alam."),
          card("dry", "sun", "menjemur", "mepe", "We dry it in the sun for two days.", "Kami menjemurnya dua hari.", "Kula mepe rong dina."),
          card("It takes three days.", undefined, "Perlu tiga hari.", "Butuh telung dina.", "It takes three days to finish.", "Perlu tiga hari sampai selesai.", "Butuh telung dina nganti rampung."),
        ]),
        quiz("u12-q1", "Latihan proses", "Gladhen proses", [
          {
            type: "build",
            meaning: { id: "Kami menganyamnya dengan tangan.", jv: "Kula nganyam nganggo tangan." },
            tiles: ["We", "weave", "it", "by", "hand"],
            answer: "We weave it by hand",
          },
          {
            type: "translate",
            en: "dry",
            options: [
              { id: "mewarnai", jv: "nyelup" },
              { id: "menjemur", jv: "mepe" },
              { id: "mengukir", jv: "ngukir" },
              { id: "menjahit", jv: "njahit" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Perlu tiga hari.", jv: "Butuh telung dina." },
            tiles: ["It", "takes", "three", "days"],
            answer: "It takes three days",
          },
          { type: "picture", picto: "needle", options: ["scissors", "needle", "pencil", "key"], answer: "needle" },
        ]),
        game("u12-g1", "Susun kata proses", "Nyusun tembung proses", "word-scramble", [
          "weave", "sew", "carve", "dye", "dry", "handmade",
        ]),
      ],
    },
    {
      id: "u13",
      title: { id: "Ukuran & Warna", jv: "Ukuran lan Warna" },
      desc: { id: "Menjawab pertanyaan detail sebelum membeli.", jv: "Mangsuli pitakon rinci sadurunge tuku." },
      accent: "yellow",
      picto: "scale",
      published: true,
      items: [
        lesson("u13-l1", "Detail barang", "Rincian barang", [
          card("size", undefined, "ukuran", "ukuran", "What size do you need?", "Perlu ukuran berapa?", "Betah ukuran pinten?"),
          card("small, medium, large", undefined, "kecil, sedang, besar", "cilik, sedhengan, gedhe", "We have small, medium and large.", "Ada kecil, sedang, dan besar.", "Wonten cilik, sedhengan, lan gedhe."),
          card("colour", undefined, "warna", "warna", "What colour would you like?", "Mau warna apa?", "Kersa warna punapa?"),
          card("weight", "scale", "berat", "bobot", "The weight is two kilograms.", "Beratnya dua kilogram.", "Bobote rong kilogram."),
          card("It fits in your bag.", undefined, "Muat di tas Anda.", "Mlebu ing tas panjenengan.", "Do not worry, it fits in your bag.", "Tenang, muat di tas Anda.", "Sampun kuwatir, mlebu ing tas panjenengan."),
        ]),
        quiz("u13-q1", "Latihan detail", "Gladhen rincian", [
          {
            type: "build",
            meaning: { id: "Perlu ukuran berapa?", jv: "Betah ukuran pinten?" },
            tiles: ["What", "size", "do", "you", "need"],
            answer: "What size do you need",
          },
          {
            type: "translate",
            en: "weight",
            options: [
              { id: "panjang", jv: "dawa" },
              { id: "warna", jv: "warna" },
              { id: "berat", jv: "bobot" },
              { id: "harga", jv: "rega" },
            ],
            answer: 2,
          },
          { type: "picture", picto: "scale", options: ["scale", "calculator", "chart", "receipt"], answer: "scale" },
          {
            type: "build",
            meaning: { id: "Mau warna apa?", jv: "Kersa warna punapa?" },
            tiles: ["What", "colour", "would", "you", "like"],
            answer: "What colour would you like",
          },
        ]),
        game("u13-g1", "Tebak gambar detail", "Bedhek gambar rincian", "tebak-gambar", [
          "scale", "tag", "box", "cloth", "pot", "bag",
        ]),
      ],
    },
  ],
};

const umkmLevel5: Level = {
  id: "u-l5",
  name: { id: "Bisnis Sehari-hari", jv: "Bisnis Saben Dina" },
  cefr: "A2+",
  blurb: {
    id: "Stok, catatan uang, dan mengatur orang yang membantu di tempat usaha.",
    jv: "Stok, cathetan dhuwit, lan ngatur wong sing mbantu ing panggonan usaha.",
  },
  stages: [
    {
      id: "u14",
      title: { id: "Stok & Pemasok", jv: "Stok lan Pemasok" },
      desc: { id: "Kalau barang habis atau kiriman telat.", jv: "Yen barange entek utawa kiriman telat." },
      accent: "blush",
      picto: "box",
      published: true,
      items: [
        lesson("u14-l1", "Barang masuk", "Barang mlebu", [
          card("out of stock", undefined, "stok habis", "stoke entek", "Sorry, it is out of stock today.", "Maaf, hari ini stoknya habis.", "Nyuwun ngapunten, dinten menika stoke entek."),
          card("supplier", "truck", "pemasok", "pemasok", "My supplier comes on Tuesday.", "Pemasok saya datang hari Selasa.", "Pemasok kula rawuh dinten Selasa."),
          card("restock", undefined, "isi ulang stok", "ngisi stok maneh", "We restock every week.", "Kami isi ulang tiap minggu.", "Kula ngisi stok saben minggu."),
          card("order more", undefined, "pesan lagi", "pesen maneh", "I will order more for you.", "Saya pesankan lagi untuk Anda.", "Kula pesenaken malih kagem panjenengan."),
          card("It arrives tomorrow.", undefined, "Datang besok.", "Tekan sesuk.", "It arrives tomorrow morning.", "Datang besok pagi.", "Tekan sesuk esuk."),
        ]),
        quiz("u14-q1", "Latihan stok", "Gladhen stok", [
          {
            type: "translate",
            en: "out of stock",
            options: [
              { id: "stok banyak", jv: "stoke akeh" },
              { id: "stok habis", jv: "stoke entek" },
              { id: "barang baru", jv: "barang anyar" },
              { id: "barang mahal", jv: "barang larang" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Kami isi ulang tiap minggu.", jv: "Kula ngisi stok saben minggu." },
            tiles: ["We", "restock", "every", "week"],
            answer: "We restock every week",
          },
          {
            type: "build",
            meaning: { id: "Datang besok pagi.", jv: "Tekan sesuk esuk." },
            tiles: ["It", "arrives", "tomorrow", "morning"],
            answer: "It arrives tomorrow morning",
          },
          { type: "picture", picto: "box", options: ["basket", "bag", "box", "gift"], answer: "box" },
        ]),
        game("u14-g1", "Susun kata stok", "Nyusun tembung stok", "word-scramble", [
          "stock", "supplier", "deliver", "order", "empty", "refill",
        ]),
      ],
    },
    {
      id: "u15",
      title: { id: "Uang & Catatan", jv: "Dhuwit lan Cathetan" },
      desc: { id: "Untung, pengeluaran, dan bukti pembayaran.", jv: "Bathi, wetokan, lan bukti mbayar." },
      accent: "terracotta",
      picto: "wallet",
      published: true,
      items: [
        lesson("u15-l1", "Hitung-hitungan", "Etung-etungan", [
          card("profit", "chart", "untung", "bathi", "The profit is small but steady.", "Untungnya kecil tapi rutin.", "Bathine sethithik nanging ajeg."),
          card("expense", undefined, "pengeluaran", "wetokan", "Write down every expense.", "Catat setiap pengeluaran.", "Cathet saben wetokan."),
          card("note book", "notebook", "buku catatan", "buku cathetan", "I keep a note book at the counter.", "Saya simpan buku catatan di kasir.", "Kula nyimpen buku cathetan ing kasir."),
          card("invoice", "receipt", "tagihan", "tagihan", "Do you need an invoice?", "Perlu tagihan?", "Betah tagihan?"),
          card("deposit", undefined, "uang muka", "panjer", "A deposit of fifty percent, please.", "Uang muka lima puluh persen, ya.", "Panjer seket persen, nggih."),
        ]),
        quiz("u15-q1", "Latihan uang", "Gladhen dhuwit", [
          {
            type: "translate",
            en: "profit",
            options: [
              { id: "pengeluaran", jv: "wetokan" },
              { id: "untung", jv: "bathi" },
              { id: "harga", jv: "rega" },
              { id: "utang", jv: "utang" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Perlu tagihan?", jv: "Betah tagihan?" },
            tiles: ["Do", "you", "need", "an", "invoice"],
            answer: "Do you need an invoice",
          },
          { type: "picture", picto: "wallet", options: ["bag", "wallet", "envelope", "notebook"], answer: "wallet" },
          {
            type: "build",
            meaning: { id: "Catat setiap pengeluaran.", jv: "Cathet saben wetokan." },
            tiles: ["Write", "down", "every", "expense"],
            answer: "Write down every expense",
          },
        ]),
        game("u15-g1", "Cari pasangan uang", "Golek pasangan dhuwit", "memory-match", [
          "wallet", "money", "receipt", "notebook", "calculator", "chart",
        ]),
      ],
    },
    {
      id: "u16",
      title: { id: "Karyawan & Jadwal", jv: "Karyawan lan Jadwal" },
      desc: { id: "Mengatur giliran dan hari libur.", jv: "Ngatur gilir lan dina prei." },
      accent: "mint",
      picto: "calendar",
      published: true,
      items: [
        lesson("u16-l1", "Mengatur jadwal", "Ngatur jadwal", [
          card("shift", undefined, "giliran kerja", "gilir kerja", "Your shift starts at eight.", "Giliranmu mulai jam delapan.", "Gilirmu wiwit jam wolu."),
          card("day off", undefined, "hari libur", "dina prei", "Sunday is your day off.", "Minggu hari liburmu.", "Minggu dina preimu."),
          card("Can you help me?", undefined, "Bisa bantu saya?", "Saged mbantu kula?", "Can you help me this afternoon?", "Bisa bantu saya sore ini?", "Saged mbantu kula sonten menika?"),
          card("on time", undefined, "tepat waktu", "pas wektune", "Please come on time.", "Tolong datang tepat waktu.", "Mangga rawuh pas wektune."),
          card("See you tomorrow.", undefined, "Sampai jumpa besok.", "Ngantos sesuk.", "Good work today, see you tomorrow.", "Kerja bagus hari ini, sampai jumpa besok.", "Kerja apik dina iki, ngantos sesuk."),
        ]),
        quiz("u16-q1", "Latihan jadwal", "Gladhen jadwal", [
          {
            type: "build",
            meaning: { id: "Tolong datang tepat waktu.", jv: "Mangga rawuh pas wektune." },
            tiles: ["Please", "come", "on", "time"],
            answer: "Please come on time",
          },
          {
            type: "translate",
            en: "day off",
            options: [
              { id: "hari kerja", jv: "dina kerja" },
              { id: "hari libur", jv: "dina prei" },
              { id: "hari besar", jv: "dina gedhe" },
              { id: "hari ini", jv: "dina iki" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Bisa bantu saya?", jv: "Saged mbantu kula?" },
            tiles: ["Can", "you", "help", "me"],
            answer: "Can you help me",
          },
          { type: "picture", picto: "calendar", options: ["notebook", "calendar", "receipt", "clock"], answer: "calendar" },
        ]),
        game("u16-g1", "Susun kata jadwal", "Nyusun tembung jadwal", "word-scramble", [
          "shift", "holiday", "tomorrow", "early", "staff", "schedule",
        ]),
      ],
    },
  ],
};

const umkmLevel6: Level = {
  id: "u-l6",
  name: { id: "Melebarkan Usaha", jv: "Ngembangake Usaha" },
  cefr: "B1",
  blurb: {
    id: "Reseller, paket wisata, dan cerita merek yang membuat pembeli kembali.",
    jv: "Reseller, paket wisata, lan crita merek sing nggawe pembeli bali.",
  },
  stages: [
    {
      id: "u17",
      title: { id: "Kerja Sama & Reseller", jv: "Kerja Sama lan Reseller" },
      desc: { id: "Menjual dalam jumlah besar.", jv: "Dodolan cacah akeh." },
      accent: "yellow",
      picto: "tag",
      published: true,
      items: [
        lesson("u17-l1", "Menawarkan kerja sama", "Nawakake kerja sama", [
          card("wholesale price", undefined, "harga grosir", "rega grosir", "We have a wholesale price for ten pieces.", "Ada harga grosir untuk sepuluh buah.", "Wonten rega grosir kangge sedasa iji."),
          card("minimum order", undefined, "pesanan minimal", "pesenan paling sithik", "The minimum order is twenty pieces.", "Pesanan minimal dua puluh buah.", "Pesenan paling sithik kalih dasa iji."),
          card("sample", undefined, "contoh barang", "conto barang", "I can send you a sample first.", "Saya bisa kirim contoh dulu.", "Kula saged ngintun conto rumiyin."),
          card("partner", undefined, "mitra", "mitra", "We are looking for partners in Yogyakarta.", "Kami mencari mitra di Yogyakarta.", "Kula pados mitra ing Ngayogyakarta."),
          card("Let us discuss it.", undefined, "Mari kita bicarakan.", "Ayo dirembug.", "Let us discuss it over the phone.", "Mari kita bicarakan lewat telepon.", "Ayo dirembug liwat telpon."),
        ]),
        quiz("u17-q1", "Latihan kerja sama", "Gladhen kerja sama", [
          {
            type: "build",
            meaning: { id: "Pesanan minimal dua puluh buah.", jv: "Pesenan paling sithik kalih dasa iji." },
            tiles: ["The", "minimum", "order", "is", "twenty", "pieces"],
            answer: "The minimum order is twenty pieces",
          },
          {
            type: "translate",
            en: "sample",
            options: [
              { id: "hadiah", jv: "hadiah" },
              { id: "contoh barang", jv: "conto barang" },
              { id: "tagihan", jv: "tagihan" },
              { id: "diskon", jv: "potongan" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Ada harga grosir.", jv: "Wonten rega grosir." },
            tiles: ["We", "have", "a", "wholesale", "price"],
            answer: "We have a wholesale price",
          },
          { type: "picture", picto: "tag", options: ["receipt", "envelope", "tag", "money"], answer: "tag" },
        ]),
        game("u17-g1", "Susun kata kerja sama", "Nyusun tembung kerja sama", "word-scramble", [
          "partner", "wholesale", "minimum", "sample", "profit", "deal",
        ]),
      ],
    },
    {
      id: "u18",
      title: { id: "Wisata & Paket", jv: "Wisata lan Paket" },
      desc: { id: "Menerima rombongan dan kelas membuat.", jv: "Nampa rombongan lan kelas nggawe." },
      accent: "teal",
      picto: "camera",
      published: true,
      items: [
        lesson("u18-l1", "Menerima rombongan", "Nampa rombongan", [
          card("tour package", undefined, "paket wisata", "paket wisata", "We have a tour package for schools.", "Ada paket wisata untuk sekolah.", "Wonten paket wisata kangge sekolah."),
          card("workshop", undefined, "kelas membuat", "kelas nggawe", "Join our bamboo workshop.", "Ikuti kelas membuat bambu kami.", "Melu kelas nggawe pring kula."),
          card("booking", "calendar", "pemesanan", "pesenan", "Please make a booking one day before.", "Mohon pesan satu hari sebelumnya.", "Mangga pesen sedinten sadurunge."),
          card("group", undefined, "rombongan", "rombongan", "How big is your group?", "Rombongannya berapa orang?", "Rombongane tiyang pinten?"),
          card("guide", undefined, "pemandu", "pemandu", "Our guide speaks a little English.", "Pemandu kami bisa sedikit bahasa Inggris.", "Pemandu kula saged sekedhik basa Inggris."),
        ]),
        quiz("u18-q1", "Latihan wisata", "Gladhen wisata", [
          {
            type: "build",
            meaning: { id: "Rombongannya berapa orang?", jv: "Rombongane tiyang pinten?" },
            tiles: ["How", "big", "is", "your", "group"],
            answer: "How big is your group",
          },
          {
            type: "translate",
            en: "workshop",
            options: [
              { id: "toko oleh-oleh", jv: "toko oleh-oleh" },
              { id: "kelas membuat", jv: "kelas nggawe" },
              { id: "penginapan", jv: "penginapan" },
              { id: "pasar pagi", jv: "pasar esuk" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Mohon pesan satu hari sebelumnya.", jv: "Mangga pesen sedinten sadurunge." },
            tiles: ["Please", "book", "one", "day", "before"],
            answer: "Please book one day before",
          },
          { type: "picture", picto: "camera", options: ["phone", "camera", "notebook", "calculator"], answer: "camera" },
        ]),
        game("u18-g1", "Tebak gambar wisata", "Bedhek gambar wisata", "tebak-gambar", [
          "camera", "bicycle", "basket", "bag", "mountain", "stall",
        ]),
      ],
    },
    {
      id: "u19",
      title: { id: "Cerita untuk Pembeli", jv: "Crita kanggo Pembeli" },
      desc: { id: "Kalimat yang membuat orang ingat usaha Anda.", jv: "Ukara sing nggawe wong kelingan usahamu." },
      accent: "blush",
      picto: "envelope",
      published: true,
      items: [
        lesson("u19-l1", "Cerita merek", "Crita merek", [
          card("our story", undefined, "cerita kami", "critaku", "Let me tell you our story.", "Saya ceritakan kisah kami.", "Kula critakaken lelakon kula."),
          card("since nineteen ninety eight", undefined, "sejak tahun 1998", "wiwit taun 1998", "We have been here since nineteen ninety eight.", "Kami di sini sejak 1998.", "Kula ing mriki wiwit 1998."),
          card("family business", undefined, "usaha keluarga", "usaha kulawarga", "It is a family business.", "Ini usaha keluarga.", "Menika usaha kulawarga."),
          card("award", undefined, "penghargaan", "penghargaan", "We won an award from the regency.", "Kami dapat penghargaan dari kabupaten.", "Kula pikantuk penghargaan saking kabupaten."),
          card("Thank you for supporting us.", undefined, "Terima kasih sudah mendukung kami.", "Matur nuwun sampun ndhukung kula.", "Thank you for supporting our village.", "Terima kasih sudah mendukung kampung kami.", "Matur nuwun sampun ndhukung kampung kula."),
        ]),
        quiz("u19-q1", "Latihan cerita merek", "Gladhen crita merek", [
          {
            type: "build",
            meaning: { id: "Ini usaha keluarga.", jv: "Menika usaha kulawarga." },
            tiles: ["It", "is", "a", "family", "business"],
            answer: "It is a family business",
          },
          {
            type: "translate",
            en: "award",
            options: [
              { id: "tagihan", jv: "tagihan" },
              { id: "penghargaan", jv: "penghargaan" },
              { id: "pesanan", jv: "pesenan" },
              { id: "potongan", jv: "potongan" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Terima kasih sudah mendukung kami.", jv: "Matur nuwun sampun ndhukung kula." },
            tiles: ["Thank", "you", "for", "supporting", "us"],
            answer: "Thank you for supporting us",
          },
          {
            type: "build",
            meaning: { id: "Kami di sini sejak 1998.", jv: "Kula ing mriki wiwit 1998." },
            tiles: ["We", "have", "been", "here", "since", "1998"],
            answer: "We have been here since 1998",
          },
        ]),
        game("u19-g1", "Cari pasangan cerita", "Golek pasangan crita", "memory-match", [
          "envelope", "gift", "tag", "notebook", "heart", "star",
        ]),
      ],
    },
  ],
};

export const UMKM_LEVELS_MORE: Level[] = [umkmLevel4, umkmLevel5, umkmLevel6];
