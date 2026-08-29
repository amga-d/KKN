import { card, game, lesson, quiz, type Level } from "@/lib/data/curriculum/types";
import { UMKM_LEVELS_MORE } from "@/lib/data/curriculum/umkm-more";

const umkmLevel0: Level = {
  id: "u-l0",
  name: { id: "Melayani Pembeli", jv: "Nglayani Pembeli" },
  cefr: "Pre-A1",
  blurb: {
    id: "Kalimat wajib saat ada pembeli asing datang ke tempat usaha.",
    jv: "Ukara wajib nalika ana pembeli manca teka ing panggonan usaha.",
  },
  stages: [
    {
      id: "u1",
      title: { id: "Menyambut Tamu", jv: "Nampa Tamu" },
      desc: { id: "Sapaan pertama yang bikin pembeli betah.", jv: "Sapaan kapisan sing nggawe pembeli krasan." },
      accent: "yellow",
      picto: "cup",
      published: true,
      items: [
        lesson("u1-l1", "Sapaan dasar", "Sapaan dhasar", [
          card("Welcome!", undefined, "Selamat datang!", "Sugeng rawuh!", "Welcome! Please come in.", "Selamat datang! Silakan masuk.", "Sugeng rawuh! Mangga mlebet."),
          card("How can I help you?", undefined, "Ada yang bisa saya bantu?", "Wonten ingkang saged kula bantu?", "Good morning! How can I help you?", "Selamat pagi! Ada yang bisa saya bantu?", "Sugeng enjing! Wonten ingkang saged kula bantu?"),
          card("Please have a seat.", undefined, "Silakan duduk.", "Mangga lenggah.", "Please have a seat, I will bring the menu.", "Silakan duduk, saya ambilkan menunya.", "Mangga lenggah, kula pundhutaken menune."),
          card("Anything else?", undefined, "Ada lagi?", "Wonten malih?", "Anything else for you?", "Ada lagi yang lain?", "Wonten malih sing dipun kersakaken?"),
          card("Thank you, come again.", undefined, "Terima kasih, datang lagi ya.", "Matur nuwun, rawuh malih nggih.", "Thank you, please come again!", "Terima kasih, datang lagi ya!", "Matur nuwun, rawuh malih nggih!"),
        ]),
        quiz("u1-q1", "Latihan sapaan", "Gladhen sapaan", [
          {
            type: "build",
            meaning: { id: "Ada yang bisa saya bantu?", jv: "Wonten ingkang saged kula bantu?" },
            tiles: ["How", "can", "I", "help", "you"],
            answer: "How can I help you",
          },
          {
            type: "translate",
            en: "Welcome!",
            options: [
              { id: "Sampai jumpa!", jv: "Sugeng pepanggihan!" },
              { id: "Selamat datang!", jv: "Sugeng rawuh!" },
              { id: "Terima kasih!", jv: "Matur nuwun!" },
              { id: "Maaf!", jv: "Nyuwun ngapunten!" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Silakan duduk.", jv: "Mangga lenggah." },
            tiles: ["Please", "have", "a", "seat"],
            answer: "Please have a seat",
          },
          {
            type: "translate",
            en: "Anything else?",
            options: [
              { id: "Ada lagi?", jv: "Wonten malih?" },
              { id: "Berapa harganya?", jv: "Regane pinten?" },
              { id: "Di mana kamar mandi?", jv: "Kamar mandine ngendi?" },
              { id: "Mau bungkus?", jv: "Arep dibungkus?" },
            ],
            answer: 0,
          },
        ]),
        game("u1-g1", "Susun sapaan", "Nyusun sapaan", "word-scramble", [
          "welcome", "please", "seat", "help", "thank", "again",
        ]),
      ],
    },
    {
      id: "u2",
      title: { id: "Menyebut Harga", jv: "Nyebut Rega" },
      desc: { id: "Angka, ribuan, dan kembalian.", jv: "Angka, ewonan, lan susuk." },
      accent: "mint",
      picto: "money",
      published: true,
      items: [
        lesson("u2-l1", "Angka dan rupiah", "Angka lan rupiah", [
          card("How much is this?", undefined, "Berapa harganya ini?", "Iki regane pinten?", "Excuse me, how much is this?", "Permisi, ini berapa harganya?", "Nuwun sewu, iki regane pinten?"),
          card("It is ten thousand rupiah.", undefined, "Harganya sepuluh ribu rupiah.", "Regane sepuluh ewu rupiah.", "It is ten thousand rupiah.", "Harganya sepuluh ribu rupiah.", "Regane sepuluh ewu rupiah."),
          card("twenty five thousand", undefined, "dua puluh lima ribu", "selawe ewu", "That is twenty five thousand.", "Itu dua puluh lima ribu.", "Kuwi selawe ewu."),
          card("Here is your change.", undefined, "Ini kembaliannya.", "Iki susuke.", "Here is your change, thank you.", "Ini kembaliannya, terima kasih.", "Iki susuke, matur nuwun."),
          card("Cash or transfer?", undefined, "Tunai atau transfer?", "Kontan utawa transfer?", "Cash or transfer, sir?", "Tunai atau transfer, Pak?", "Kontan utawa transfer, Pak?"),
          card("We accept QRIS.", undefined, "Kami menerima QRIS.", "Kula nampi QRIS.", "We accept QRIS, please scan here.", "Kami terima QRIS, silakan pindai di sini.", "Kula nampi QRIS, mangga dipun pindai mriki."),
        ]),
        quiz("u2-q1", "Latihan harga", "Gladhen rega", [
          {
            type: "build",
            meaning: { id: "Berapa harganya ini?", jv: "Iki regane pinten?" },
            tiles: ["How", "much", "is", "this"],
            answer: "How much is this",
          },
          {
            type: "translate",
            en: "Here is your change.",
            options: [
              { id: "Ini pesanannya.", jv: "Iki pesenane." },
              { id: "Ini kembaliannya.", jv: "Iki susuke." },
              { id: "Ini menunya.", jv: "Iki menune." },
              { id: "Ini struknya.", jv: "Iki struke." },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Kami menerima QRIS.", jv: "Kula nampi QRIS." },
            tiles: ["We", "accept", "QRIS"],
            answer: "We accept QRIS",
          },
          {
            type: "translate",
            en: "Cash or transfer?",
            options: [
              { id: "Makan di sini atau bungkus?", jv: "Dhahar mriki utawa dibungkus?" },
              { id: "Pedas atau tidak?", jv: "Pedhes utawa ora?" },
              { id: "Tunai atau transfer?", jv: "Kontan utawa transfer?" },
              { id: "Besar atau kecil?", jv: "Gedhe utawa cilik?" },
            ],
            answer: 2,
          },
        ]),
        game("u2-g1", "Susun kata harga", "Nyusun tembung rega", "word-scramble", [
          "price", "change", "cash", "total", "money", "discount",
        ]),
      ],
    },
    {
      id: "u3",
      title: { id: "Produk Saya", jv: "Produkku" },
      desc: { id: "Menjelaskan barang dagangan.", jv: "Nerangake barang dagangan." },
      accent: "teal",
      picto: "bag",
      published: true,
      items: [
        lesson("u3-l1", "Menyebut barang", "Nyebut barang", [
          card("bag", "bag", "tas", "tas", "This bag is handmade.", "Tas ini buatan tangan.", "Tas iki gaweyan tangan."),
          card("shirt", "shirt", "kaos/baju", "kaos/klambi", "The shirt is cotton.", "Kaosnya bahan katun.", "Kaose bahan katun."),
          card("basket", "basket", "keranjang", "kranjang", "The basket is made of bamboo.", "Keranjangnya dari bambu.", "Kranjange saka pring."),
          card("box", "box", "kotak", "kothak", "I will put it in a box.", "Saya masukkan ke kotak.", "Dak lebokake kothak."),
          card("handmade", undefined, "buatan tangan", "gaweyan tangan", "All of them are handmade.", "Semuanya buatan tangan.", "Kabeh gaweyan tangan."),
          card("It is very popular.", undefined, "Ini yang paling laris.", "Iki sing paling laris.", "This one is very popular.", "Yang ini paling laris.", "Sing iki paling laris."),
        ]),
        quiz("u3-q1", "Latihan produk", "Gladhen produk", [
          { type: "picture", picto: "bag", options: ["box", "bag", "basket", "shirt"], answer: "bag" },
          { type: "picture", picto: "basket", options: ["basket", "box", "bag", "money"], answer: "basket" },
          {
            type: "translate",
            en: "handmade",
            options: [
              { id: "buatan pabrik", jv: "gaweyan pabrik" },
              { id: "buatan tangan", jv: "gaweyan tangan" },
              { id: "barang bekas", jv: "barang bekas" },
              { id: "barang impor", jv: "barang impor" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Tas ini buatan tangan.", jv: "Tas iki gaweyan tangan." },
            tiles: ["This", "bag", "is", "handmade"],
            answer: "This bag is handmade",
          },
        ]),
        game("u3-g1", "Cari pasangan produk", "Golek pasangan produk", "memory-match", [
          "bag", "shirt", "basket", "box", "money", "phone",
        ]),
      ],
    },
    {
      id: "u3b",
      title: { id: "Alat & Perlengkapan", jv: "Piranti lan Perlengkapan" },
      desc: { id: "Barang yang dipakai untuk berjualan.", jv: "Barang sing dienggo dodolan." },
      accent: "blush",
      picto: "scale",
      published: true,
      items: [
        lesson("u3b-l1", "Di meja kasir", "Ing meja kasir", [
          card("receipt", "receipt", "struk/nota", "struk/nota", "Do you need a receipt?", "Perlu struknya?", "Perlu struke?"),
          card("scale", "scale", "timbangan", "timbangan", "Let me weigh it on the scale.", "Saya timbang dulu ya.", "Dak timbang dhisik nggih."),
          card("calendar", "calendar", "kalender", "kalendher", "Let me check the calendar.", "Saya cek kalender dulu.", "Dak deleng kalendhere dhisik."),
          card("camera", "camera", "kamera", "kamera", "May I take a photo of your order?", "Boleh saya foto pesanannya?", "Kepareng kula foto pesenane?"),
          card("truck", "truck", "truk", "trek", "The truck comes every morning.", "Truknya datang tiap pagi.", "Treke teka saben esuk."),
          card("wifi", "wifi", "wifi", "wifi", "Yes, we have free wifi.", "Ya, ada wifi gratis.", "Nggih, wonten wifi gratis."),
        ]),
        quiz("u3b-q1", "Latihan alat", "Gladhen piranti", [
          { type: "picture", picto: "receipt", options: ["calendar", "receipt", "money", "phone"], answer: "receipt" },
          {
            type: "translate",
            en: "scale",
            options: [
              { id: "timbangan", jv: "timbangan" },
              { id: "kalender", jv: "kalendher" },
              { id: "kamera", jv: "kamera" },
              { id: "keranjang", jv: "kranjang" },
            ],
            answer: 0,
          },
          { type: "listen", en: "truck", options: ["camera", "truck", "scale", "box"], answer: "truck" },
          {
            type: "build",
            meaning: { id: "Ya, ada wifi gratis.", jv: "Nggih, wonten wifi gratis." },
            tiles: ["Yes", "we", "have", "free", "wifi"],
            answer: "Yes we have free wifi",
          },
        ]),
        game("u3b-g1", "Tebak gambar alat", "Bedhek gambar piranti", "tebak-gambar", [
          "receipt", "scale", "calendar", "camera", "truck", "wifi",
        ]),
      ],
    },
  ],
};

const umkmLevel1: Level = {
  id: "u-l1",
  name: { id: "Ngobrol dengan Pembeli", jv: "Ngobrol karo Pembeli" },
  cefr: "A1.1",
  blurb: {
    id: "Percakapan lebih panjang: rekomendasi, chat, dan arah jalan.",
    jv: "Omongan luwih dawa: rekomendasi, chat, lan dalan.",
  },
  stages: [
    {
      id: "u4",
      title: { id: "Balas Chat & Caption", jv: "Mbales Chat lan Caption" },
      desc: { id: "Bahasa Inggris untuk WhatsApp dan Instagram.", jv: "Basa Inggris kanggo WhatsApp lan Instagram." },
      accent: "blush",
      picto: "phone",
      published: true,
      items: [
        lesson("u4-l1", "Balasan cepat", "Wangsulan cepet", [
          card("Yes, it is available.", undefined, "Ya, barangnya ada.", "Nggih, barange wonten.", "Yes, it is available. How many do you need?", "Ya, ada. Butuh berapa?", "Nggih, wonten. Betah pinten?"),
          card("We are open until nine.", undefined, "Kami buka sampai jam sembilan.", "Kula bukak ngantos jam sanga.", "We are open until nine every day.", "Kami buka sampai jam sembilan setiap hari.", "Kula bukak ngantos jam sanga saben dinten."),
          card("We can deliver.", undefined, "Bisa diantar.", "Saged dipun anter.", "We can deliver to your hotel.", "Bisa kami antar ke hotel Anda.", "Saged kula anter dhateng hotelipun."),
          card("Fresh from Sardonoharjo.", undefined, "Segar langsung dari Sardonoharjo.", "Seger langsung saka Sardonoharjo.", "Fresh from Sardonoharjo every morning.", "Segar langsung dari Sardonoharjo tiap pagi.", "Seger langsung saka Sardonoharjo saben esuk."),
        ]),
        quiz("u4-q1", "Latihan balasan", "Gladhen wangsulan", [
          {
            type: "build",
            meaning: { id: "Ya, barangnya ada.", jv: "Nggih, barange wonten." },
            tiles: ["Yes", "it", "is", "available"],
            answer: "Yes it is available",
          },
          {
            type: "build",
            meaning: { id: "Bisa kami antar.", jv: "Saged kula anter." },
            tiles: ["We", "can", "deliver"],
            answer: "We can deliver",
          },
          {
            type: "translate",
            en: "We are open until nine.",
            options: [
              { id: "Kami tutup jam sembilan.", jv: "Kula tutup jam sanga." },
              { id: "Kami buka sampai jam sembilan.", jv: "Kula bukak ngantos jam sanga." },
              { id: "Kami buka jam sembilan.", jv: "Kula bukak jam sanga." },
              { id: "Kami libur hari ini.", jv: "Kula prei dinten menika." },
            ],
            answer: 1,
          },
        ]),
        game("u4-g1", "Tebak gambar produk", "Bedhek gambar produk", "tebak-gambar", [
          "phone", "box", "bag", "money", "basket", "shirt",
        ]),
      ],
    },
    {
      id: "u5",
      title: { id: "Merekomendasikan Menu", jv: "Ngrekomendasi Menu" },
      desc: { id: "Menyarankan yang paling enak.", jv: "Ngusulake sing paling enak." },
      accent: "yellow",
      picto: "rice",
      published: true,
      items: [
        lesson("u5-l1", "Menyarankan", "Ngusulake", [
          card("I recommend this one.", undefined, "Saya sarankan yang ini.", "Kula sarani ingkang menika.", "I recommend this one, it is our best seller.", "Saya sarankan yang ini, paling laris.", "Kula sarani ingkang menika, paling laris."),
          card("Is it spicy?", undefined, "Apakah pedas?", "Punapa pedhes?", "Is it spicy? A little bit.", "Pedas? Sedikit.", "Pedhes? Sekedhik."),
          card("It has no pork.", undefined, "Tidak mengandung babi.", "Boten ngandhut babi.", "Do not worry, it has no pork.", "Jangan khawatir, tidak ada babi.", "Sampun kuwatir, boten wonten babi."),
          card("Would you like a drink?", undefined, "Mau minum apa?", "Kersa ngunjuk punapa?", "Would you like a drink with that?", "Mau tambah minum?", "Kersa nambah ngunjuk?"),
        ]),
        quiz("u5-q1", "Latihan menu", "Gladhen menu", [
          {
            type: "build",
            meaning: { id: "Saya sarankan yang ini.", jv: "Kula sarani ingkang menika." },
            tiles: ["I", "recommend", "this", "one"],
            answer: "I recommend this one",
          },
          {
            type: "translate",
            en: "Is it spicy?",
            options: [
              { id: "Apakah manis?", jv: "Punapa legi?" },
              { id: "Apakah pedas?", jv: "Punapa pedhes?" },
              { id: "Apakah panas?", jv: "Punapa panas?" },
              { id: "Apakah halal?", jv: "Punapa halal?" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Mau minum apa?", jv: "Kersa ngunjuk punapa?" },
            tiles: ["Would", "you", "like", "a", "drink"],
            answer: "Would you like a drink",
          },
        ]),
        game("u5-g1", "Susun kata menu", "Nyusun tembung menu", "word-scramble", [
          "spicy", "sweet", "fresh", "menu", "order", "drink",
        ]),
      ],
    },
    {
      id: "u6",
      title: { id: "Menunjukkan Arah", jv: "Nuduhake Dalan" },
      desc: { id: "Kalau tamu bertanya jalan.", jv: "Yen tamu takon dalan." },
      accent: "mint",
      picto: "mountain",
      published: true,
      items: [
        lesson("u6-l1", "Arah dan tempat", "Arah lan panggonan", [
          card("Go straight.", undefined, "Lurus saja.", "Lurus mawon.", "Go straight for two hundred meters.", "Lurus saja dua ratus meter.", "Lurus mawon kalih atus meter."),
          card("Turn left.", undefined, "Belok kiri.", "Menggok ngiwa.", "Turn left after the mosque.", "Belok kiri setelah masjid.", "Menggok ngiwa sawise mesjid."),
          card("It is near here.", undefined, "Dekat dari sini.", "Cedhak saka mriki.", "It is near here, five minutes walking.", "Dekat dari sini, jalan lima menit.", "Cedhak saka mriki, mlaku limang menit."),
          card("Do you need a map?", undefined, "Perlu peta?", "Perlu peta?", "Do you need a map? I can show you.", "Perlu peta? Saya tunjukkan.", "Perlu peta? Kula tedahaken."),
        ]),
        quiz("u6-q1", "Latihan arah", "Gladhen arah", [
          {
            type: "build",
            meaning: { id: "Belok kiri.", jv: "Menggok ngiwa." },
            tiles: ["Turn", "left"],
            answer: "Turn left",
          },
          {
            type: "build",
            meaning: { id: "Dekat dari sini.", jv: "Cedhak saka mriki." },
            tiles: ["It", "is", "near", "here"],
            answer: "It is near here",
          },
          {
            type: "translate",
            en: "Go straight.",
            options: [
              { id: "Belok kanan.", jv: "Menggok nengen." },
              { id: "Lurus saja.", jv: "Lurus mawon." },
              { id: "Putar balik.", jv: "Puter balik." },
              { id: "Berhenti di sini.", jv: "Mandheg mriki." },
            ],
            answer: 1,
          },
        ]),
        game("u6-g1", "Cari pasangan", "Golek pasangan", "memory-match", [
          "house", "mountain", "tree", "clock", "key", "umbrella",
        ]),
      ],
    },
  ],
};

const umkmLevel2: Level = {
  id: "u-l2",
  name: { id: "Layanan & Masalah", jv: "Layanan lan Masalah" },
  cefr: "A1.2",
  blurb: {
    id: "Menangani keluhan, pesanan, dan jam buka.",
    jv: "Ngurusi keluhan, pesenan, lan jam bukak.",
  },
  stages: [
    {
      id: "u7",
      title: { id: "Menangani Keluhan", jv: "Ngurusi Keluhan" },
      desc: { id: "Minta maaf dan mencari solusi.", jv: "Njaluk ngapura lan golek dalan metu." },
      accent: "terracotta",
      picto: "scissors",
      published: true,
      items: [
        lesson("u7-l1", "Minta maaf", "Njaluk ngapura", [
          card("I am sorry about that.", undefined, "Mohon maaf soal itu.", "Nyuwun pangapunten bab menika.", "I am sorry about that, let me fix it.", "Mohon maaf, saya perbaiki.", "Nyuwun pangapunten, kula betulaken."),
          card("Let me change it.", undefined, "Biar saya ganti.", "Mangga kula gantos.", "Let me change it for you.", "Biar saya gantikan.", "Mangga kula gantosaken."),
          card("Thank you for telling me.", undefined, "Terima kasih sudah memberi tahu.", "Matur nuwun sampun ngendika.", "Thank you for telling me.", "Terima kasih sudah memberi tahu.", "Matur nuwun sampun ngendika."),
        ]),
        quiz("u7-q1", "Latihan keluhan", "Gladhen keluhan", [
          {
            type: "build",
            meaning: { id: "Biar saya ganti.", jv: "Mangga kula gantos." },
            tiles: ["Let", "me", "change", "it"],
            answer: "Let me change it",
          },
          {
            type: "translate",
            en: "I am sorry about that.",
            options: [
              { id: "Mohon maaf soal itu.", jv: "Nyuwun pangapunten bab menika." },
              { id: "Terima kasih banyak.", jv: "Matur nuwun sanget." },
              { id: "Silakan tunggu.", jv: "Mangga ngentosi." },
              { id: "Sampai jumpa.", jv: "Sugeng pepanggihan." },
            ],
            answer: 0,
          },
        ]),
        game("u7-g1", "Tebak gambar", "Bedhek gambar", "tebak-gambar", [
          "cup", "bread", "rice", "egg", "money", "box",
        ]),
      ],
    },
    {
      id: "u7b",
      title: { id: "Pesanan & Pengiriman", jv: "Pesenan lan Kiriman" },
      desc: { id: "Memberi tahu status pesanan.", jv: "Ngabari kepriye pesenane." },
      accent: "teal",
      picto: "truck",
      published: true,
      items: [
        lesson("u7b-l1", "Kabar pesanan", "Kabar pesenan", [
          card("Your order is ready.", undefined, "Pesanan Anda sudah siap.", "Pesenanipun sampun siyap.", "Your order is ready, please come.", "Pesanan sudah siap, silakan diambil.", "Pesenanipun sampun siyap, mangga dipun pundhut."),
          card("It takes ten minutes.", undefined, "Perlu waktu sepuluh menit.", "Butuh wektu sepuluh menit.", "It takes ten minutes, please wait.", "Perlu sepuluh menit, mohon tunggu.", "Butuh sepuluh menit, mangga ngentosi."),
          card("Do you want it packed?", undefined, "Mau dibungkus?", "Kersa dibungkus?", "Do you want it packed or eat here?", "Dibungkus atau makan di sini?", "Dibungkus utawa dhahar mriki?"),
          card("We deliver until five.", undefined, "Kami antar sampai jam lima.", "Kula anter ngantos jam gangsal.", "We deliver until five in the afternoon.", "Kami antar sampai jam lima sore.", "Kula anter ngantos jam gangsal sonten."),
        ]),
        quiz("u7b-q1", "Latihan pesanan", "Gladhen pesenan", [
          {
            type: "build",
            meaning: { id: "Pesanan Anda sudah siap.", jv: "Pesenanipun sampun siyap." },
            tiles: ["Your", "order", "is", "ready"],
            answer: "Your order is ready",
          },
          {
            type: "translate",
            en: "Do you want it packed?",
            options: [
              { id: "Mau tambah lagi?", jv: "Kersa nambah malih?" },
              { id: "Mau dibungkus?", jv: "Kersa dibungkus?" },
              { id: "Mau pedas?", jv: "Kersa pedhes?" },
              { id: "Mau bayar sekarang?", jv: "Kersa mbayar sapunika?" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Perlu waktu sepuluh menit.", jv: "Butuh wektu sepuluh menit." },
            tiles: ["It", "takes", "ten", "minutes"],
            answer: "It takes ten minutes",
          },
          { type: "picture", picto: "truck", options: ["box", "truck", "bag", "basket"], answer: "truck" },
        ]),
        game("u7b-g1", "Susun kata pesanan", "Nyusun tembung pesenan", "word-scramble", [
          "order", "ready", "packed", "delivery", "minutes", "truck",
        ]),
      ],
    },
    {
      id: "u7c",
      title: { id: "Jam Buka & Reservasi", jv: "Jam Bukak lan Reservasi" },
      desc: { id: "Menjawab pertanyaan soal waktu.", jv: "Mangsuli pitakon bab wektu." },
      accent: "yellow",
      picto: "calendar",
      published: true,
      items: [
        lesson("u7c-l1", "Kapan buka?", "Kapan bukak?", [
          card("We open at eight.", undefined, "Kami buka jam delapan.", "Kula bukak jam wolu.", "We open at eight every morning.", "Kami buka jam delapan tiap pagi.", "Kula bukak jam wolu saben esuk."),
          card("We are closed on Monday.", undefined, "Kami tutup hari Senin.", "Kula tutup dinten Senin.", "We are closed on Monday, sorry.", "Maaf, kami tutup hari Senin.", "Nyuwun ngapunten, kula tutup dinten Senin."),
          card("Can I book a table?", undefined, "Bisa pesan meja?", "Saged pesen meja?", "Can I book a table for tonight?", "Bisa pesan meja untuk malam ini?", "Saged pesen meja kanggo mangke bengi?"),
          card("For how many people?", undefined, "Untuk berapa orang?", "Kanggo tiyang pinten?", "For how many people, sir?", "Untuk berapa orang, Pak?", "Kanggo tiyang pinten, Pak?"),
        ]),
        quiz("u7c-q1", "Latihan jam buka", "Gladhen jam bukak", [
          {
            type: "build",
            meaning: { id: "Kami buka jam delapan.", jv: "Kula bukak jam wolu." },
            tiles: ["We", "open", "at", "eight"],
            answer: "We open at eight",
          },
          {
            type: "translate",
            en: "For how many people?",
            options: [
              { id: "Berapa harganya?", jv: "Regane pinten?" },
              { id: "Untuk berapa orang?", jv: "Kanggo tiyang pinten?" },
              { id: "Jam berapa?", jv: "Jam pinten?" },
              { id: "Di mana tempatnya?", jv: "Panggonane ngendi?" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Kami tutup hari Senin.", jv: "Kula tutup dinten Senin." },
            tiles: ["We", "are", "closed", "on", "Monday"],
            answer: "We are closed on Monday",
          },
          { type: "picture", picto: "calendar", options: ["clock", "receipt", "calendar", "phone"], answer: "calendar" },
        ]),
        game("u7c-g1", "Cari pasangan waktu", "Golek pasangan wektu", "memory-match", [
          "calendar", "clock", "receipt", "phone", "money", "cup",
        ]),
      ],
    },
  ],
};

const umkmLevel3: Level = {
  id: "u-l3",
  name: { id: "Promosi & Cerita Produk", jv: "Promosi lan Crita Produk" },
  cefr: "A2.1",
  blurb: {
    id: "Menulis caption, bercerita, dan mengobrol dengan turis.",
    jv: "Nulis caption, crita, lan ngobrol karo turis.",
  },
  stages: [
    {
      id: "u8",
      title: { id: "Menulis Caption", jv: "Nulis Caption" },
      desc: { id: "Kalimat pendek yang menjual.", jv: "Ukara cendhak sing payu." },
      accent: "blush",
      picto: "phone",
      published: true,
      items: [
        lesson("u8-l1", "Pola caption", "Pola caption", [
          card("Made in Sardonoharjo.", undefined, "Dibuat di Sardonoharjo.", "Digawe ing Sardonoharjo.", "Made in Sardonoharjo with love.", "Dibuat di Sardonoharjo dengan sepenuh hati.", "Digawe ing Sardonoharjo kanthi ati."),
          card("Order now, limited stock.", undefined, "Pesan sekarang, stok terbatas.", "Pesen saiki, stoke winates.", "Order now, limited stock!", "Pesan sekarang, stok terbatas!", "Pesen saiki, stoke winates!"),
          card("Free delivery in Ngaglik.", undefined, "Gratis antar di Ngaglik.", "Gratis anter ing Ngaglik.", "Free delivery in Ngaglik area.", "Gratis antar area Ngaglik.", "Gratis anter wilayah Ngaglik."),
        ]),
        quiz("u8-q1", "Latihan caption", "Gladhen caption", [
          {
            type: "build",
            meaning: { id: "Dibuat di Sardonoharjo.", jv: "Digawe ing Sardonoharjo." },
            tiles: ["Made", "in", "Sardonoharjo"],
            answer: "Made in Sardonoharjo",
          },
          {
            type: "build",
            meaning: { id: "Pesan sekarang, stok terbatas.", jv: "Pesen saiki, stoke winates." },
            tiles: ["Order", "now", "limited", "stock"],
            answer: "Order now limited stock",
          },
        ]),
        game("u8-g1", "Susun kata promosi", "Nyusun tembung promosi", "word-scramble", [
          "order", "stock", "delivery", "handmade", "village", "quality",
        ]),
      ],
    },
    {
      id: "u9",
      title: { id: "Cerita di Balik Produk", jv: "Crita ing Mburi Produk" },
      desc: { id: "Kenapa produkmu istimewa.", jv: "Kenapa produkmu istimewa." },
      accent: "teal",
      picto: "basket",
      published: true,
      items: [
        lesson("u9-l1", "Bercerita", "Crita", [
          card("My family has made this for years.", undefined, "Keluarga saya membuat ini bertahun-tahun.", "Kulawargaku nggawe iki pirang-pirang taun.", "My family has made this for twenty years.", "Keluarga saya membuatnya dua puluh tahun.", "Kulawargaku nggawe iki rong puluh taun."),
          card("We use local bamboo.", undefined, "Kami pakai bambu lokal.", "Kula ngangge pring lokal.", "We use local bamboo from the village.", "Kami pakai bambu lokal dari kampung.", "Kula ngangge pring lokal saka kampung."),
          card("Every piece is different.", undefined, "Tiap barang berbeda.", "Saben barang beda.", "Every piece is different because it is handmade.", "Tiap barang berbeda karena buatan tangan.", "Saben barang beda amarga gaweyan tangan."),
        ]),
        quiz("u9-q1", "Latihan cerita", "Gladhen crita", [
          {
            type: "build",
            meaning: { id: "Kami pakai bambu lokal.", jv: "Kula ngangge pring lokal." },
            tiles: ["We", "use", "local", "bamboo"],
            answer: "We use local bamboo",
          },
          {
            type: "build",
            meaning: { id: "Tiap barang berbeda.", jv: "Saben barang beda." },
            tiles: ["Every", "piece", "is", "different"],
            answer: "Every piece is different",
          },
        ]),
        game("u9-g1", "Cari pasangan", "Golek pasangan", "memory-match", [
          "basket", "bag", "box", "shirt", "tree", "house",
        ]),
      ],
    },
    {
      id: "u10",
      title: { id: "Berbicara dengan Turis", jv: "Ngobrol karo Turis" },
      desc: { id: "Basa-basi ramah yang bikin diingat.", jv: "Guneman sing sumanak lan kelingan." },
      accent: "mint",
      picto: "camera",
      published: true,
      items: [
        lesson("u10-l1", "Obrolan ringan", "Guneman entheng", [
          card("Where are you from?", undefined, "Anda dari mana?", "Panjenengan saking pundi?", "Where are you from? Australia? Nice!", "Anda dari mana? Australia? Bagus!", "Panjenengan saking pundi? Australia? Sae!"),
          card("Enjoy your stay.", undefined, "Selamat menikmati kunjungannya.", "Sugeng ngraosaken rawuhipun.", "Enjoy your stay in Yogyakarta.", "Selamat menikmati kunjungan di Yogyakarta.", "Sugeng ngraosaken rawuh ing Ngayogyakarta."),
          card("Would you like a photo?", undefined, "Mau difotokan?", "Kersa dipun fotokaken?", "Would you like a photo together?", "Mau foto bersama?", "Kersa foto sesarengan?"),
          card("Have a safe trip.", undefined, "Hati-hati di jalan.", "Ngati-ati ing margi.", "Have a safe trip home!", "Hati-hati di jalan ya!", "Ngati-ati ing margi nggih!"),
        ]),
        quiz("u10-q1", "Latihan obrolan", "Gladhen guneman", [
          {
            type: "build",
            meaning: { id: "Anda dari mana?", jv: "Panjenengan saking pundi?" },
            tiles: ["Where", "are", "you", "from"],
            answer: "Where are you from",
          },
          {
            type: "translate",
            en: "Have a safe trip.",
            options: [
              { id: "Selamat datang.", jv: "Sugeng rawuh." },
              { id: "Hati-hati di jalan.", jv: "Ngati-ati ing margi." },
              { id: "Terima kasih banyak.", jv: "Matur nuwun sanget." },
              { id: "Sampai bertemu lagi.", jv: "Ngantos pinanggih malih." },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Mau difotokan?", jv: "Kersa dipun fotokaken?" },
            tiles: ["Would", "you", "like", "a", "photo"],
            answer: "Would you like a photo",
          },
        ]),
        game("u10-g1", "Tebak gambar turis", "Bedhek gambar turis", "tebak-gambar", [
          "camera", "phone", "bag", "hat", "mountain", "cup",
        ]),
      ],
    },
  ],
};

export const UMKM_LEVELS: Level[] = [
  umkmLevel0,
  umkmLevel1,
  umkmLevel2,
  umkmLevel3,
  ...UMKM_LEVELS_MORE,
];
