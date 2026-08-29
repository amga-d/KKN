# Ngomong! — Kampung Inggris Sardonoharjo

Frontend for an English-learning platform built for two very different audiences in
Kalurahan Sardonoharjo (Ngaglik, Sleman, D.I. Yogyakarta): **children aged 6+** and
**UMKM owners** who need English at the counter. Includes an operator console for
managing content, users, announcements and feedback.

This is a **frontend-only build**. There is no backend, no Supabase, and no network
calls — every piece of state lives in `localStorage`. The Google sign-in button is a
UI stub.

```bash
npm run dev     # http://localhost:3100
npm run build
```b

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react.

## Design system — "Buku Sketsa"

A creative-studio sketchbook on cream paper, adapted from the SayBriefly reference:
Forest Ink `#1a3300` carries the structure, Highlighter Yellow `#ffe95c` is a marker
stroke (never a CTA), and pastel sticky notes appear one at a time against cream.
Display type is Bricolage Grotesque 800 with positive tracking; Inter does all
functional work; Roboto Mono handles micro-labels.

Two token families live in `src/app/globals.css`:

- **Fixed** — `--color-forest`, `--color-yellow`, `--color-mint`, `--color-teal`,
  `--color-blush`, `--color-terracotta`, `--color-cream`. Never redefined under
  `.dark`. A sticky note stays mint when the lights go out, and text on it stays
  Forest Ink, so those pairings can never invert.
- **Adaptive** — `--paper`, `--ink`, `--edge`, `--act`… These flip inside `.dark`.
  In dark mode the primary action becomes Sticky Note Mint, because Forest Ink is
  invisible on a night canvas.

Custom classes are declared inside `@layer base` / `@layer components` so Tailwind
utilities (`hidden`, `md:inline-flex`, …) always win the cascade.

Dark mode rides on a **`data-theme` attribute**, not a class. React renders
`<html className={...}>` itself, so toggling a class there means two owners for one
attribute; `data-theme` is ours alone. The pre-paint script that reads it lives in
`lib/theme-script.ts` and is rendered as the first child of `<body>` — not `<head>`,
which Next reorders around metadata.

**No photography and no emoji.** Every picture is a hand-drawn monoline SVG:
`components/doodles/Pictogram.tsx` (104 vocabulary drawings on a 64×64 grid) and
`components/doodles/Sketches.tsx` (arrows, squiggles, village skyline, trophy).

## Languages

Interface is **Bahasa Indonesia** (default) and **Basa Jawa** — English stays the
subject being taught, never the chrome. Strings live in `src/lib/i18n/dict.ts`;
both dictionaries are keyed off the same union type, so a missing Javanese string is
a type error rather than a silent English fallback.

## Routes

37 routes in total.

### Public

| Route | What it is |
| --- | --- |
| `/` | Landing: hero, two tracks, how-it-works, games, gamification band, FAQ |
| `/untuk-anak` | Kids track: alternating feature rows, full curriculum, sample vocabulary |
| `/untuk-umkm` | UMKM track: a full counter transcript, curriculum ledger, phrasebook |
| `/tentang` | The KKN programme: values, timeline rail, team, content figures |
| `/panduan` | Three guides (parents / UMKM / mentors) as a tabbed walkthrough |
| `/pengumuman` | Announcements, filterable by audience |
| `/bantuan` | Help centre: search, categories, accordion |
| `/kontak` | Contact form (stores locally) plus channels |
| `/privasi`, `/syarat` | Legal pages with an anchor rail and a 640px reading column |

### Auth & onboarding

`/masuk`, `/daftar`, `/lupa-sandi`, `/onboarding` (4-step wizard → track, segment,
daily goal, experience).

### Learner app

| Route | What it is |
| --- | --- |
| `/belajar` | Duolingo-style zig-zag trail on dotted paper, 7 levels per track |
| `/pelajaran/[id]` | Vocabulary cards with speech synthesis |
| `/kuis/[id]` | 4 question types, 3 hearts, result screen |
| `/tes-level` | 8-question placement test, no hearts, 5/8 to skip a level |
| `/kamus` | Dictionary of every taught word, A–Z, searchable, expandable |
| `/latihan` | Flashcard review built from lessons the learner has finished |
| `/main/word-scramble`, `/main/memory-match`, `/main/tebak-gambar` | Mini games |
| `/game` | Free-play hub with best scores |
| `/lencana`, `/peringkat`, `/profil`, `/pengaturan` | 39 badges, leaderboard, stats, settings |

### Console

`/admin` (overview), `/admin/pengguna`, `/admin/konten`, `/admin/konten/[stageId]`,
`/admin/lencana`, `/admin/pengumuman`, `/admin/umpan-balik`, `/admin/laporan`,
`/admin/pengaturan`.

### Error boundaries

`not-found.tsx`, `error.tsx` (with collapsible technical detail) and `global-error.tsx`
(fully inlined — it replaces the root layout, so it cannot use the design tokens).

There is deliberately **no root `loading.tsx`**. A loading file at the app root wraps
the entire document in one Suspense boundary, so React streams the whole page into a
hidden `<div id="S:0">` staging container and leaves a full duplicate of the DOM
behind it. That duplicate is what produced
`NotFoundError: Failed to execute 'removeChild' on 'Node'` and turned every `<Link>`
into a full page reload. Nothing here fetches on the server, so the boundary bought
nothing. The page-shaped skeleton now lives in `components/ui/Skeleton.tsx` and is
used by the small Suspense boundaries the mini games need for `useSearchParams`.

## Content model

`src/lib/data/curriculum.ts` — **Level → Stage → Item**, where an item is a lesson, a
quiz, or a mini game, and every stage closes with a game. Two independent tracks
(`kids`, `umkm`), **7 levels each, 46 stages, 138 items, 232 vocabulary cards and
175 quiz questions**, all authored bilingually.

The kids track climbs from naming animals and weather, through household objects
and food, short sentences about family and school, storytelling, the body and
feelings, play and friendship, and finally connected narrative. The UMKM track
climbs from greeting a customer and quoting a price, through chat replies and
directions, complaints and opening hours, promotion, then what a product is made
of and how, running the shop day to day, and finally wholesale, tour packages and
brand story. The CEFR ladder runs Pre-A1 → A1.1 → A1.2 → A2.1 → A2.2 → A2+ → B1.

Question types: `picture` (pick the English word for a drawing), `translate` (pick the
meaning in your own language), `listen` (hear it, pick the drawing), `build` (assemble
an English sentence from tiles).

Progression: items unlock in order within a stage; a stage unlocks when the previous
stage is fully complete; a **level** unlocks when the level before it is finished (or
when the placement test opens it early). Clearing a belt shows the next one on the
trophy and jumps straight to it.

The curriculum lives in `src/lib/data/curriculum/`: `types.ts` (model plus the
`card` / `lesson` / `quiz` / `game` authoring helpers), `kids.ts` + `kids-more.ts`,
`umkm.ts` + `umkm-more.ts`, and `index.ts` (lookups, placement tests, totals). The
import path `@/lib/data/curriculum` is unchanged for consumers.

`src/lib/data/glossary.ts` derives the learner dictionary from the curriculum, so
adding a vocabulary card automatically adds a dictionary entry and a flashcard.

## Content integrity check

```bash
npm run check:content
```

TypeScript cannot tell you that a quiz answer is missing from its own options, that
a build-a-sentence exercise can never be solved from its tiles, that a picture game
uses a word with no drawing, or that a word has no Javanese gloss. `scripts/check-content.ts`
walks the whole curriculum, both placement tests, the free-play pools, the badges and
the glossary and checks exactly those things. It also reports any drawing not yet used
by any lesson, question or game.

## Admin console

The console writes an **override layer** to `localStorage` rather than mutating seed
data, so "reset" is a single key delete. Overrides are merged back into the learner
experience by `src/lib/useCurriculum.ts` — renaming a stage or changing an item's XP
changes what learners actually see on `/belajar`, and unpublishing a stage removes it
from the path.

- `/admin` — date-range switcher (7 / 30 / 90 days) that actually drives the figures,
  four KPI tiles with sparklines, an **attention queue** (new feedback, idle and
  suspended accounts, draft content, draft announcements) where every tile links to
  the screen that clears it, signup trend, content health, stage funnel, a recent
  activity feed, alerts, and quick actions.
- `/admin/pengguna` — 40 seeded accounts, search, three filters, sortable columns,
  bulk suspend/activate, detail drawer, CSV export, and a clear-filters escape hatch
  when a filter combination returns nothing.
- `/admin/konten` — also search across every stage in both languages, per-level bulk
  publish / unpublish, and a running published-vs-draft tally.
- `/admin/konten` — level accordion with quick-edit; each row opens a per-stage editor
  showing that stage's vocabulary cards, quiz questions (with types and answers) and
  game word lists, plus bilingual title/description, accent and publish state.
- `/admin/pengumuman` — compose announcements, pin them, publish/unpublish.
- `/admin/umpan-balik` — feedback inbox with state workflow (baru → diproses → selesai).
- `/admin/laporan` — dusun ranking, busiest hours, retention, hardest questions, segments.
- `/admin/lencana` — badge configuration with holder counts, plus creating your own
  badges (name, requirement, colour, audience) alongside the 39 seeded ones.
- `/admin/pengaturan` — platform settings and per-area data reset.

## Shared UI primitives

- `components/ui/Modal.tsx` — one dialog for the whole app: Escape closes it, focus
  moves inside and is trapped, body scroll locks, focus returns to whatever opened it.
  Every console dialog previously re-implemented a backdrop and none of them did any
  of that.
- `components/ui/Toast.tsx` — the console writes straight to `localStorage`, so
  without a confirmation strip an operator clicks "suspend" or "publish" and gets no
  acknowledgement. Mounted globally; call `useToast()`.

## Wiring a backend later

The seams are deliberate and narrow:

- `src/lib/providers.tsx` — the learner profile and all progress mutations
  (`completeItem`, `recordScore`, `awardBadge`). Swap the `localStorage` reads and
  writes for Supabase calls; no component changes.
- `src/lib/adminStore.ts` — the admin override layers, same shape.
- `src/app/masuk`, `src/app/daftar`, `src/app/lupa-sandi` — replace the submit
  handlers with real auth.
- `src/app/kontak` — replace the local stash with a real submission endpoint.
