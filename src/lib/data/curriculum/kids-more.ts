import { card, game, lesson, quiz, type Level } from "@/lib/data/curriculum/types";

/* ==========================================================================
   KIDS TRACK — the upper belts.
   Levels 5-7 move from naming things to talking about the child: their body,
   how they feel, who they play with, and finally telling a short story.
   ========================================================================== */

const kidsLevel4: Level = {
  id: "k-l4",
  name: { id: "Tubuh dan Rasa", jv: "Awak lan Rasa" },
  cefr: "A2.2",
  blurb: {
    id: "Menyebut anggota tubuh, perasaan, dan apa yang dirasakan saat sakit.",
    jv: "Nyebut peranganing awak, rasa ati, lan apa sing dirasakake nalika lara.",
  },
  stages: [
    {
      id: "k11",
      title: { id: "Anggota Tubuh", jv: "Peranganing Awak" },
      desc: { id: "Dari kepala sampai kaki.", jv: "Saka sirah tekan sikil." },
      accent: "blush",
      picto: "hand",
      published: true,
      items: [
        lesson("k11-l1", "Ini tubuhku", "Iki awakku", [
          card("hand", "hand", "tangan", "tangan", "Wash your hands first.", "Cuci tanganmu dulu.", "Wisuha tanganmu dhisik."),
          card("foot", "foot", "kaki", "sikil", "My foot is dirty.", "Kakiku kotor.", "Sikilku reged."),
          card("eye", "eye", "mata", "mripat", "Close your eyes.", "Tutup matamu.", "Tutupen mripatmu."),
          card("ear", "ear", "telinga", "kuping", "I hear it with my ears.", "Aku mendengar dengan telinga.", "Aku krungu nganggo kuping."),
          card("mouth", "mouth", "mulut", "cangkem", "Open your mouth and say ah.", "Buka mulutmu dan bilang ah.", "Bukaken cangkemmu lan ngucap ah."),
          card("tooth", "tooth", "gigi", "untu", "Brush your teeth every night.", "Sikat gigimu tiap malam.", "Sikatan untumu saben bengi."),
        ]),
        quiz("k11-q1", "Latihan tubuh", "Gladhen awak", [
          { type: "picture", picto: "hand", options: ["foot", "hand", "ear", "eye"], answer: "hand" },
          {
            type: "translate",
            en: "eye",
            options: [
              { id: "telinga", jv: "kuping" },
              { id: "mulut", jv: "cangkem" },
              { id: "mata", jv: "mripat" },
              { id: "gigi", jv: "untu" },
            ],
            answer: 2,
          },
          { type: "listen", en: "foot", options: ["hand", "foot", "mouth", "tooth"], answer: "foot" },
          {
            type: "build",
            meaning: { id: "Cuci tanganmu dulu.", jv: "Wisuha tanganmu dhisik." },
            tiles: ["Wash", "your", "hands", "first"],
            answer: "Wash your hands first",
          },
          { type: "picture", picto: "tooth", options: ["ear", "eye", "tooth", "hand"], answer: "tooth" },
        ]),
        game("k11-g1", "Cari pasangan tubuh", "Golek pasangan awak", "memory-match", [
          "hand", "foot", "eye", "ear", "mouth", "tooth",
        ]),
      ],
    },
    {
      id: "k12",
      title: { id: "Perasaanku", jv: "Rasaning Atiku" },
      desc: { id: "Bilang apa yang sedang kamu rasakan.", jv: "Kandhakna apa sing lagi kokrasakake." },
      accent: "yellow",
      picto: "smile",
      published: true,
      items: [
        lesson("k12-l1", "Hari ini aku...", "Dina iki aku...", [
          card("happy", "smile", "senang", "seneng", "I am happy today.", "Aku senang hari ini.", "Aku seneng dina iki."),
          card("sad", "sad", "sedih", "sedhih", "Do not be sad.", "Jangan sedih.", "Aja sedhih."),
          card("tired", "sleepy", "lelah", "kesel", "I am tired after playing.", "Aku lelah setelah bermain.", "Aku kesel sawise dolanan."),
          card("hungry", undefined, "lapar", "luwe", "I am hungry, is there rice?", "Aku lapar, ada nasi?", "Aku luwe, ana sega?"),
          card("thirsty", undefined, "haus", "ngelak", "I am thirsty, may I drink?", "Aku haus, boleh minum?", "Aku ngelak, kena ngombe?"),
          card("scared", undefined, "takut", "wedi", "I am scared of the dark.", "Aku takut gelap.", "Aku wedi peteng."),
        ]),
        quiz("k12-q1", "Latihan perasaan", "Gladhen rasa", [
          { type: "picture", picto: "smile", options: ["sad", "happy", "tired", "scared"], answer: "happy" },
          {
            type: "translate",
            en: "hungry",
            options: [
              { id: "haus", jv: "ngelak" },
              { id: "lelah", jv: "kesel" },
              { id: "lapar", jv: "luwe" },
              { id: "takut", jv: "wedi" },
            ],
            answer: 2,
          },
          {
            type: "build",
            meaning: { id: "Aku senang hari ini.", jv: "Aku seneng dina iki." },
            tiles: ["I", "am", "happy", "today"],
            answer: "I am happy today",
          },
          {
            type: "build",
            meaning: { id: "Jangan sedih.", jv: "Aja sedhih." },
            tiles: ["Do", "not", "be", "sad"],
            answer: "Do not be sad",
          },
          { type: "picture", picto: "sleepy", options: ["happy", "tired", "sad", "hungry"], answer: "tired" },
        ]),
        game("k12-g1", "Tebak gambar rasa", "Bedhek gambar rasa", "tebak-gambar", [
          "smile", "sad", "sleepy", "heart", "medicine", "thermometer",
        ]),
      ],
    },
    {
      id: "k13",
      title: { id: "Kalau Sedang Sakit", jv: "Yen Lagi Lara" },
      desc: { id: "Memberi tahu orang tua dan guru.", jv: "Ngandhani wong tuwa lan guru." },
      accent: "mint",
      picto: "medicine",
      published: true,
      items: [
        lesson("k13-l1", "Aku tidak enak badan", "Aku ora kepenak awak", [
          card("sick", undefined, "sakit", "lara", "I am sick today.", "Aku sakit hari ini.", "Aku lara dina iki."),
          card("fever", "thermometer", "demam", "mriyang", "He has a fever.", "Dia demam.", "Dheweke mriyang."),
          card("cough", undefined, "batuk", "watuk", "I have a cough.", "Aku batuk.", "Aku watuk."),
          card("medicine", "medicine", "obat", "obat", "Take your medicine.", "Minum obatmu.", "Ngombea obatmu."),
          card("doctor", undefined, "dokter", "dhokter", "Let us go to the doctor.", "Ayo ke dokter.", "Ayo menyang dhokter."),
          card("rest", undefined, "istirahat", "ngaso", "You need to rest.", "Kamu perlu istirahat.", "Kowe kudu ngaso."),
        ]),
        quiz("k13-q1", "Latihan sakit", "Gladhen lara", [
          {
            type: "translate",
            en: "medicine",
            options: [
              { id: "dokter", jv: "dhokter" },
              { id: "obat", jv: "obat" },
              { id: "demam", jv: "mriyang" },
              { id: "istirahat", jv: "ngaso" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Aku sakit hari ini.", jv: "Aku lara dina iki." },
            tiles: ["I", "am", "sick", "today"],
            answer: "I am sick today",
          },
          { type: "picture", picto: "thermometer", options: ["medicine", "thermometer", "bandage", "heart"], answer: "thermometer" },
          {
            type: "build",
            meaning: { id: "Kamu perlu istirahat.", jv: "Kowe kudu ngaso." },
            tiles: ["You", "need", "to", "rest"],
            answer: "You need to rest",
          },
        ]),
        game("k13-g1", "Susun kata sehat", "Nyusun tembung waras", "word-scramble", [
          "sick", "fever", "cough", "medicine", "doctor", "rest", "bandage",
        ]),
      ],
    },
  ],
};

const kidsLevel5: Level = {
  id: "k-l5",
  name: { id: "Bermain dan Berteman", jv: "Dolanan lan Kekancan" },
  cefr: "A2+",
  blurb: {
    id: "Mainan, aturan bermain, dan cara bicara yang baik dengan teman.",
    jv: "Dolanan, aturan dolanan, lan carane guneman sing becik karo kanca.",
  },
  stages: [
    {
      id: "k14",
      title: { id: "Ayo Bermain", jv: "Ayo Dolanan" },
      desc: { id: "Permainan sore di halaman.", jv: "Dolanan sore ing latar." },
      accent: "teal",
      picto: "kite",
      published: true,
      items: [
        lesson("k14-l1", "Mainan kesukaan", "Dolanan sing disenengi", [
          card("kite", "kite", "layang-layang", "layangan", "My kite is flying high.", "Layang-layangku terbang tinggi.", "Layanganku mabur dhuwur."),
          card("bicycle", "bicycle", "sepeda", "pit", "I ride my bicycle to school.", "Aku naik sepeda ke sekolah.", "Aku numpak pit menyang sekolah."),
          card("drum", "drum", "kendang", "kendhang", "He plays the drum.", "Dia memukul kendang.", "Dheweke nabuh kendhang."),
          card("doll", "doll", "boneka", "boneka", "This doll is mine.", "Boneka ini milikku.", "Boneka iki duwekku."),
          card("marbles", "marbles", "kelereng", "nekeran", "We play marbles after school.", "Kami main kelereng pulang sekolah.", "Aku dolanan nekeran mulih sekolah."),
          card("hide and seek", undefined, "petak umpet", "dhelikan", "Let us play hide and seek.", "Ayo main petak umpet.", "Ayo dolanan dhelikan."),
        ]),
        quiz("k14-q1", "Latihan mainan", "Gladhen dolanan", [
          { type: "picture", picto: "kite", options: ["doll", "kite", "drum", "ball"], answer: "kite" },
          { type: "picture", picto: "bicycle", options: ["bicycle", "truck", "marbles", "drum"], answer: "bicycle" },
          {
            type: "translate",
            en: "marbles",
            options: [
              { id: "boneka", jv: "boneka" },
              { id: "kelereng", jv: "nekeran" },
              { id: "layang-layang", jv: "layangan" },
              { id: "sepeda", jv: "pit" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Ayo main petak umpet.", jv: "Ayo dolanan dhelikan." },
            tiles: ["Let", "us", "play", "hide", "and", "seek"],
            answer: "Let us play hide and seek",
          },
        ]),
        game("k14-g1", "Tebak gambar mainan", "Bedhek gambar dolanan", "tebak-gambar", [
          "kite", "bicycle", "drum", "doll", "marbles", "ball",
        ]),
      ],
    },
    {
      id: "k15",
      title: { id: "Berteman yang Baik", jv: "Kekancan sing Becik" },
      desc: { id: "Bergiliran, berbagi, dan minta maaf.", jv: "Gentenan, mbagi, lan njaluk ngapura." },
      accent: "mint",
      picto: "heart",
      published: true,
      items: [
        lesson("k15-l1", "Kata-kata baik", "Tembung becik", [
          card("my friend", undefined, "temanku", "kancaku", "This is my friend, Rara.", "Ini temanku, Rara.", "Iki kancaku, Rara."),
          card("share", undefined, "berbagi", "mbagi", "Let us share the snack.", "Ayo berbagi jajan.", "Ayo mbagi jajan."),
          card("my turn", undefined, "giliranku", "gilirku", "It is my turn now.", "Sekarang giliranku.", "Saiki gilirku."),
          card("sorry", undefined, "maaf", "ngapura", "I am sorry, I did not mean it.", "Maaf, aku tidak sengaja.", "Ngapura, aku ora sengaja."),
          card("help me", undefined, "tolong aku", "tulung aku", "Please help me carry this.", "Tolong bantu aku bawa ini.", "Tulung rewangi aku nggawa iki."),
          card("together", undefined, "bersama", "bareng", "Let us play together.", "Ayo main bersama.", "Ayo dolanan bareng."),
        ]),
        quiz("k15-q1", "Latihan berteman", "Gladhen kekancan", [
          {
            type: "build",
            meaning: { id: "Ayo main bersama.", jv: "Ayo dolanan bareng." },
            tiles: ["Let", "us", "play", "together"],
            answer: "Let us play together",
          },
          {
            type: "translate",
            en: "my turn",
            options: [
              { id: "temanku", jv: "kancaku" },
              { id: "giliranku", jv: "gilirku" },
              { id: "milikku", jv: "duwekku" },
              { id: "rumahku", jv: "omahku" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Maaf, aku tidak sengaja.", jv: "Ngapura, aku ora sengaja." },
            tiles: ["I", "am", "sorry"],
            answer: "I am sorry",
          },
          { type: "picture", picto: "heart", options: ["star", "heart", "smile", "gift"], answer: "heart" },
        ]),
        game("k15-g1", "Susun kata baik", "Nyusun tembung becik", "word-scramble", [
          "friend", "share", "sorry", "please", "help", "together",
        ]),
      ],
    },
    {
      id: "k16",
      title: { id: "Di Luar Rumah", jv: "Ing Njaba Omah" },
      desc: { id: "Tempat yang dilewati tiap hari.", jv: "Panggonan sing diliwati saben dina." },
      accent: "terracotta",
      picto: "bridge",
      published: true,
      items: [
        lesson("k16-l1", "Jalan-jalan sore", "Mlaku-mlaku sore", [
          card("road", "road", "jalan", "dalan", "Be careful on the road.", "Hati-hati di jalan.", "Ngati-ati ing dalan."),
          card("bridge", "bridge", "jembatan", "kreteg", "We cross the bridge.", "Kami menyeberangi jembatan.", "Aku nyabrang kreteg."),
          card("well", "well", "sumur", "sumur", "The well is behind the house.", "Sumurnya di belakang rumah.", "Sumure ana ing mburi omah."),
          card("bench", "bench", "bangku", "dhingklik", "Sit on the bench.", "Duduk di bangku.", "Lungguha ing dhingklik."),
          card("field", "field", "sawah", "sawah", "The field is green.", "Sawahnya hijau.", "Sawahe ijo."),
          card("school", "school", "sekolah", "sekolah", "My school is near the mosque.", "Sekolahku dekat masjid.", "Sekolahku cedhak mesjid."),
        ]),
        quiz("k16-q1", "Latihan tempat", "Gladhen panggonan", [
          { type: "picture", picto: "bridge", options: ["road", "bridge", "well", "school"], answer: "bridge" },
          { type: "listen", en: "well", options: ["bench", "well", "field", "road"], answer: "well" },
          {
            type: "translate",
            en: "field",
            options: [
              { id: "sekolah", jv: "sekolah" },
              { id: "jalan", jv: "dalan" },
              { id: "sawah", jv: "sawah" },
              { id: "jembatan", jv: "kreteg" },
            ],
            answer: 2,
          },
          {
            type: "build",
            meaning: { id: "Hati-hati di jalan.", jv: "Ngati-ati ing dalan." },
            tiles: ["Be", "careful", "on", "the", "road"],
            answer: "Be careful on the road",
          },
        ]),
        game("k16-g1", "Cari pasangan tempat", "Golek pasangan panggonan", "memory-match", [
          "bridge", "road", "well", "bench", "field", "school",
        ]),
      ],
    },
  ],
};

const kidsLevel6: Level = {
  id: "k-l6",
  name: { id: "Cerita Panjang", jv: "Crita Dawa" },
  cefr: "B1",
  blurb: {
    id: "Menceritakan hari besar, cita-cita, dan menyusun cerita utuh.",
    jv: "Nyritakake dina gedhe, gegayuhan, lan nyusun crita wutuh.",
  },
  stages: [
    {
      id: "k17",
      title: { id: "Hari Besar", jv: "Dina Gedhe" },
      desc: { id: "Lebaran, ulang tahun, dan tujuh belasan.", jv: "Riyaya, ulang taun, lan pitulasan." },
      accent: "yellow",
      picto: "gift",
      published: true,
      items: [
        lesson("k17-l1", "Hari yang ditunggu", "Dina sing dienteni", [
          card("holiday", undefined, "hari libur", "dina prei", "Tomorrow is a holiday.", "Besok hari libur.", "Sesuk dina prei."),
          card("birthday", "cake", "ulang tahun", "ulang taun", "Today is my birthday.", "Hari ini ulang tahunku.", "Dina iki ulang taunku."),
          card("gift", "gift", "hadiah", "hadiah", "I got a gift from my aunt.", "Aku dapat hadiah dari bibi.", "Aku oleh hadiah saka bulik."),
          card("Independence Day", undefined, "Hari Kemerdekaan", "Dina Kamardikan", "We have races on Independence Day.", "Kami lomba saat Hari Kemerdekaan.", "Aku lomba nalika Dina Kamardikan."),
          card("visit", undefined, "berkunjung", "sowan", "We visit grandmother every Eid.", "Kami berkunjung ke nenek tiap Lebaran.", "Aku sowan mbah putri saben Riyaya."),
        ]),
        quiz("k17-q1", "Latihan hari besar", "Gladhen dina gedhe", [
          {
            type: "build",
            meaning: { id: "Hari ini ulang tahunku.", jv: "Dina iki ulang taunku." },
            tiles: ["Today", "is", "my", "birthday"],
            answer: "Today is my birthday",
          },
          { type: "picture", picto: "gift", options: ["box", "gift", "cake", "bag"], answer: "gift" },
          {
            type: "translate",
            en: "holiday",
            options: [
              { id: "hari sekolah", jv: "dina sekolah" },
              { id: "hari libur", jv: "dina prei" },
              { id: "hari kerja", jv: "dina kerja" },
              { id: "hari hujan", jv: "dina udan" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Besok hari libur.", jv: "Sesuk dina prei." },
            tiles: ["Tomorrow", "is", "a", "holiday"],
            answer: "Tomorrow is a holiday",
          },
        ]),
        game("k17-g1", "Susun kata perayaan", "Nyusun tembung riyaya", "word-scramble", [
          "holiday", "birthday", "family", "gift", "home", "visit",
        ]),
      ],
    },
    {
      id: "k18",
      title: { id: "Cita-citaku", jv: "Gegayuhanku" },
      desc: { id: "Mau jadi apa kalau besar nanti.", jv: "Arep dadi apa yen wis gedhe." },
      accent: "blush",
      picto: "notebook",
      published: true,
      items: [
        lesson("k18-l1", "Kalau besar nanti", "Yen wis gedhe", [
          card("teacher", undefined, "guru", "guru", "I want to be a teacher.", "Aku ingin jadi guru.", "Aku kepengin dadi guru."),
          card("doctor", undefined, "dokter", "dhokter", "My sister wants to be a doctor.", "Kakakku ingin jadi dokter.", "Mbakyuku kepengin dadi dhokter."),
          card("farmer", "field", "petani", "tani", "My father is a farmer.", "Ayahku petani.", "Bapakku tani."),
          card("driver", "truck", "sopir", "sopir", "He is a truck driver.", "Dia sopir truk.", "Dheweke sopir trek."),
          card("cook", "pot", "juru masak", "tukang masak", "My mother is a good cook.", "Ibuku pandai memasak.", "Ibuku pinter masak."),
        ]),
        quiz("k18-q1", "Latihan cita-cita", "Gladhen gegayuhan", [
          {
            type: "build",
            meaning: { id: "Aku ingin jadi guru.", jv: "Aku kepengin dadi guru." },
            tiles: ["I", "want", "to", "be", "a", "teacher"],
            answer: "I want to be a teacher",
          },
          {
            type: "translate",
            en: "farmer",
            options: [
              { id: "sopir", jv: "sopir" },
              { id: "guru", jv: "guru" },
              { id: "petani", jv: "tani" },
              { id: "dokter", jv: "dhokter" },
            ],
            answer: 2,
          },
          {
            type: "build",
            meaning: { id: "Ayahku petani.", jv: "Bapakku tani." },
            tiles: ["My", "father", "is", "a", "farmer"],
            answer: "My father is a farmer",
          },
          { type: "picture", picto: "truck", options: ["truck", "bicycle", "box", "road"], answer: "truck" },
        ]),
        game("k18-g1", "Tebak gambar pekerjaan", "Bedhek gambar gaweyan", "tebak-gambar", [
          "book", "medicine", "field", "truck", "pot", "camera",
        ]),
      ],
    },
    {
      id: "k19",
      title: { id: "Menyusun Cerita", jv: "Nyusun Crita" },
      desc: { id: "Kata penyambung supaya cerita mengalir.", jv: "Tembung panyambung supaya critane mili." },
      accent: "teal",
      picto: "notebook",
      published: true,
      items: [
        lesson("k19-l1", "Kata penyambung", "Tembung panyambung", [
          card("one day", undefined, "pada suatu hari", "ing sawijining dina", "One day, a cat came to my house.", "Suatu hari, seekor kucing datang ke rumahku.", "Ing sawijining dina, ana kucing teka ing omahku."),
          card("then", undefined, "lalu", "banjur", "Then we gave it some rice.", "Lalu kami beri nasi.", "Banjur diwenehi sega."),
          card("after that", undefined, "setelah itu", "sawise kuwi", "After that, it slept on the chair.", "Setelah itu, dia tidur di kursi.", "Sawise kuwi, dheweke turu ing kursi."),
          card("because", undefined, "karena", "amarga", "I like it because it is friendly.", "Aku suka karena dia jinak.", "Aku seneng amarga dheweke jinak."),
          card("finally", undefined, "akhirnya", "pungkasane", "Finally, we named it Manis.", "Akhirnya, kami menamainya Manis.", "Pungkasane, dijenengake Manis."),
        ]),
        quiz("k19-q1", "Latihan bercerita", "Gladhen crita", [
          {
            type: "translate",
            en: "because",
            options: [
              { id: "lalu", jv: "banjur" },
              { id: "karena", jv: "amarga" },
              { id: "akhirnya", jv: "pungkasane" },
              { id: "setelah itu", jv: "sawise kuwi" },
            ],
            answer: 1,
          },
          {
            type: "build",
            meaning: { id: "Lalu kami beri nasi.", jv: "Banjur diwenehi sega." },
            tiles: ["Then", "we", "gave", "it", "rice"],
            answer: "Then we gave it rice",
          },
          {
            type: "build",
            meaning: { id: "Suatu hari, seekor kucing datang.", jv: "Ing sawijining dina, ana kucing teka." },
            tiles: ["One", "day", "a", "cat", "came"],
            answer: "One day a cat came",
          },
          {
            type: "build",
            meaning: { id: "Akhirnya aku senang.", jv: "Pungkasane aku seneng." },
            tiles: ["Finally", "I", "was", "happy"],
            answer: "Finally I was happy",
          },
        ]),
        game("k19-g1", "Susun kata cerita", "Nyusun tembung crita", "word-scramble", [
          "story", "then", "because", "finally", "happy", "ending",
        ]),
      ],
    },
  ],
};

export const KIDS_LEVELS_MORE: Level[] = [kidsLevel4, kidsLevel5, kidsLevel6];
