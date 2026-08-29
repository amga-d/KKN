/**
 * Hand-drawn monoline pictograms.
 *
 * The platform has no photography and no emoji — every picture a learner sees
 * in a lesson, a memory-match card or a guess-the-picture round comes from
 * here. Drawn on a 64x64 grid with a single 2.4px round stroke so they read
 * like ballpoint sketches in a notebook and stay legible at 40px on a phone.
 */

export type PictoName =
  /* animals */
  | "cat" | "dog" | "bird" | "fish" | "butterfly" | "cow"
  | "rabbit" | "chicken" | "duck" | "frog" | "elephant" | "monkey" | "bee"
  /* nature + weather */
  | "tree" | "flower" | "sun" | "moon" | "star" | "cloud" | "mountain" | "rain"
  | "leaf" | "river" | "rainbow"
  /* home + school */
  | "house" | "book" | "ball" | "chair" | "key" | "umbrella" | "clock" | "shirt"
  | "table" | "bed" | "door" | "window" | "lamp" | "spoon" | "plate" | "bottle"
  | "shoes" | "hat" | "pencil" | "backpack"
  /* food */
  | "apple" | "banana" | "rice" | "bread" | "cup" | "egg"
  | "milk" | "noodle" | "cake" | "chili"
  /* trade + tools */
  | "bag" | "money" | "phone" | "box" | "basket" | "scissors"
  | "receipt" | "truck" | "camera" | "calendar" | "scale" | "wifi"
  /* body + health */
  | "hand" | "foot" | "eye" | "ear" | "mouth" | "tooth" | "heart"
  | "medicine" | "thermometer" | "bandage"
  /* feelings */
  | "smile" | "sad" | "sleepy"
  /* play */
  | "kite" | "bicycle" | "drum" | "doll" | "marbles"
  /* places */
  | "bridge" | "road" | "well" | "bench" | "school" | "mosque" | "stall" | "field"
  /* craft materials */
  | "bamboo" | "wood" | "cloth" | "needle" | "pot"
  /* business */
  | "chart" | "calculator" | "notebook" | "tag" | "gift" | "envelope" | "wallet";

const P: Record<PictoName, React.ReactNode> = {
  /* ---------------- animals ---------------- */
  cat: (
    <>
      <path d="M20 24 16 13l10 6" />
      <path d="M44 24 48 13l-10 6" />
      <path d="M32 18c9 0 15 7 15 16s-6 16-15 16-15-7-15-16 6-16 15-16Z" />
      <path d="M26 32v2M38 32v2" />
      <path d="M32 39l-2 2h4l-2-2Z" />
      <path d="M12 36h9M12 42h9M43 36h9M43 42h9" />
    </>
  ),
  dog: (
    <>
      <path d="M18 20c-4-2-7 1-6 6l2 9" />
      <path d="M46 20c4-2 7 1 6 6l-2 9" />
      <path d="M32 16c9 0 14 7 14 15 0 10-6 17-14 17s-14-7-14-17c0-8 5-15 14-15Z" />
      <path d="M26 31v2M38 31v2" />
      <ellipse cx="32" cy="40" rx="3.5" ry="2.6" />
      <path d="M32 43v3" />
    </>
  ),
  bird: (
    <>
      <path d="M40 22c8 0 13 6 13 13 0 9-8 15-17 15-10 0-18-6-18-14 0-6 4-10 8-12" />
      <path d="M26 24l-14 3 12 6" />
      <path d="M45 27h.5" />
      <path d="M53 33l8-3-8-3" />
      <path d="M30 50l-2 8M40 50l2 8" />
    </>
  ),
  fish: (
    <>
      <path d="M40 32c0 9-8 15-16 15S10 41 10 32s6-15 14-15 16 6 16 15Z" />
      <path d="M40 32l14-10v20L40 32Z" />
      <path d="M18 28h.5" />
      <path d="M26 22c2 6 2 14 0 20" />
    </>
  ),
  butterfly: (
    <>
      <path d="M32 20v26" />
      <path d="M32 24c-4-9-18-11-20-2-2 8 8 12 20 10" />
      <path d="M32 24c4-9 18-11 20-2 2 8-8 12-20 10" />
      <path d="M32 34c-4 8-14 12-17 5-2-6 7-9 17-7" />
      <path d="M32 34c4 8 14 12 17 5 2-6-7-9-17-7" />
      <path d="M32 20l-4-7M32 20l4-7" />
    </>
  ),
  cow: (
    <>
      <path d="M16 26c-5-1-7-6-4-9 3-2 7 1 8 5" />
      <path d="M48 26c5-1 7-6 4-9-3-2-7 1-8 5" />
      <path d="M32 18c9 0 15 6 15 14 0 9-7 16-15 16s-15-7-15-16c0-8 6-14 15-14Z" />
      <ellipse cx="32" cy="41" rx="9" ry="6" />
      <path d="M29 40v1.5M35 40v1.5" />
      <path d="M26 29v2M38 29v2" />
    </>
  ),
  rabbit: (
    <>
      <path d="M25 26c-4-11-4-20 0-20s6 9 4 19" />
      <path d="M39 26c4-11 4-20 0-20s-6 9-4 19" />
      <path d="M32 24c9 0 15 7 15 15s-6 15-15 15-15-7-15-15 6-15 15-15Z" />
      <path d="M27 35v2M37 35v2" />
      <path d="M32 42l-2 2h4l-2-2Z" />
      <path d="M20 41h8M36 41h8" />
    </>
  ),
  chicken: (
    <>
      <ellipse cx="28" cy="40" rx="17" ry="13" />
      <circle cx="45" cy="22" r="8" />
      <path d="M53 22l8 3-8 3" />
      <path d="M41 15c0-4 2-6 4-4 1-4 5-4 5 0 3-2 5 1 4 4" />
      <path d="M43 27h.5" />
      <path d="M22 53v6M32 53v6" />
      <path d="M14 36c4-4 8-4 12 0" />
    </>
  ),
  duck: (
    <>
      <path d="M12 42c0-9 8-14 18-14h10v6c0 8-7 14-16 14-7 0-12-3-12-6Z" />
      <circle cx="42" cy="20" r="8" />
      <path d="M50 20h10l-4 5h-6" />
      <path d="M40 17h.5" />
      <path d="M6 52c5-3 8 3 13 0s8 3 13 0 8 3 13 0 8 3 13 0" />
    </>
  ),
  frog: (
    <>
      <path d="M12 44c0-11 9-18 20-18s20 7 20 18c0 6-4 10-10 10H22c-6 0-10-4-10-10Z" />
      <circle cx="22" cy="22" r="7" />
      <circle cx="42" cy="22" r="7" />
      <path d="M22 22h.5M42 22h.5" />
      <path d="M26 44c4 4 8 4 12 0" />
      <path d="M12 48l-6 8h10M52 48l6 8H48" />
    </>
  ),
  elephant: (
    <>
      <path d="M22 20c11 0 18 8 18 18v16H24V40" />
      <path d="M22 20c-8 0-14 6-14 14 0 8 5 12 10 13" />
      <path d="M40 38c4 6 4 12 0 16-3 3-8 2-8-3" />
      <path d="M16 30h.5" />
      <path d="M40 54h-6M18 47v7" />
    </>
  ),
  monkey: (
    <>
      <circle cx="14" cy="30" r="7" />
      <circle cx="50" cy="30" r="7" />
      <path d="M32 12c11 0 18 8 18 19s-7 19-18 19-18-8-18-19 7-19 18-19Z" />
      <ellipse cx="32" cy="38" rx="11" ry="9" />
      <path d="M26 27v2M38 27v2" />
      <path d="M29 36h.5M35 36h.5" />
      <path d="M27 42c3 3 7 3 10 0" />
    </>
  ),
  bee: (
    <>
      <ellipse cx="32" cy="38" rx="12" ry="16" />
      <path d="M21 32h22M20 40h24M23 48h18" />
      <path d="M24 24c-8-8-18-6-18 0s10 10 18 4" />
      <path d="M40 24c8-8 18-6 18 0s-10 10-18 4" />
      <path d="M28 22l-4-8M36 22l4-8" />
      <path d="M32 54v6" />
    </>
  ),

  /* ---------------- nature + weather ---------------- */
  tree: (
    <>
      <path d="M32 58V36" />
      <path d="M32 40l-8-7M32 46l8-7" />
      <path d="M32 8c9 0 16 7 16 15 0 9-7 15-16 15s-16-6-16-15c0-8 7-15 16-15Z" />
    </>
  ),
  flower: (
    <>
      <circle cx="32" cy="24" r="5" />
      <circle cx="32" cy="12" r="6" />
      <circle cx="43" cy="20" r="6" />
      <circle cx="39" cy="33" r="6" />
      <circle cx="25" cy="33" r="6" />
      <circle cx="21" cy="20" r="6" />
      <path d="M32 39v19" />
      <path d="M32 48c6 0 9-3 10-8-6-1-9 3-10 8Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="32" cy="32" r="12" />
      <path d="M32 8v7M32 49v7M8 32h7M49 32h7M15 15l5 5M44 44l5 5M49 15l-5 5M20 44l-5 5" />
    </>
  ),
  moon: (
    <>
      <path d="M42 10a24 24 0 1 0 12 30A20 20 0 0 1 42 10Z" />
      <path d="M20 20h.5M26 46h.5" />
    </>
  ),
  star: (
    <>
      <path d="M32 8l7.6 15.6 17 2.5-12.3 12 2.9 17-15.2-8-15.2 8 2.9-17-12.3-12 17-2.5L32 8Z" />
    </>
  ),
  cloud: (
    <>
      <path d="M20 46a10 10 0 0 1-1-20 14 14 0 0 1 26-3 9 9 0 0 1 1 23H20Z" />
    </>
  ),
  mountain: (
    <>
      <path d="M4 50l16-28 10 16 7-11 23 23H4Z" />
      <path d="M14 34l6-3 5 4" />
      <circle cx="46" cy="16" r="5" />
    </>
  ),
  rain: (
    <>
      <path d="M20 36a9 9 0 0 1-1-18 13 13 0 0 1 24-3 8 8 0 0 1 1 21H20Z" />
      <path d="M22 44l-3 8M32 44l-3 8M42 44l-3 8" />
    </>
  ),
  leaf: (
    <>
      <path d="M32 58C12 46 12 22 34 6c18 16 16 40-2 52Z" />
      <path d="M33 58V16" />
      <path d="M33 30l-10-6M33 40l10-8M33 48l-9-6" />
    </>
  ),
  river: (
    <>
      <path d="M6 8c12 10 4 18 4 26 0 8-6 14-2 22" />
      <path d="M40 8c-8 10 0 18 0 26 0 8 8 14 4 22" />
      <path d="M18 22c4 3 8 3 12 0M16 36c4 3 8 3 12 0M20 48c4 3 8 3 12 0" />
      <path d="M52 20c4 6 4 12 0 18" />
    </>
  ),
  rainbow: (
    <>
      <path d="M8 48a24 24 0 0 1 48 0" />
      <path d="M16 48a16 16 0 0 1 32 0" />
      <path d="M24 48a8 8 0 0 1 16 0" />
      <path d="M6 54h12M46 54h12" />
    </>
  ),

  /* ---------------- home + school ---------------- */
  house: (
    <>
      <path d="M8 30 32 10l24 20" />
      <path d="M14 28v26h36V28" />
      <path d="M26 54V38h12v16" />
      <path d="M44 16h6v8" />
    </>
  ),
  book: (
    <>
      <path d="M32 18c-5-4-12-6-22-5v34c10-1 17 1 22 5 5-4 12-6 22-5V13c-10-1-17 1-22 5Z" />
      <path d="M32 18v34" />
    </>
  ),
  ball: (
    <>
      <circle cx="32" cy="32" r="22" />
      <path d="M32 10c-8 8-8 36 0 44M32 10c8 8 8 36 0 44" />
      <path d="M11 24h42M11 40h42" />
    </>
  ),
  chair: (
    <>
      <path d="M18 34V10h28v24" />
      <path d="M14 34h36" />
      <path d="M18 34v20M46 34v20" />
      <path d="M18 20h28" />
    </>
  ),
  key: (
    <>
      <circle cx="20" cy="26" r="11" />
      <path d="M28 34l22 22" />
      <path d="M42 48l6-6M48 54l6-6" />
    </>
  ),
  umbrella: (
    <>
      <path d="M4 34a28 28 0 0 1 56 0Z" />
      <path d="M32 34v18a6 6 0 0 0 12 0" />
      <path d="M32 6v-2" />
    </>
  ),
  clock: (
    <>
      <circle cx="32" cy="34" r="22" />
      <path d="M32 20v14l10 6" />
      <path d="M22 10l-8 6M42 10l8 6" />
    </>
  ),
  shirt: (
    <>
      <path d="M24 10 12 18l6 10 6-4v26h20V24l6 4 6-10-12-8Z" />
      <path d="M24 10a8 8 0 0 0 16 0" />
    </>
  ),
  table: (
    <>
      <path d="M6 26h52" />
      <path d="M12 26v28M52 26v28" />
      <path d="M12 34h40" />
      <path d="M6 20h52v6H6z" />
    </>
  ),
  bed: (
    <>
      <path d="M8 46V22" />
      <path d="M8 32h20v-8a4 4 0 0 1 4-4h20a8 8 0 0 1 8 8v18" />
      <path d="M8 40h52" />
      <path d="M8 46v8M60 46v8" />
      <path d="M14 26h10" />
    </>
  ),
  door: (
    <>
      <path d="M14 56V10a2 2 0 0 1 2-2h32a2 2 0 0 1 2 2v46" />
      <path d="M8 56h48" />
      <path d="M20 16h24v22H20z" />
      <circle cx="42" cy="46" r="2.5" />
    </>
  ),
  window: (
    <>
      <rect x="10" y="10" width="44" height="38" rx="3" />
      <path d="M32 10v38M10 29h44" />
      <path d="M6 48h52" />
      <path d="M20 54v4M44 54v4" />
    </>
  ),
  lamp: (
    <>
      <path d="M18 30 26 12h12l8 18z" />
      <path d="M32 30v16" />
      <path d="M22 52h20l-4-6H26z" />
      <path d="M10 22H4M54 22h6M14 10l-4-4M50 10l4-4" />
    </>
  ),
  spoon: (
    <>
      <ellipse cx="24" cy="20" rx="11" ry="14" />
      <path d="M28 32c4 6 6 12 6 24" />
      <path d="M34 56h-8" />
    </>
  ),
  plate: (
    <>
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="15" />
      <path d="M22 22c3-3 6-4 9-4" />
    </>
  ),
  bottle: (
    <>
      <path d="M26 6h12v8l6 10v34a2 2 0 0 1-2 2H22a2 2 0 0 1-2-2V24l6-10z" />
      <path d="M20 32h24" />
      <path d="M26 14h12" />
    </>
  ),
  shoes: (
    <>
      <path d="M6 46V26h10l6 8 16 4c8 2 20 4 20 8v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" />
      <path d="M16 26v10M28 36l4-6" />
      <path d="M6 40h52" />
    </>
  ),
  hat: (
    <>
      <path d="M14 40V28a18 18 0 0 1 36 0v12" />
      <path d="M6 40h52a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8Z" />
      <path d="M32 12v-4" />
      <path d="M14 32c8 4 28 4 36 0" />
    </>
  ),
  pencil: (
    <>
      <path d="M8 56l4-14L44 10l10 10-32 32z" />
      <path d="M38 16l10 10" />
      <path d="M12 42l10 10" />
      <path d="M8 56l8-3" />
    </>
  ),
  backpack: (
    <>
      <path d="M12 56V28a14 14 0 0 1 14-14h12a14 14 0 0 1 14 14v28z" />
      <path d="M24 14v-4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4" />
      <path d="M22 36h20v12H22z" />
      <path d="M12 32h40" />
    </>
  ),

  /* ---------------- food ---------------- */
  apple: (
    <>
      <path d="M32 20c-4-4-14-4-17 5-3 10 4 26 11 27 3 .5 4-1 6-1s3 1.5 6 1c7-1 14-17 11-27-3-9-13-9-17-5Z" />
      <path d="M32 20v-8" />
      <path d="M32 14c4-6 10-6 12-4-1 5-7 7-12 4Z" />
    </>
  ),
  banana: (
    <>
      <path d="M12 22c0 20 12 32 30 32 8 0 12-4 12-7 0-2-2-3-5-3-14 0-25-10-25-24 0-3-1-5-4-5s-8 2-8 7Z" />
      <path d="M14 18l3-6" />
    </>
  ),
  rice: (
    <>
      <path d="M8 32h48c0 12-11 20-24 20S8 44 8 32Z" />
      <path d="M18 32c2-8 7-12 14-12s12 4 14 12" />
      <path d="M26 12c1 4 1 6 0 9M36 10c1 5 1 7 0 10" />
      <path d="M6 56h52" />
    </>
  ),
  bread: (
    <>
      <path d="M10 30c0-8 9-14 22-14s22 6 22 14c0 3-3 5-6 5v17H16V35c-3 0-6-2-6-5Z" />
      <path d="M22 24c2-2 5-2 7 0M35 24c2-2 5-2 7 0" />
    </>
  ),
  cup: (
    <>
      <path d="M14 24h34v16c0 8-6 14-17 14s-17-6-17-14V24Z" />
      <path d="M48 28h6a6 6 0 0 1 0 12h-6" />
      <path d="M24 16c-2-3 0-5 0-8M34 16c-2-3 0-5 0-8" />
      <path d="M10 58h44" />
    </>
  ),
  egg: (
    <>
      <path d="M32 8c10 0 18 16 18 28 0 11-8 18-18 18s-18-7-18-18C14 24 22 8 32 8Z" />
      <path d="M24 40c0 5 3 8 8 8" />
    </>
  ),
  milk: (
    <>
      <path d="M18 24h28v34H18z" />
      <path d="M18 24l6-12h16l6 12" />
      <path d="M24 12v12M40 12v12" />
      <path d="M24 38h16v12H24z" />
    </>
  ),
  noodle: (
    <>
      <path d="M8 32h48c0 13-11 22-24 22S8 45 8 32Z" />
      <path d="M18 32c2-6 6-9 10-9M28 32c1-8 6-12 12-12M38 32c1-5 4-8 8-9" />
      <path d="M42 8 26 26M50 12 34 30" />
      <path d="M6 56h52" />
    </>
  ),
  cake: (
    <>
      <path d="M12 54V38c0-4 4-6 20-6s20 2 20 6v16z" />
      <path d="M12 44c6 4 12 0 20 0s14 4 20 0" />
      <path d="M32 32V20" />
      <path d="M32 20c-3-4 0-6 0-8 2 3 5 4 3 8" />
      <path d="M8 54h48" />
    </>
  ),
  chili: (
    <>
      <path d="M44 14c-2 22-14 36-28 40-6 2-10-2-8-8 4-12 18-22 30-24" />
      <path d="M44 14c0-6 4-8 8-8" />
      <path d="M40 12c4-4 10-4 12 0-4 4-9 4-12 0Z" />
    </>
  ),

  /* ---------------- trade + tools ---------------- */
  bag: (
    <>
      <path d="M12 22h40l-4 34H16L12 22Z" />
      <path d="M23 26v-8a9 9 0 0 1 18 0v8" />
    </>
  ),
  money: (
    <>
      <rect x="6" y="18" width="52" height="28" rx="3" />
      <circle cx="32" cy="32" r="8" />
      <path d="M14 26h3M47 38h3" />
    </>
  ),
  phone: (
    <>
      <rect x="18" y="6" width="28" height="52" rx="5" />
      <path d="M28 12h8" />
      <path d="M28 50h8" />
    </>
  ),
  box: (
    <>
      <path d="M8 22 32 10l24 12v22L32 56 8 44V22Z" />
      <path d="M8 22l24 12 24-12M32 34v22" />
    </>
  ),
  basket: (
    <>
      <path d="M6 24h52l-6 28H12L6 24Z" />
      <path d="M20 24 30 8M44 24 34 8" />
      <path d="M22 32v14M32 32v14M42 32v14" />
    </>
  ),
  scissors: (
    <>
      <circle cx="16" cy="48" r="7" />
      <circle cx="48" cy="48" r="7" />
      <path d="M21 43 46 10M43 43 18 10" />
    </>
  ),
  receipt: (
    <>
      <path d="M14 6h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" />
      <path d="M22 18h20M22 28h20M22 38h12" />
    </>
  ),
  truck: (
    <>
      <path d="M4 16h30v26H4z" />
      <path d="M34 24h12l10 10v8H34z" />
      <circle cx="18" cy="48" r="6" />
      <circle cx="46" cy="48" r="6" />
      <path d="M4 42h8M24 42h16" />
    </>
  ),
  camera: (
    <>
      <path d="M6 20h12l4-6h20l4 6h12v30H6z" />
      <circle cx="32" cy="34" r="10" />
      <path d="M50 26h.5" />
    </>
  ),
  calendar: (
    <>
      <rect x="8" y="14" width="48" height="42" rx="3" />
      <path d="M8 26h48" />
      <path d="M20 8v10M44 8v10" />
      <path d="M20 36h.5M32 36h.5M44 36h.5M20 46h.5M32 46h.5" />
    </>
  ),
  scale: (
    <>
      <path d="M32 10v40" />
      <path d="M12 20h40" />
      <path d="M22 50h20" />
      <path d="M12 20 4 38a8 8 0 0 0 16 0z" />
      <path d="M52 20l8 18a8 8 0 0 1-16 0z" />
      <circle cx="32" cy="14" r="3" />
    </>
  ),
  wifi: (
    <>
      <path d="M6 24a38 38 0 0 1 52 0" />
      <path d="M16 34a24 24 0 0 1 32 0" />
      <path d="M25 44a11 11 0 0 1 14 0" />
      <path d="M32 54h.5" />
    </>
  ),

  /* ---------------- body + health ---------------- */
  hand: (
    <>
      <path d="M22 30V14a4 4 0 0 1 8 0v14" />
      <path d="M30 28V10a4 4 0 0 1 8 0v18" />
      <path d="M38 28V15a4 4 0 0 1 8 0v19" />
      <path d="M46 34v-7a4 4 0 0 1 8 0v17c0 10-8 18-18 18h-5c-7 0-11-5-15-11l-6-10a4 4 0 0 1 6-5l8 7" />
    </>
  ),
  foot: (
    <>
      <ellipse cx="30" cy="30" rx="14" ry="13" />
      <ellipse cx="32" cy="52" rx="9" ry="7" />
      <circle cx="17" cy="13" r="3.4" />
      <circle cx="26" cy="9" r="3.4" />
      <circle cx="35" cy="8" r="3.4" />
      <circle cx="43" cy="11" r="3.2" />
      <circle cx="49" cy="17" r="3" />
    </>
  ),
  eye: (
    <>
      <path d="M4 32s10-16 28-16 28 16 28 16-10 16-28 16S4 32 4 32Z" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="2.5" />
    </>
  ),
  ear: (
    <>
      <path d="M22 14c10-7 24-1 26 12 2 13-7 19-9 25-2 6-6 9-12 9-6 0-10-4-10-9 0-6 6-8 6-13 0-4-3-6-3-10 0-5 1-10 2-14" />
      <path d="M28 26c2-5 9-5 10 1 1 5-4 7-5 11" />
    </>
  ),
  mouth: (
    <>
      <path d="M8 26c8-5 40-5 48 0 0 14-10 24-24 24S8 40 8 26Z" />
      <path d="M8 26c8 6 40 6 48 0" />
      <path d="M20 27v6M32 27v8M44 27v6" />
    </>
  ),
  tooth: (
    <>
      <path d="M18 10c8-4 20-4 28 0 6 3 6 12 3 22-2 8-3 20-8 20s-4-14-9-14-4 14-9 14-6-12-8-20c-3-10-3-19 3-22Z" />
      <path d="M24 20c5-3 11-3 16 0" />
    </>
  ),
  heart: (
    <>
      <path d="M32 54S8 40 8 24C8 15 15 9 23 9c5 0 8 3 9 5 1-2 4-5 9-5 8 0 15 6 15 15 0 16-24 30-24 30Z" />
    </>
  ),
  medicine: (
    <>
      <path d="M14 34 34 14a14 14 0 0 1 20 20L34 54a14 14 0 0 1-20-20Z" />
      <path d="M24 24l16 16" />
    </>
  ),
  thermometer: (
    <>
      <path d="M26 40V14a6 6 0 0 1 12 0v26a12 12 0 1 1-12 0Z" />
      <circle cx="32" cy="46" r="5" />
      <path d="M40 20h6M40 28h6M40 36h6" />
    </>
  ),
  bandage: (
    <>
      <rect x="6" y="24" width="52" height="17" rx="8.5" transform="rotate(-32 32 32)" />
      <circle cx="32" cy="32" r="7" />
      <path d="M28 29h.5M36 29h.5M28 35h.5M36 35h.5" />
    </>
  ),

  /* ---------------- feelings ---------------- */
  smile: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M23 25v4M41 25v4" />
      <path d="M20 37c4 9 20 9 24 0" />
    </>
  ),
  sad: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M23 25v4M41 25v4" />
      <path d="M20 45c4-9 20-9 24 0" />
    </>
  ),
  sleepy: (
    <>
      <circle cx="30" cy="34" r="22" />
      <path d="M18 30c3-3 7-3 10 0M34 30c3-3 7-3 10 0" />
      <path d="M24 42c4-2 8-2 12 0" />
      <path d="M46 6h12L46 18h12" />
    </>
  ),

  /* ---------------- play ---------------- */
  kite: (
    <>
      <path d="M32 4 54 26 32 48 10 26Z" />
      <path d="M32 4v44M10 26h44" />
      <path d="M32 48c-3 6 3 8 1 14" />
      <path d="M28 54h7M30 60h7" />
    </>
  ),
  bicycle: (
    <>
      <circle cx="14" cy="42" r="12" />
      <circle cx="50" cy="42" r="12" />
      <path d="M14 42 26 20h14l10 22" />
      <path d="M26 20h-6" />
      <path d="M40 20 30 42" />
      <path d="M22 15h9" />
    </>
  ),
  drum: (
    <>
      <ellipse cx="32" cy="24" rx="20" ry="8" />
      <path d="M12 24v18c0 4 9 8 20 8s20-4 20-8V24" />
      <path d="M14 30l14 10M50 30 36 40" />
      <path d="M6 10l10 9M58 10l-10 9" />
    </>
  ),
  doll: (
    <>
      <circle cx="32" cy="18" r="10" />
      <path d="M28 15h.5M36 15h.5" />
      <path d="M28 22c2 2 6 2 8 0" />
      <path d="M22 12c6-8 14-8 20 0" />
      <path d="M32 28v14" />
      <path d="M32 32l-12 6M32 32l12 6" />
      <path d="M32 42l-8 16M32 42l8 16" />
    </>
  ),
  marbles: (
    <>
      <circle cx="20" cy="42" r="13" />
      <circle cx="45" cy="46" r="9" />
      <circle cx="40" cy="22" r="10" />
      <path d="M15 37c2-3 5-4 8-4M37 18c1-2 3-3 5-3" />
    </>
  ),

  /* ---------------- places ---------------- */
  bridge: (
    <>
      <path d="M4 42c14 0 20-20 28-20s14 20 28 20" />
      <path d="M2 52h60" />
      <path d="M14 39v13M24 29v23M40 29v23M50 39v13" />
    </>
  ),
  road: (
    <>
      <path d="M18 60 26 6M46 60 38 6" />
      <path d="M32 10v6M32 24v6M32 38v6M32 52v6" />
    </>
  ),
  well: (
    <>
      <path d="M10 24 32 8l22 16" />
      <path d="M18 24v6M46 24v6" />
      <path d="M12 34h40v22H12z" />
      <path d="M12 43h40" />
      <path d="M32 24v7" />
      <rect x="26" y="29" width="12" height="9" />
    </>
  ),
  bench: (
    <>
      <path d="M6 36h52" />
      <path d="M12 36v18M52 36v18" />
      <path d="M6 26h52M6 16h52" />
      <path d="M12 14v22M52 14v22" />
    </>
  ),
  school: (
    <>
      <path d="M6 28 32 12l26 16" />
      <path d="M12 28v28h40V28" />
      <path d="M26 56V40h12v16" />
      <path d="M32 12V3" />
      <path d="M32 3h11v7H32" />
      <path d="M18 34h7v7h-7M39 34h7v7h-7" />
    </>
  ),
  mosque: (
    <>
      <path d="M32 8c7 6 11 11 11 17H21c0-6 4-11 11-17Z" />
      <path d="M32 8V3" />
      <path d="M20 25h24v31H20z" />
      <path d="M28 56V45a4 4 0 0 1 8 0v11" />
      <path d="M8 56V32a4 4 0 0 1 8 0v24" />
      <path d="M48 56V32a4 4 0 0 1 8 0v24" />
      <path d="M4 56h56" />
    </>
  ),
  stall: (
    <>
      <path d="M10 10h44l8 14H2z" />
      <path d="M18 10 14 24M32 10v14M46 10l4 14" />
      <path d="M8 24v32M56 24v32" />
      <path d="M8 40h48" />
    </>
  ),
  field: (
    <>
      <path d="M2 40c12-6 22-6 30 0s18 6 30 0" />
      <path d="M2 50c12-6 22-6 30 0s18 6 30 0" />
      <path d="M4 60c12-6 22-6 28 0" />
      <path d="M14 32c0-7-3-10-6-12 5 0 9 5 9 12M14 32c0-7 3-10 6-12-5 0-9 5-9 12" />
      <path d="M46 28c0-7-3-10-6-12 5 0 9 5 9 12M46 28c0-7 3-10 6-12-5 0-9 5-9 12" />
    </>
  ),

  /* ---------------- craft materials ---------------- */
  bamboo: (
    <>
      <path d="M14 60V12M27 60V12" />
      <path d="M14 24h13M14 38h13M14 52h13" />
      <path d="M37 60V22M50 60V22" />
      <path d="M37 34h13M37 48h13" />
      <path d="M27 18c9-9 18-9 24-5-7 7-16 9-24 5Z" />
    </>
  ),
  wood: (
    <>
      <path d="M20 14h28a18 18 0 0 1 0 36H20" />
      <ellipse cx="20" cy="32" rx="9" ry="18" />
      <ellipse cx="20" cy="32" rx="4.5" ry="9" />
    </>
  ),
  cloth: (
    <>
      <path d="M6 20c9-7 17-7 26 0s17 7 26 0v24c-9 7-17 7-26 0s-17-7-26 0z" />
      <path d="M6 32c9-7 17-7 26 0s17 7 26 0" />
    </>
  ),
  needle: (
    <>
      <path d="M48 12 20 50" />
      <circle cx="50" cy="9" r="3.5" />
      <path d="M20 50c-6-1-10 3-7 7 3 5 10 1 11-4 2-6-3-9-7-8" />
    </>
  ),
  pot: (
    <>
      <path d="M14 24h36l-4 32H18z" />
      <path d="M8 24c0-5 11-9 24-9s24 4 24 9" />
      <path d="M17 36h30" />
    </>
  ),

  /* ---------------- business ---------------- */
  chart: (
    <>
      <path d="M8 6v50h50" />
      <path d="M20 46V32M32 46V18M43 46V26M53 46V12" />
    </>
  ),
  calculator: (
    <>
      <rect x="12" y="5" width="40" height="54" rx="4" />
      <rect x="18" y="11" width="28" height="11" />
      <path d="M21 32h.5M32 32h.5M43 32h.5M21 41h.5M32 41h.5M43 41h.5M21 50h.5M32 50h.5M43 50h.5" />
    </>
  ),
  notebook: (
    <>
      <path d="M16 6h34a2 2 0 0 1 2 2v48a2 2 0 0 1-2 2H16z" />
      <path d="M16 6a6 6 0 0 0 0 52" />
      <path d="M27 20h17M27 31h17M27 42h11" />
    </>
  ),
  tag: (
    <>
      <path d="M6 30 30 6h24v24L30 54z" />
      <circle cx="43" cy="20" r="4" />
    </>
  ),
  gift: (
    <>
      <path d="M9 24h46v32H9z" />
      <path d="M6 24h52v10H6z" />
      <path d="M32 24v32" />
      <path d="M32 24c-6 0-13-2-13-8s9-6 13 8c4-14 13-14 13-8s-7 8-13 8Z" />
    </>
  ),
  envelope: (
    <>
      <rect x="5" y="14" width="54" height="36" rx="3" />
      <path d="M5 18l27 19 27-19" />
    </>
  ),
  wallet: (
    <>
      <path d="M8 18h38a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" />
      <path d="M8 24a6 6 0 0 1 6-6h30" />
      <path d="M38 32h18v10H38a5 5 0 0 1 0-10Z" />
      <path d="M44 37h.5" />
    </>
  ),
};

export const PICTO_NAMES = Object.keys(P) as PictoName[];

export function Pictogram({
  name,
  className = "",
  size,
  strokeWidth = 2.4,
}: {
  name: PictoName;
  className?: string;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {P[name]}
    </svg>
  );
}
