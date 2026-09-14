# Ngomong! — Kampung Inggris Sardonoharjo

Ngomong! is a bilingual English-learning platform for the community of Kalurahan Sardonoharjo in Sleman, Yogyakarta. It serves two learner groups:

- Children ages 6+ with a visual, game-based learning path
- UMKM business owners with practical English for customer service, negotiation, pricing, and product storytelling.

The platform also includes an operator dashboard for content curation, learner management, announcements, feedback, and community reporting

## Product Overview

The application combines:

- A public marketing site and onboarding flow
- A protected learner experience with progress tracking and gamification
- A curriculum engine for stages, lessons, quizzes, and learning games
- A Supabase-powered admin console for moderation and platform operations

## Core Features

- Bilingual Indonesian/Javanese interface with English learning as the target subject
- Two learner tracks: children and UMKM
- Gamified progression with XP, badges, streaks, levels, and weekly performance
- Lesson cards, quiz types, and mini games such as word scramble, memory match, and guess-the-image
- Admin tools for content overrides, user management, announcements, contact workflow, and settings
- Supabase-authenticated access control and role-based administration

## Tech Stack

- Framework: Next.js 16 with App Router
- Frontend: React 19, TypeScript
- Styling: Tailwind CSS v4
- Backend: Supabase PostgreSQL, Auth, and RLS
- Utilities: `@supabase/ssr`, `@supabase/supabase-js`
- Visualization: custom SVG pictograms and hand-drawn style UI elements
- Audio: Web Speech API

## Repository Structure

```text
src/
  app/                  # Route-driven pages, auth, onboarding, admin, learner views
  components/          # UI, shell layouts, game containers, doodles, shared kit
  lib/                 # Providers, curriculum data, admin state, translations, storage logic
  utils/               # Supabase client helpers and auth utilities
supabase/
  schema.sql           # Database schema and security policies
scripts/
  check-content.ts     # Curriculum validation checks
public/
  ...                  # Static assets
```

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Apply the database schema

Run the SQL script in `supabase/schema.sql` inside the Supabase SQL editor.

### 4. Start the app

```bash
npm run dev
```

Open http://localhost:3100

## Important Scripts

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run check:content
```

## Documentation

Detailed project documentation is available in the docs folder:

- [docs/README.md](docs/README.md)
- [docs/architecture.md](docs/architecture.md)
- [docs/design-system.md](docs/design-system.md)
- [docs/schema.md](docs/schema.md)

## Security Notes

- Public-facing contact submissions are stored in `public.contacts`
- User privileges are protected by Row Level Security and database triggers
- Learner roles cannot self-elevate to admin through client-side updates
- Admin content and settings sync through the `admin_store` table with local cache support

## Contributors

Akram Amgad Dhani
