import { card, game, lesson, quiz, type Level } from "@/lib/data/curriculum/types";
import { KIDS_LEVELS_MORE } from "@/lib/data/curriculum/kids-more";

const kidsLevel0: Level = {
  id: "k-l0",
  name: { id: "Kata Pertama", jv: "Tembung Kapisan" },
  cefr: "Pre-A1",
  blurb: {
    id: "Mengenal hewan dan alam di sekitar kampung lewat gambar.",
    jv: "Ngenal kewan lan alam ing sakubenge kampung lumantar gambar.",
  },
  stages: [
    {
      id: "k1",
      title: { id: "Hewan di Sekitar", jv: "Kewan ing Sakubenge" },
      desc: { id: "Enam hewan yang sering kamu lihat.", jv: "Nem kewan sing kerep kokdeleng." },
      accent: "mint",
      picto: "cat",
      published: true,
      items: [
        lesson("k1-l1", "Kenalan dulu", "Kenalan dhisik", [
          card("cat", "cat", "kucing", "kucing", "The cat is sleeping.", "Kucing itu sedang tidur.", "Kucinge lagi turu."),
          card("dog", "dog", "anjing", "asu", "My dog is small.", "Anjingku kecil.", "Asuku cilik."),
          card("bird", "bird", "burung", "manuk", "A bird can fly.", "Burung bisa terbang.", "Manuk bisa mabur."),
          card("fish", "fish", "ikan", "iwak", "The fish is in the water.", "Ikan itu ada di air.", "Iwake ana ing banyu."),
          card("cow", "cow", "sapi", "sapi", "The cow eats grass.", "Sapi makan rumput.", "Sapine mangan suket."),
          card("butterfly", "butterfly", "kupu-kupu", "kupu", "The butterfly is on the flower.", "Kupu-kupu itu di atas bunga.", "Kupune ana ing kembang."),
        ]),
        quiz("k1-q1", "Latihan hewan", "Gladhen kewan", [
          { type: "picture", picto: "cat", options: ["dog", "cat", "cow", "fish"], answer: "cat" },
          {
            type: "translate",
            en: "bird",
            options: [
              { id: "ikan", jv: "iwak" },
              { id: "burung", jv: "manuk" },
              { id: "sapi", jv: "sapi" },
              { id: "kucing", jv: "kucing" },
            ],
            answer: 1,
          },
          { type: "listen", en: "fish", options: ["cat", "fish", "bird", "cow"], answer: "fish" },
          { type: "picture", picto: "butterfly", options: ["bird", "butterfly", "fish", "dog"], answer: "butterfly" },
          {
            type: "build",
            meaning: { id: "Anjing itu kecil.", jv: "Asune cilik." },
            tiles: ["The", "dog", "is", "small"],
            answer: "The dog is small",
          },
        ]),
        game("k1-g1", "Susun nama hewan", "Nyusun jeneng kewan", "word-scramble", [
          "cat", "dog", "bird", "fish", "cow", "butterfly",
        ]),
      ],
    },
    {
      id: "k1b",
      title: { id: "Hewan Lain", jv: "Kewan Liyane" },
      desc: { id: "Yang ada di kandang, sawah, dan kebun.", jv: "Sing ana ing kandhang, sawah, lan kebon." },
      accent: "yellow",
      picto: "rabbit",
      published: true,
      items: [
        lesson("k1b-l1", "Teman berbulu", "Kanca sing wulunen", [
          card("rabbit", "rabbit", "kelinci", "trewelu", "The rabbit eats carrots.", "Kelinci makan wortel.", "Trewelune mangan wortel."),
          card("chicken", "chicken", "ayam", "pitik", "The chicken is in the yard.", "Ayamnya ada di halaman.", "Pitike ana ing latar."),
          card("duck", "duck", "bebek", "bebek", "The duck can swim.", "Bebek bisa berenang.", "Bebeke bisa nglangi."),
          card("frog", "frog", "katak", "kodhok", "The frog jumps high.", "Katak melompat tinggi.", "Kodhoke mancal dhuwur."),
          card("bee", "bee", "lebah", "tawon", "The bee likes flowers.", "Lebah suka bunga.", "Tawone seneng kembang."),
          card("monkey", "monkey", "monyet", "kethek", "The monkey is on the tree.", "Monyet itu di atas pohon.", "Ketheke ana ing wit."),
        ]),
        quiz("k1b-q1", "Latihan hewan lain", "Gladhen kewan liyane", [
          { type: "picture", picto: "rabbit", options: ["cat", "rabbit", "monkey", "frog"], answer: "rabbit" },
          {
            type: "translate",
            en: "chicken",
            options: [
              { id: "bebek", jv: "bebek" },
              { id: "kelinci", jv: "trewelu" },
              { id: "ayam", jv: "pitik" },
              { id: "lebah", jv: "tawon" },
            ],
            answer: 2,
          },
          { type: "listen", en: "duck", options: ["chicken", "duck", "bee", "frog"], answer: "duck" },
          { type: "picture", picto: "monkey", options: ["monkey", "cow", "rabbit", "bee"], answer: "monkey" },
          {
            type: "build",
            meaning: { id: "Bebek bisa berenang.", jv: "Bebeke bisa nglangi." },
            tiles: ["The", "duck", "can", "swim"],
            answer: "The duck can swim",
          },
        ]),
        game("k1b-g1", "Cari pasangan hewan", "Golek pasangan kewan", "memory-match", [
          "rabbit", "chicken", "duck", "frog", "bee", "monkey", "elephant",
        ]),
      ],
    },
    {
      id: "k2",
      title: { id: "Alam Sekitar", jv: "Alam Sakubenge" },
      desc: { id: "Langit, pohon, dan cuaca.", jv: "Langit, wit, lan cuaca." },
      accent: "teal",
      picto: "sun",
      published: true,
      items: [
        lesson("k2-l1", "Di luar rumah", "Ing njaba omah", [
          card("sun", "sun", "matahari", "srengenge", "The sun is hot today.", "Matahari panas hari ini.", "Srengengene panas dina iki."),
          card("moon", "moon", "bulan", "rembulan", "The moon is bright.", "Bulannya terang.", "Rembulane padhang."),
          card("star", "star", "bintang", "lintang", "I see many stars.", "Aku melihat banyak bintang.", "Aku weruh akeh lintang."),
          card("tree", "tree", "pohon", "wit", "The tree is very tall.", "Pohonnya sangat tinggi.", "Wite dhuwur banget."),
          card("flower", "flower", "bunga", "kembang", "This flower is yellow.", "Bunga ini kuning.", "Kembang iki kuning."),
          card("rain", "rain", "hujan", "udan", "It is raining outside.", "Di luar sedang hujan.", "Ing njaba lagi udan."),
        ]),
        quiz("k2-q1", "Latihan alam", "Gladhen alam", [
          { type: "picture", picto: "tree", options: ["flower", "tree", "star", "cloud"], answer: "tree" },
          {
            type: "translate",
            en: "rain",
            options: [
              { id: "hujan", jv: "udan" },
              { id: "awan", jv: "mendhung" },
              { id: "bulan", jv: "rembulan" },
              { id: "gunung", jv: "gunung" },
            ],
            answer: 0,
          },
          { type: "listen", en: "moon", options: ["sun", "star", "moon", "cloud"], answer: "moon" },
          {
            type: "build",
            meaning: { id: "Matahari itu panas.", jv: "Srengengene panas." },
            tiles: ["The", "sun", "is", "hot"],
            answer: "The sun is hot",
          },
          { type: "picture", picto: "flower", options: ["tree", "star", "flower", "rain"], answer: "flower" },
        ]),
        game("k2-g1", "Cari pasangan alam", "Golek pasangan alam", "memory-match", [
          "sun", "moon", "star", "tree", "flower", "rain",
        ]),
      ],
    },
    {
      id: "k2b",
      title: { id: "Pemandangan Kampung", jv: "Pemandangan Kampung" },
      desc: { id: "Yang terlihat dari halaman rumah.", jv: "Sing katon saka latar omah." },
      accent: "blush",
      picto: "mountain",
      published: true,
      items: [
        lesson("k2b-l1", "Lihat ke sekeliling", "Ndeleng sakubenge", [
          card("cloud", "cloud", "awan", "mendhung", "The cloud is white.", "Awannya putih.", "Mendhunge putih."),
          card("rainbow", "rainbow", "pelangi", "kluwung", "Look, a rainbow!", "Lihat, ada pelangi!", "Delengen, ana kluwung!"),
          card("leaf", "leaf", "daun", "godhong", "The leaf is green.", "Daunnya hijau.", "Godhonge ijo."),
          card("river", "river", "sungai", "kali", "We play near the river.", "Kami bermain di dekat sungai.", "Aku dolanan cedhak kali."),
          card("mountain", "mountain", "gunung", "gunung", "The mountain is far away.", "Gunungnya jauh.", "Gununge adoh."),
        ]),
        quiz("k2b-q1", "Latihan pemandangan", "Gladhen pemandangan", [
          { type: "picture", picto: "rainbow", options: ["cloud", "rainbow", "river", "leaf"], answer: "rainbow" },
          {
            type: "translate",
            en: "river",
            options: [
              { id: "gunung", jv: "gunung" },
              { id: "daun", jv: "godhong" },
              { id: "sungai", jv: "kali" },
              { id: "awan", jv: "mendhung" },
            ],
            answer: 2,
          },
          { type: "listen", en: "leaf", options: ["cloud", "leaf", "mountain", "river"], answer: "leaf" },
          {
            type: "build",
            meaning: { id: "Gunungnya jauh.", jv: "Gununge adoh." },
            tiles: ["The", "mountain", "is", "far"],
            answer: "The mountain is far",
          },
        ]),
        game("k2b-g1", "Tebak pemandangan", "Bedhek pemandangan", "tebak-gambar", [
          "cloud", "rainbow", "leaf", "river", "mountain", "tree",
        ]),
      ],
    },
  ],
};

const kidsLevel1: Level = {
  id: "k-l1",
  name: { id: "Dunia Sekitarku", jv: "Donyaku Sakubenge" },
  cefr: "A1.1",
  blurb: {
    id: "Benda di rumah dan makanan sehari-hari.",
    jv: "Barang ing omah lan panganan saben dina.",
  },
  stages: [
    {
      id: "k3",
      title: { id: "Barang di Rumah", jv: "Barang ing Omah" },
      desc: { id: "Benda yang kamu pakai tiap hari.", jv: "Barang sing kokanggo saben dina." },
      accent: "blush",
      picto: "house",
      published: true,
      items: [
        lesson("k3-l1", "Isi rumahku", "Isine omahku", [
          card("house", "house", "rumah", "omah", "This is my house.", "Ini rumahku.", "Iki omahku."),
          card("book", "book", "buku", "buku", "I read a book.", "Aku membaca buku.", "Aku maca buku."),
          card("ball", "ball", "bola", "bal", "Let us play ball.", "Ayo main bola.", "Ayo dolanan bal."),
          card("chair", "chair", "kursi", "kursi", "Sit on the chair.", "Duduklah di kursi.", "Lungguha ing kursi."),
          card("key", "key", "kunci", "kunci", "Where is the key?", "Di mana kuncinya?", "Kuncine ana ngendi?"),
          card("clock", "clock", "jam", "jam", "The clock is on the wall.", "Jamnya ada di dinding.", "Jame ana ing tembok."),
        ]),
        quiz("k3-q1", "Latihan benda", "Gladhen barang", [
          { type: "picture", picto: "book", options: ["ball", "book", "key", "chair"], answer: "book" },
          { type: "listen", en: "chair", options: ["house", "chair", "clock", "ball"], answer: "chair" },
          {
            type: "translate",
            en: "key",
            options: [
              { id: "jam", jv: "jam" },
              { id: "buku", jv: "buku" },
              { id: "kunci", jv: "kunci" },
              { id: "kursi", jv: "kursi" },
            ],
            answer: 2,
          },
          {
            type: "build",
            meaning: { id: "Ini rumahku.", jv: "Iki omahku." },
            tiles: ["This", "is", "my", "house"],
            answer: "This is my house",
          },
          { type: "picture", picto: "clock", options: ["clock", "key", "ball", "book"], answer: "clock" },
        ]),
        game("k3-g1", "Tebak gambar rumah", "Bedhek gambar omah", "tebak-gambar", [
          "house", "book", "ball", "chair", "key", "clock",
        ]),
      ],
    },
    {
      id: "k3b",
      title: { id: "Isi Kamarku", jv: "Isine Kamarku" },
      desc: { id: "Tempat tidur, meja, dan lampu.", jv: "Peturon, meja, lan lampu." },
      accent: "mint",
      picto: "bed",
      published: true,
      items: [
        lesson("k3b-l1", "Di dalam kamar", "Ing njero kamar", [
          card("table", "table", "meja", "meja", "The book is on the table.", "Bukunya di atas meja.", "Bukune ana ing dhuwur meja."),
          card("bed", "bed", "tempat tidur", "peturon", "I sleep on my bed.", "Aku tidur di tempat tidurku.", "Aku turu ing peturonku."),
          card("door", "door", "pintu", "lawang", "Please close the door.", "Tolong tutup pintunya.", "Tulung tutup lawange."),
          card("window", "window", "jendela", "cendhela", "Open the window, please.", "Tolong buka jendelanya.", "Tulung bukak cendhelane."),
          card("lamp", "lamp", "lampu", "lampu", "Turn on the lamp.", "Nyalakan lampunya.", "Uripna lampune."),
        ]),
        quiz("k3b-q1", "Latihan kamar", "Gladhen kamar", [
          { type: "picture", picto: "bed", options: ["table", "chair", "bed", "door"], answer: "bed" },
          {
            type: "translate",
            en: "window",
            options: [
              { id: "pintu", jv: "lawang" },
              { id: "jendela", jv: "cendhela" },
              { id: "lampu", jv: "lampu" },
              { id: "meja", jv: "meja" },
            ],
            answer: 1,
          },
          { type: "listen", en: "lamp", options: ["door", "window", "lamp", "table"], answer: "lamp" },
          {
            type: "build",
            meaning: { id: "Tolong tutup pintunya.", jv: "Tulung tutup lawange." },
            tiles: ["Please", "close", "the", "door"],
            answer: "Please close the door",
          },
        ]),
        game("k3b-g1", "Susun nama barang", "Nyusun jeneng barang", "word-scramble", [
          "table", "bed", "door", "window", "lamp", "chair",
        ]),
      ],
    },
    {
      id: "k4",
      title: { id: "Makanan Kesukaan", jv: "Panganan Sing Disenengi" },
      desc: { id: "Sarapan, jajan, dan minum.", jv: "Sarapan, jajan, lan ngombe." },
      accent: "yellow",
      picto: "apple",
      published: true,
      items: [
        lesson("k4-l1", "Di meja makan", "Ing meja dhahar", [
          card("rice", "rice", "nasi", "sega", "I eat rice every day.", "Aku makan nasi setiap hari.", "Aku mangan sega saben dina."),
          card("bread", "bread", "roti", "roti", "The bread is fresh.", "Rotinya masih baru.", "Rotine isih anyar."),
          card("apple", "apple", "apel", "apel", "I like red apples.", "Aku suka apel merah.", "Aku seneng apel abang."),
          card("banana", "banana", "pisang", "gedhang", "The banana is sweet.", "Pisangnya manis.", "Gedhange legi."),
          card("egg", "egg", "telur", "endhog", "One egg, please.", "Satu telur, ya.", "Endhog siji, ya."),
          card("cup", "cup", "cangkir", "cangkir", "A cup of tea.", "Secangkir teh.", "Sacangkir teh."),
        ]),
        quiz("k4-q1", "Latihan makanan", "Gladhen panganan", [
          { type: "picture", picto: "banana", options: ["apple", "bread", "banana", "egg"], answer: "banana" },
          {
            type: "translate",
            en: "rice",
            options: [
              { id: "roti", jv: "roti" },
              { id: "nasi", jv: "sega" },
              { id: "telur", jv: "endhog" },
              { id: "apel", jv: "apel" },
            ],
            answer: 1,
          },
          { type: "listen", en: "egg", options: ["bread", "cup", "egg", "rice"], answer: "egg" },
          {
            type: "build",
            meaning: { id: "Aku suka pisang.", jv: "Aku seneng gedhang." },
            tiles: ["I", "like", "bananas"],
            answer: "I like bananas",
          },
          { type: "picture", picto: "cup", options: ["cup", "egg", "rice", "bread"], answer: "cup" },
        ]),
        game("k4-g1", "Susun nama makanan", "Nyusun jeneng panganan", "word-scramble", [
          "rice", "bread", "apple", "banana", "egg", "cup",
        ]),
      ],
    },
    {
      id: "k4b",
      title: { id: "Minum & Jajan", jv: "Ngombe lan Jajan" },
      desc: { id: "Yang dibeli di warung dekat rumah.", jv: "Sing dituku ing warung cedhak omah." },
      accent: "teal",
      picto: "cake",
      published: true,
      items: [
        lesson("k4b-l1", "Jajan sore", "Jajan sore", [
          card("milk", "milk", "susu", "susu", "I drink milk in the morning.", "Aku minum susu di pagi hari.", "Aku ngombe susu wayah esuk."),
          card("noodle", "noodle", "mi", "mi", "The noodle is hot.", "Minya masih panas.", "Mine isih panas."),
          card("cake", "cake", "kue", "jajan", "The cake is for my birthday.", "Kuenya untuk ulang tahunku.", "Jajane kanggo ulang taunku."),
          card("chili", "chili", "cabai", "lombok", "Not too much chili, please.", "Jangan terlalu banyak cabai, ya.", "Aja kakehan lombok, ya."),
          card("bottle", "bottle", "botol", "botol", "Bring your own bottle.", "Bawa botolmu sendiri.", "Nggawa botolmu dhewe."),
          card("plate", "plate", "piring", "piring", "Put it on the plate.", "Taruh di piring.", "Selehna ing piring."),
        ]),
        quiz("k4b-q1", "Latihan jajan", "Gladhen jajan", [
          { type: "picture", picto: "cake", options: ["bread", "cake", "milk", "plate"], answer: "cake" },
          {
            type: "translate",
            en: "chili",
            options: [
              { id: "gula", jv: "gula" },
              { id: "garam", jv: "uyah" },
              { id: "cabai", jv: "lombok" },
              { id: "mi", jv: "mi" },
            ],
            answer: 2,
          },
          { type: "listen", en: "milk", options: ["bottle", "milk", "plate", "noodle"], answer: "milk" },
          {
            type: "build",
            meaning: { id: "Minya masih panas.", jv: "Mine isih panas." },
            tiles: ["The", "noodle", "is", "hot"],
            answer: "The noodle is hot",
          },
          { type: "picture", picto: "bottle", options: ["cup", "plate", "bottle", "milk"], answer: "bottle" },
        ]),
        game("k4b-g1", "Cari pasangan jajan", "Golek pasangan jajan", "memory-match", [
          "milk", "noodle", "cake", "chili", "bottle", "plate", "spoon",
        ]),
      ],
    },
  ],
};

const kidsLevel2: Level = {
  id: "k-l2",
  name: { id: "Kalimat Pendek", jv: "Ukara Cendhak" },
  cefr: "A1.2",
  blurb: {
    id: "Menyusun kalimat sederhana untuk bercerita tentang diri sendiri.",
    jv: "Nyusun ukara prasaja kanggo crita bab awake dhewe.",
  },
  stages: [
    {
      id: "k5",
      title: { id: "Aku dan Keluargaku", jv: "Aku lan Kulawargaku" },
      desc: { id: "Memperkenalkan diri dan keluarga.", jv: "Ngenalake awake dhewe lan kulawarga." },
      accent: "mint",
      picto: "cow",
      published: true,
      items: [
        lesson("k5-l1", "Perkenalan", "Tetepungan", [
          card("my name is", undefined, "namaku adalah", "jenengku yaiku", "My name is Rara.", "Namaku Rara.", "Jenengku Rara."),
          card("I am seven", undefined, "aku tujuh tahun", "aku umur pitung taun", "I am seven years old.", "Aku tujuh tahun.", "Aku umur pitung taun."),
          card("mother", undefined, "ibu", "ibu", "This is my mother.", "Ini ibuku.", "Iki ibuku."),
          card("father", undefined, "ayah", "bapak", "My father works in the field.", "Ayahku bekerja di sawah.", "Bapakku nyambut gawe ing sawah."),
          card("sister", undefined, "kakak/adik perempuan", "mbakyu/adhi wadon", "I have one sister.", "Aku punya satu saudara perempuan.", "Aku duwe sedulur wadon siji."),
        ]),
        quiz("k5-q1", "Latihan perkenalan", "Gladhen tetepungan", [
          {
            type: "build",
            meaning: { id: "Namaku Rara.", jv: "Jenengku Rara." },
            tiles: ["My", "name", "is", "Rara"],
            answer: "My name is Rara",
          },
          {
            type: "translate",
            en: "father",
            options: [
              { id: "ibu", jv: "ibu" },
              { id: "ayah", jv: "bapak" },
              { id: "kakak", jv: "kangmas" },
              { id: "nenek", jv: "mbah putri" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Aku tujuh tahun.", jv: "Aku umur pitung taun." },
            tiles: ["I", "am", "seven", "years", "old"],
            answer: "I am seven years old",
          },
        ]),
        game("k5-g1", "Cari pasangan", "Golek pasangan", "memory-match", [
          "house", "book", "cat", "tree", "cup", "ball",
        ]),
      ],
    },
    {
      id: "k6",
      title: { id: "Warna dan Angka", jv: "Warna lan Angka" },
      desc: { id: "Menghitung dan menyebut warna.", jv: "Ngitung lan nyebut warna." },
      accent: "teal",
      picto: "star",
      published: true,
      items: [
        lesson("k6-l1", "Satu sampai sepuluh", "Siji tekan sepuluh", [
          card("one, two, three", undefined, "satu, dua, tiga", "siji, loro, telu", "I have three books.", "Aku punya tiga buku.", "Aku duwe buku telu."),
          card("red", undefined, "merah", "abang", "The apple is red.", "Apelnya merah.", "Apele abang."),
          card("yellow", undefined, "kuning", "kuning", "The sun is yellow.", "Mataharinya kuning.", "Srengengene kuning."),
          card("green", undefined, "hijau", "ijo", "The tree is green.", "Pohonnya hijau.", "Wite ijo."),
          card("blue", undefined, "biru", "biru", "The sky is blue.", "Langitnya biru.", "Langite biru."),
        ]),
        quiz("k6-q1", "Latihan warna", "Gladhen warna", [
          {
            type: "translate",
            en: "green",
            options: [
              { id: "merah", jv: "abang" },
              { id: "biru", jv: "biru" },
              { id: "hijau", jv: "ijo" },
              { id: "kuning", jv: "kuning" },
            ],
            answer: 2,
          },
          {
            type: "build",
            meaning: { id: "Apelnya merah.", jv: "Apele abang." },
            tiles: ["The", "apple", "is", "red"],
            answer: "The apple is red",
          },
          { type: "picture", picto: "star", options: ["moon", "star", "sun", "flower"], answer: "star" },
        ]),
        game("k6-g1", "Tebak gambar", "Bedhek gambar", "tebak-gambar", [
          "sun", "tree", "flower", "fish", "bird", "rain",
        ]),
      ],
    },
    {
      id: "k7",
      title: { id: "Di Sekolah", jv: "Ing Sekolah" },
      desc: { id: "Kata-kata di kelas dan sapaan guru.", jv: "Tembung ing kelas lan sapaan guru." },
      accent: "blush",
      picto: "book",
      published: true,
      items: [
        lesson("k7-l1", "Sapaan di kelas", "Sapaan ing kelas", [
          card("good morning", undefined, "selamat pagi", "sugeng enjing", "Good morning, teacher!", "Selamat pagi, Bu Guru!", "Sugeng enjing, Bu Guru!"),
          card("thank you", undefined, "terima kasih", "matur nuwun", "Thank you very much.", "Terima kasih banyak.", "Matur nuwun sanget."),
          card("may I ask", undefined, "boleh saya bertanya", "kepareng nyuwun pirsa", "May I ask a question?", "Boleh saya bertanya?", "Kepareng nyuwun pirsa?"),
          card("I do not know", undefined, "aku tidak tahu", "aku ora ngerti", "I do not know the answer.", "Aku tidak tahu jawabannya.", "Aku ora ngerti wangsulane."),
        ]),
        quiz("k7-q1", "Latihan sapaan", "Gladhen sapaan", [
          {
            type: "build",
            meaning: { id: "Selamat pagi, Bu Guru.", jv: "Sugeng enjing, Bu Guru." },
            tiles: ["Good", "morning", "teacher"],
            answer: "Good morning teacher",
          },
          {
            type: "translate",
            en: "thank you",
            options: [
              { id: "maaf", jv: "nyuwun ngapura" },
              { id: "terima kasih", jv: "matur nuwun" },
              { id: "selamat pagi", jv: "sugeng enjing" },
              { id: "sampai jumpa", jv: "sugeng pepanggihan" },
            ],
            answer: 1,
          },
        ]),
        game("k7-g1", "Susun kata kelas", "Nyusun tembung kelas", "word-scramble", [
          "book", "chair", "clock", "key", "ball", "house",
        ]),
      ],
    },
    {
      id: "k7b",
      title: { id: "Pakaian & Bawaan", jv: "Sandhangan lan Gawan" },
      desc: { id: "Yang dipakai dan dibawa ke sekolah.", jv: "Sing dienggo lan digawa menyang sekolah." },
      accent: "terracotta",
      picto: "shirt",
      published: true,
      items: [
        lesson("k7b-l1", "Siap berangkat", "Siyap mangkat", [
          card("shirt", "shirt", "baju", "klambi", "My shirt is white.", "Bajuku putih.", "Klambiku putih."),
          card("shoes", "shoes", "sepatu", "sepatu", "Where are my shoes?", "Di mana sepatuku?", "Sepatuku ana ngendi?"),
          card("hat", "hat", "topi", "kupluk", "Wear a hat, it is sunny.", "Pakai topi, panas.", "Nganggoa kupluk, panas."),
          card("backpack", "backpack", "tas ransel", "tas gendhong", "My backpack is heavy.", "Tas ranselku berat.", "Tas gendhongku abot."),
          card("pencil", "pencil", "pensil", "potlot", "I need a pencil.", "Aku butuh pensil.", "Aku butuh potlot."),
          card("umbrella", "umbrella", "payung", "payung", "Take an umbrella, it will rain.", "Bawa payung, nanti hujan.", "Nggawaa payung, mengko udan."),
        ]),
        quiz("k7b-q1", "Latihan pakaian", "Gladhen sandhangan", [
          { type: "picture", picto: "shoes", options: ["hat", "shirt", "shoes", "backpack"], answer: "shoes" },
          {
            type: "translate",
            en: "umbrella",
            options: [
              { id: "topi", jv: "kupluk" },
              { id: "payung", jv: "payung" },
              { id: "tas", jv: "tas" },
              { id: "pensil", jv: "potlot" },
            ],
            answer: 1,
          },
          { type: "listen", en: "backpack", options: ["shirt", "hat", "backpack", "pencil"], answer: "backpack" },
          {
            type: "build",
            meaning: { id: "Bajuku putih.", jv: "Klambiku putih." },
            tiles: ["My", "shirt", "is", "white"],
            answer: "My shirt is white",
          },
        ]),
        game("k7b-g1", "Tebak gambar pakaian", "Bedhek gambar sandhangan", "tebak-gambar", [
          "shirt", "shoes", "hat", "backpack", "pencil", "umbrella",
        ]),
      ],
    },
  ],
};

const kidsLevel3: Level = {
  id: "k-l3",
  name: { id: "Bercerita", jv: "Crita" },
  cefr: "A2.1",
  blurb: {
    id: "Menceritakan kegiatan sehari-hari dalam beberapa kalimat.",
    jv: "Nyritakake kegiatan saben dina nganggo pirang-pirang ukara.",
  },
  stages: [
    {
      id: "k8",
      title: { id: "Kegiatan Harianku", jv: "Kegiatanku Saben Dina" },
      desc: { id: "Dari bangun tidur sampai tidur lagi.", jv: "Saka tangi turu tekan turu maneh." },
      accent: "terracotta",
      picto: "clock",
      published: true,
      items: [
        lesson("k8-l1", "Pagi sampai malam", "Esuk tekan bengi", [
          card("I wake up", undefined, "aku bangun", "aku tangi", "I wake up at five.", "Aku bangun jam lima.", "Aku tangi jam lima."),
          card("I go to school", "school", "aku pergi ke sekolah", "aku menyang sekolah", "I go to school at seven.", "Aku ke sekolah jam tujuh.", "Aku menyang sekolah jam pitu."),
          card("I play outside", undefined, "aku bermain di luar", "aku dolanan ing njaba", "I play outside in the afternoon.", "Aku bermain di luar sore hari.", "Aku dolanan ing njaba wayah sore."),
          card("I help my mother", undefined, "aku membantu ibu", "aku ngrewangi ibu", "I help my mother in the evening.", "Aku membantu ibu di sore hari.", "Aku ngrewangi ibu wayah sore."),
        ]),
        quiz("k8-q1", "Latihan cerita", "Gladhen crita", [
          {
            type: "build",
            meaning: { id: "Aku bangun jam lima.", jv: "Aku tangi jam lima." },
            tiles: ["I", "wake", "up", "at", "five"],
            answer: "I wake up at five",
          },
          {
            type: "build",
            meaning: { id: "Aku pergi ke sekolah.", jv: "Aku menyang sekolah." },
            tiles: ["I", "go", "to", "school"],
            answer: "I go to school",
          },
          {
            type: "build",
            meaning: { id: "Aku membantu ibu.", jv: "Aku ngrewangi ibu." },
            tiles: ["I", "help", "my", "mother"],
            answer: "I help my mother",
          },
        ]),
        game("k8-g1", "Cari pasangan", "Golek pasangan", "memory-match", [
          "clock", "book", "ball", "rice", "bag", "shirt",
        ]),
      ],
    },
    {
      id: "k9",
      title: { id: "Kampungku", jv: "Kampungku" },
      desc: { id: "Bercerita tentang Sardonoharjo.", jv: "Crita bab Sardonoharjo." },
      accent: "mint",
      picto: "mountain",
      published: true,
      items: [
        lesson("k9-l1", "Tempat di kampung", "Panggonan ing kampung", [
          card("village", undefined, "desa/kampung", "desa/kampung", "My village is quiet.", "Kampungku tenang.", "Kampungku tentrem."),
          card("field", "field", "sawah", "sawah", "There is a field behind my house.", "Ada sawah di belakang rumahku.", "Ana sawah ing mburi omahku."),
          card("mosque", "mosque", "masjid", "mesjid", "The mosque is near the market.", "Masjidnya dekat pasar.", "Mesjide cedhak pasar."),
          card("market", "stall", "pasar", "pasar", "We go to the market on Sunday.", "Kami ke pasar hari Minggu.", "Aku menyang pasar dina Minggu."),
        ]),
        quiz("k9-q1", "Latihan kampung", "Gladhen kampung", [
          {
            type: "build",
            meaning: { id: "Kampungku tenang.", jv: "Kampungku tentrem." },
            tiles: ["My", "village", "is", "quiet"],
            answer: "My village is quiet",
          },
          { type: "picture", picto: "mountain", options: ["cloud", "mountain", "tree", "house"], answer: "mountain" },
          {
            type: "translate",
            en: "market",
            options: [
              { id: "sekolah", jv: "sekolah" },
              { id: "masjid", jv: "mesjid" },
              { id: "pasar", jv: "pasar" },
              { id: "sawah", jv: "sawah" },
            ],
            answer: 2,
          },
        ]),
        game("k9-g1", "Tebak gambar", "Bedhek gambar", "tebak-gambar", [
          "mountain", "house", "tree", "rain", "cow", "bird",
        ]),
      ],
    },
    {
      id: "k10",
      title: { id: "Cerita Liburan", jv: "Crita Liburan" },
      desc: { id: "Menceritakan yang sudah terjadi.", jv: "Nyritakake sing wis kelakon." },
      accent: "blush",
      picto: "camera",
      published: true,
      items: [
        lesson("k10-l1", "Liburan kemarin", "Liburan wingi", [
          card("last holiday", undefined, "liburan kemarin", "liburan wingi", "Last holiday I went to Kaliurang.", "Liburan kemarin aku ke Kaliurang.", "Liburan wingi aku menyang Kaliurang."),
          card("I went to", undefined, "aku pergi ke", "aku menyang", "I went to my grandmother's house.", "Aku pergi ke rumah nenek.", "Aku menyang omahe mbah putri."),
          card("it was fun", undefined, "itu menyenangkan", "kuwi nyenengake", "It was fun and I was happy.", "Itu menyenangkan dan aku senang.", "Kuwi nyenengake lan aku seneng."),
          card("I took a photo", undefined, "aku memotret", "aku motret", "I took a photo of the mountain.", "Aku memotret gunungnya.", "Aku motret gununge."),
        ]),
        quiz("k10-q1", "Latihan liburan", "Gladhen liburan", [
          {
            type: "build",
            meaning: { id: "Aku pergi ke rumah nenek.", jv: "Aku menyang omahe mbah putri." },
            tiles: ["I", "went", "to", "grandmother's", "house"],
            answer: "I went to grandmother's house",
          },
          {
            type: "build",
            meaning: { id: "Itu menyenangkan.", jv: "Kuwi nyenengake." },
            tiles: ["It", "was", "fun"],
            answer: "It was fun",
          },
          { type: "picture", picto: "camera", options: ["phone", "camera", "box", "clock"], answer: "camera" },
        ]),
        game("k10-g1", "Susun kata liburan", "Nyusun tembung liburan", "word-scramble", [
          "camera", "mountain", "river", "rainbow", "shoes", "hat",
        ]),
      ],
    },
  ],
};

export const KIDS_LEVELS: Level[] = [
  kidsLevel0,
  kidsLevel1,
  kidsLevel2,
  kidsLevel3,
  ...KIDS_LEVELS_MORE,
];
