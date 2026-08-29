import { PICTO_NAMES, type PictoName } from "@/components/doodles/Pictogram";
import { CURRICULUM, type Bi, type GameSlug } from "@/lib/data/curriculum";
import type { Track } from "@/lib/providers";

export interface GameWord {
  en: string;
  picto?: PictoName;
  meaning: Bi;
}

/**
 * Words used by the mini games that are not taught as vocabulary cards —
 * mostly service-counter language for the UMKM track, which is practised
 * as spelling rather than introduced with a picture.
 */
const SUPPLEMENT: Record<string, Bi> = {
  welcome: { id: "selamat datang", jv: "sugeng rawuh" },
  please: { id: "silakan", jv: "mangga" },
  seat: { id: "tempat duduk", jv: "panggonan lungguh" },
  help: { id: "bantu", jv: "bantu" },
  thank: { id: "terima kasih", jv: "matur nuwun" },
  again: { id: "lagi", jv: "maneh" },
  price: { id: "harga", jv: "rega" },
  change: { id: "kembalian", jv: "susuk" },
  cash: { id: "tunai", jv: "kontan" },
  total: { id: "jumlah", jv: "gunggung" },
  discount: { id: "potongan harga", jv: "potongan rega" },
  spicy: { id: "pedas", jv: "pedhes" },
  sweet: { id: "manis", jv: "legi" },
  fresh: { id: "segar", jv: "seger" },
  menu: { id: "daftar menu", jv: "dhaptar menu" },
  order: { id: "pesan", jv: "pesen" },
  drink: { id: "minuman", jv: "omben-omben" },
  stock: { id: "persediaan", jv: "persediaan" },
  delivery: { id: "pengantaran", jv: "pangiriman" },
  handmade: { id: "buatan tangan", jv: "gaweyan tangan" },
  village: { id: "kampung", jv: "kampung" },
  quality: { id: "kualitas", jv: "kualitas" },

  /* drawing vocabulary that games use before a lesson introduces it */
  rabbit: { id: "kelinci", jv: "trewelu" },
  chicken: { id: "ayam", jv: "pitik" },
  duck: { id: "bebek", jv: "bebek" },
  frog: { id: "katak", jv: "kodhok" },
  elephant: { id: "gajah", jv: "gajah" },
  monkey: { id: "monyet", jv: "kethek" },
  bee: { id: "lebah", jv: "tawon" },
  leaf: { id: "daun", jv: "godhong" },
  river: { id: "sungai", jv: "kali" },
  rainbow: { id: "pelangi", jv: "kluwung" },
  cloud: { id: "awan", jv: "mendhung" },
  table: { id: "meja", jv: "meja" },
  bed: { id: "tempat tidur", jv: "peturon" },
  door: { id: "pintu", jv: "lawang" },
  window: { id: "jendela", jv: "cendhela" },
  lamp: { id: "lampu", jv: "lampu" },
  spoon: { id: "sendok", jv: "sendhok" },
  plate: { id: "piring", jv: "piring" },
  bottle: { id: "botol", jv: "botol" },
  shoes: { id: "sepatu", jv: "sepatu" },
  hat: { id: "topi", jv: "kupluk" },
  pencil: { id: "pensil", jv: "potlot" },
  backpack: { id: "tas ransel", jv: "tas gendhong" },
  milk: { id: "susu", jv: "susu" },
  noodle: { id: "mi", jv: "mi" },
  cake: { id: "kue", jv: "jajan" },
  chili: { id: "cabai", jv: "lombok" },
  receipt: { id: "struk", jv: "struk" },
  truck: { id: "truk", jv: "trek" },
  camera: { id: "kamera", jv: "kamera" },
  calendar: { id: "kalender", jv: "kalendher" },
  scale: { id: "timbangan", jv: "timbangan" },
  wifi: { id: "wifi", jv: "wifi" },
  umbrella: { id: "payung", jv: "payung" },
  scissors: { id: "gunting", jv: "gunting" },
  mountain: { id: "gunung", jv: "gunung" },

  /* body, health and feelings */
  hand: { id: "tangan", jv: "tangan" },
  foot: { id: "kaki", jv: "sikil" },
  eye: { id: "mata", jv: "mripat" },
  ear: { id: "telinga", jv: "kuping" },
  mouth: { id: "mulut", jv: "cangkem" },
  tooth: { id: "gigi", jv: "untu" },
  heart: { id: "hati", jv: "ati" },
  medicine: { id: "obat", jv: "obat" },
  thermometer: { id: "termometer", jv: "termometer" },
  bandage: { id: "plester", jv: "plester" },
  sick: { id: "sakit", jv: "lara" },
  fever: { id: "demam", jv: "mriyang" },
  cough: { id: "batuk", jv: "watuk" },
  doctor: { id: "dokter", jv: "dhokter" },
  rest: { id: "istirahat", jv: "ngaso" },
  smile: { id: "senyum", jv: "esem" },
  sad: { id: "sedih", jv: "sedhih" },
  sleepy: { id: "mengantuk", jv: "ngantuk" },
  happy: { id: "senang", jv: "seneng" },

  /* play and friends */
  kite: { id: "layang-layang", jv: "layangan" },
  bicycle: { id: "sepeda", jv: "pit" },
  drum: { id: "kendang", jv: "kendhang" },
  doll: { id: "boneka", jv: "boneka" },
  marbles: { id: "kelereng", jv: "nekeran" },
  friend: { id: "teman", jv: "kanca" },
  share: { id: "berbagi", jv: "mbagi" },
  sorry: { id: "maaf", jv: "ngapura" },
  together: { id: "bersama", jv: "bareng" },

  /* places */
  bridge: { id: "jembatan", jv: "kreteg" },
  road: { id: "jalan", jv: "dalan" },
  well: { id: "sumur", jv: "sumur" },
  bench: { id: "bangku", jv: "dhingklik" },
  school: { id: "sekolah", jv: "sekolah" },
  mosque: { id: "masjid", jv: "mesjid" },
  stall: { id: "warung", jv: "warung" },
  field: { id: "sawah", jv: "sawah" },

  /* celebrations and stories */
  holiday: { id: "hari libur", jv: "dina prei" },
  birthday: { id: "ulang tahun", jv: "ulang taun" },
  family: { id: "keluarga", jv: "kulawarga" },
  home: { id: "rumah", jv: "omah" },
  visit: { id: "berkunjung", jv: "sowan" },
  story: { id: "cerita", jv: "crita" },
  then: { id: "lalu", jv: "banjur" },
  because: { id: "karena", jv: "amarga" },
  finally: { id: "akhirnya", jv: "pungkasane" },
  ending: { id: "akhir cerita", jv: "pungkasaning crita" },

  /* craft materials and processes */
  bamboo: { id: "bambu", jv: "pring" },
  wood: { id: "kayu", jv: "kayu" },
  cloth: { id: "kain", jv: "kain" },
  needle: { id: "jarum", jv: "dom" },
  pot: { id: "kendi", jv: "kendhi" },
  weave: { id: "menganyam", jv: "nganyam" },
  sew: { id: "menjahit", jv: "njahit" },
  carve: { id: "mengukir", jv: "ngukir" },
  dye: { id: "mewarnai", jv: "nyelup" },
  dry: { id: "menjemur", jv: "mepe" },

  /* running the shop */
  chart: { id: "grafik", jv: "grafik" },
  calculator: { id: "kalkulator", jv: "kalkulator" },
  notebook: { id: "buku catatan", jv: "buku cathetan" },
  tag: { id: "label harga", jv: "label rega" },
  gift: { id: "hadiah", jv: "hadiah" },
  envelope: { id: "amplop", jv: "amplop" },
  wallet: { id: "dompet", jv: "dompet" },
  supplier: { id: "pemasok", jv: "pemasok" },
  deliver: { id: "mengantar", jv: "nganter" },
  empty: { id: "kosong", jv: "kothong" },
  refill: { id: "isi ulang", jv: "isi maneh" },
  shift: { id: "giliran kerja", jv: "gilir kerja" },
  tomorrow: { id: "besok", jv: "sesuk" },
  early: { id: "lebih awal", jv: "luwih esuk" },
  staff: { id: "karyawan", jv: "karyawan" },
  schedule: { id: "jadwal", jv: "jadwal" },
  partner: { id: "mitra", jv: "mitra" },
  wholesale: { id: "grosir", jv: "grosir" },
  minimum: { id: "paling sedikit", jv: "paling sithik" },
  sample: { id: "contoh barang", jv: "conto barang" },
  deal: { id: "kesepakatan", jv: "sarujuk" },
  profit: { id: "untung", jv: "bathi" },

  money: { id: "uang", jv: "dhuwit" },
  phone: { id: "telepon", jv: "telpon" },
  ready: { id: "siap", jv: "siyap" },
  packed: { id: "dibungkus", jv: "dibungkus" },
  minutes: { id: "menit", jv: "menit" },
  available: { id: "tersedia", jv: "cumepak" },
  open: { id: "buka", jv: "bukak" },
  closed: { id: "tutup", jv: "tutup" },
  people: { id: "orang", jv: "wong" },
  map: { id: "peta", jv: "peta" },
  left: { id: "kiri", jv: "ngiwa" },
  right: { id: "kanan", jv: "nengen" },
  near: { id: "dekat", jv: "cedhak" },
  straight: { id: "lurus", jv: "lurus" },
};

/** Built once from the curriculum so game words and lesson words never drift. */
const FROM_CARDS = (() => {
  const map = new Map<string, GameWord>();
  for (const track of ["kids", "umkm"] as Track[]) {
    for (const level of CURRICULUM[track]) {
      for (const stage of level.stages) {
        for (const item of stage.items) {
          for (const c of item.cards ?? []) {
            const key = c.en.toLowerCase();
            if (!map.has(key) && /^[a-z]+$/.test(key)) {
              map.set(key, { en: c.en, picto: c.picto, meaning: c.meaning });
            }
          }
        }
      }
    }
  }
  return map;
})();

/** Kept in sync with the drawing set automatically. */
const PICTO_SET = new Set<PictoName>(PICTO_NAMES);

export function lookupWord(en: string): GameWord {
  const key = en.toLowerCase();
  const fromCard = FROM_CARDS.get(key);
  if (fromCard) return fromCard;
  return {
    en: key,
    picto: PICTO_SET.has(key as PictoName) ? (key as PictoName) : undefined,
    meaning: SUPPLEMENT[key] ?? { id: key, jv: key },
  };
}

/** Fallback pools when a game is opened straight from the games hub. */
export const DEFAULT_POOLS: Record<GameSlug, Record<Track, string[]>> = {
  "word-scramble": {
    kids: [
      "cat", "dog", "sun", "tree", "rice", "book", "ball", "star", "leaf", "cake",
      "duck", "frog", "hand", "foot", "kite", "friend", "story", "holiday", "school", "medicine",
    ],
    umkm: [
      "price", "change", "cash", "order", "fresh", "menu", "stock", "quality", "receipt", "delivery",
      "truck", "camera", "weave", "carve", "partner", "sample", "profit", "schedule", "supplier", "bamboo",
    ],
  },
  "memory-match": {
    kids: [
      "cat", "sun", "tree", "book", "apple", "ball", "duck", "rabbit", "leaf", "cake",
      "shoes", "pencil", "hand", "eye", "kite", "bicycle", "bridge", "well", "school", "heart",
    ],
    umkm: [
      "bag", "money", "phone", "box", "basket", "shirt", "receipt", "truck", "camera", "scale",
      "calendar", "bottle", "bamboo", "wood", "cloth", "pot", "wallet", "notebook", "tag", "chart",
    ],
  },
  "tebak-gambar": {
    kids: [
      "cat", "dog", "bird", "fish", "sun", "moon", "tree", "flower", "house", "book",
      "rabbit", "duck", "frog", "bee", "leaf", "rainbow", "cake", "milk", "shoes", "hat",
      "hand", "foot", "eye", "ear", "kite", "bicycle", "drum", "doll", "bridge", "school",
    ],
    umkm: [
      "bag", "shirt", "basket", "box", "money", "phone", "cup", "bread", "rice", "egg",
      "receipt", "truck", "camera", "calendar", "scale", "wifi", "bottle", "noodle", "chili", "plate",
      "bamboo", "wood", "cloth", "needle", "pot", "wallet", "notebook", "tag", "envelope", "chart",
    ],
  },
};

export const GAME_META: Record<
  GameSlug,
  { title: Bi; desc: Bi; accent: "yellow" | "blush" | "teal"; picto: PictoName }
> = {
  "word-scramble": {
    title: { id: "Susun Kata", jv: "Nyusun Tembung" },
    desc: {
      id: "Huruf berantakan, susun jadi kata yang benar.",
      jv: "Aksarane mawut, susunen dadi tembung sing bener.",
    },
    accent: "yellow",
    picto: "scissors",
  },
  "memory-match": {
    title: { id: "Cari Pasangan", jv: "Golek Pasangan" },
    desc: {
      id: "Cocokkan gambar dengan kata bahasa Inggrisnya.",
      jv: "Jodhokna gambar karo tembung Inggrise.",
    },
    accent: "blush",
    picto: "box",
  },
  "tebak-gambar": {
    title: { id: "Tebak Gambar", jv: "Bedhek Gambar" },
    desc: {
      id: "Lihat gambarnya, pilih kata yang tepat.",
      jv: "Delengen gambare, pilihen tembung sing pas.",
    },
    accent: "teal",
    picto: "flower",
  },
};
