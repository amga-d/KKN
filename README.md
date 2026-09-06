# Ngomong! Kampung Inggris Sardonoharjo

A modern bilingual English-learning platform designed specifically for the community of Kalurahan Sardonoharjo (Ngaglik, Sleman, D.I. Yogyakarta), serving two distinct core learner tracks:
1. **Children (6–12+ years)** — Gamified visual English learning from basic vocabulary to connected storytelling
2. **UMKM Business Owners** — Practical conversational English phrasebooks, counter dialogues, quoting prices, customer service, and product showcases

Includes a comprehensive **Operator Admin Console** for curriculum curation, user management, village broadcasts, feedback resolution, and analytics across the 8 Dusun of Sardonoharjo.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Next Proxy routing)
- **UI & Logic**: React 19, TypeScript
- **Styling**: Tailwind CSS v4 (Custom design tokens, dark mode via `data-theme`)
- **Backend & Database**: Supabase (PostgreSQL, Supabase Auth, Row Level Security, `@supabase/ssr`, `@supabase/supabase-js`)
- **Icons & Graphics**: `lucide-react`, custom hand-drawn monoline SVG pictograms and sketches
- **Audio**: Web Speech API integration for English speech synthesis

---

## Getting Started

### 1. Prerequisites & Installation

```bash
# Clone repository and navigate to folder
cd english-village

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Setup Database Schema

Run the idempotent SQL script located in [`supabase/schema.sql`](supabase/schema.sql) in your **Supabase SQL Editor** to create the required tables, triggers, and Row Level Security (RLS) policies:
- `public.profiles` — Learner profile, track, progression, XP, streak, badges, and user roles (`learner`, `mentor`, `admin`).
- `public.contacts` — Public feedback, bug reports, and contact inquiries with workflow status (`baru`, `diproses`, `selesai`).
- `public.admin_store` — Platform settings, content overrides, custom badges, and announcements.

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3100](http://localhost:3100) in your browser.

---

## Authentication & Security

- **Authentication Flows**: Email/Password and Google OAuth sign-in, registration with name metadata, and password reset.
- **Onboarding Check**: Verifies whether new learners have completed the 4-step onboarding wizard directly in the database before routing to `/belajar` or `/onboarding`.
- **Route Protection**:
  - Unauthenticated visitors attempting to access learner areas (`/belajar`, `/profil`, `/pengaturan`, `/kamus`, `/latihan`, `/game`, `/lencana`, `/peringkat`) are routed to the authentication gate with automatic return redirection (`/masuk?next=...`).
  - Learning and quiz player screens (`/pelajaran/*`, `/kuis/*`, `/tes-level`) verify user identity before submitting XP and progress.
- **Admin Access Control**:
  - Non-admin users attempting to open `/admin` are gated.
  - Authorized administrators and mentors manage platform content and user accounts with dedicated badge headers and sign-out controls.
- **Next.js 16 Proxy**: Session token refreshing handled via [`src/proxy.ts`](src/proxy.ts).

---

## Design System — "Buku Sketsa"

A creative-studio sketchbook aesthetic on cream paper:
- **Palette**: Forest Ink `#1a3300`, Highlighter Yellow `#ffe95c`, Mint, Teal, Blush, Terracotta, and Warm Cream.
- **Typography**: Bricolage Grotesque 800 (display headings), Inter (body UI), and Roboto Mono (data labels & micro-metrics).
- **Dark Mode**: Configured via `data-theme` attribute on `<html>` with non-inverting sticky note accents and seamless pre-paint script.
- **Visuals**: Zero generic emojis or stock photos — 100+ hand-drawn monoline SVG pictograms (`components/doodles/Pictogram.tsx`) and village sketches.

---

## Languages

Full bilingual interface supporting **Bahasa Indonesia** (default) and **Basa Jawa** (Javanese), with English as the target learning subject. Both dictionaries are strictly typed in `src/lib/i18n/dict.ts` to ensure 100% translation coverage.

---

## Route Overview (38 Routes)

### Public & Community
| Route | Description |
|---|---|
| `/` | Landing page with hero, track selector, gamification highlights, and FAQ |
| `/untuk-anak` | Kids track curriculum overview and sample flashcards |
| `/untuk-umkm` | UMKM track curriculum, counter dialogue ledger, and phrasebook |
| `/tentang` | KKN programme timeline, background, and team |
| `/panduan` | Tabbed guide for parents, UMKM entrepreneurs, and village mentors |
| `/pengumuman` | Community announcements filterable by audience (All, Kids, UMKM) |
| `/bantuan` | Help center with search and categorized FAQ accordions |
| `/kontak` | Live contact form storing inquiries directly to Supabase `contacts` |
| `/privasi`, `/syarat` | Privacy policy and terms of service |

### Authentication & Onboarding
| Route | Description |
|---|---|
| `/masuk` | Sign in with Email/Password or Google OAuth with DB onboarding verification |
| `/daftar` | Account registration with full name and track preference |
| `/lupa-sandi` | Password reset link dispatcher |
| `/auth/callback` | OAuth and email confirmation exchange route |
| `/onboarding` | 4-step wizard: track selection, age/business segment, daily goal, experience |

### Learner Application (Authenticated)
| Route | Description |
|---|---|
| `/belajar` | Zig-zag learning trail with 7 levels per track on dot-grid paper |
| `/pelajaran/[id]` | Vocabulary cards with definitions, examples, pictograms, and speech audio |
| `/kuis/[id]` | 4 interactive question types (Picture, Translate, Listen, Sentence Builder) with 3 hearts |
| `/tes-level` | Placement test for skipping early levels |
| `/kamus` | Searchable A–Z dictionary derived from taught vocabulary |
| `/latihan` | Spaced repetition flashcard review based on completed lessons |
| `/game` | Mini-game arcade hub displaying high scores |
| `/main/word-scramble`, `/main/memory-match`, `/main/tebak-gambar` | Interactive vocabulary learning games |
| `/lencana` | 39 unlockable achievement badges |
| `/peringkat` | Live village leaderboard querying registered learners from Supabase |
| `/profil` | Learner progress statistics, streak tracker, weekly XP, and sign out |
| `/pengaturan` | Audio settings, daily goals, theme toggle, and progress reset |

### Admin Console (`/admin`)
| Route | Description |
|---|---|
| `/admin` | Overview dashboard with live KPIs, active users, attention queues, and activity feed |
| `/admin/pengguna` | Live user management: role switching (`learner`/`mentor`/`admin`), status toggling, XP resets, search, filtering, and real CSV export |
| `/admin/konten` | Curriculum management: level accordions, stage creation, bulk publish/draft toggles |
| `/admin/konten/[stageId]` | Granular stage editor: card editor, quiz question inspector, XP rewards |
| `/admin/lencana` | Custom badge builder, requirement editors, and live holder count tracking |
| `/admin/pengumuman` | Village broadcast composer with pinning and public sync |
| `/admin/umpan-balik` | Contact form inbox with status workflow (`baru` → `diproses` → `selesai`) |
| `/admin/laporan` | Live Dusun analytics across the 8 Dusun of Sardonoharjo and CSV reports |
| `/admin/pengaturan` | Global platform settings stored in Supabase `admin_store` |

---

## Content Integrity

Run the automated curriculum validation suite to verify quiz completeness, pictogram availability, and bilingual glossary consistency:

```bash
npm run check:content
```

---

## Verification & Build

```bash
# Linting
npm run lint

# TypeScript verification
npx tsc --noEmit

# Production build
npm run build
```

## Contributors:
Akram Amgad Dhani
