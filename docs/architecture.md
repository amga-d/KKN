# Architecture Overview

## 1. System purpose

Ngomong! is an English-learning platform that combines educational content, learner progression, admin operations, and local community features. The system is designed to be served from a single Next.js application while relying on Supabase for persistence, identity, and access rules.

## 2. High-level architecture

```text
Browser / Client
  │
  ├── Public pages (landing, about, contact, guides)
  ├── Auth flows (sign in, register, reset, callback)
  ├── Learner app (study path, lessons, quiz, games, profile)
  └── Admin dashboard (users, content, announcements, reports)
         │
         ▼
   Next.js 16 App Router
         │
         ├── Server components and route guards
         ├── Client-side providers for language/theme/profile state
         ├── Curriculum data layer
         └── Supabase client integration
                  │
                  ▼
       Supabase PostgreSQL + Auth + RLS
                  │
                  ├── public.profiles
                  ├── public.contacts
                  ├── public.admin_store
                  └── auth.users
```

## 3. Frontend architecture

The frontend is structured around route groups and domain-specific modules:

- `src/app/` for all application routes
- `src/components/` for reusable interface blocks and visual building blocks
- `src/lib/` for state providers and application data definitions
- `src/utils/supabase/` for client and server Supabase wiring

### Route organization

The app is intentionally organized by user experience rather than backend resource type:

- Public pages: landing, information, help, legal docs, announcements
- Auth pages: login, registration, reset password, callback handling
- Learner pages: lessons, quizzes, level tests, glossary, games, badges, ranking, profile
- Admin pages: users, content, settings, reports, announcements, feedback

### State and provider model

The application uses context providers to manage cross-cutting state:

- Theme provider for light/dark mode
- Language provider for multilingual UI
- Profile provider for learner progress, track switching, XP, achievements, and daily goals

This keeps feature screens decoupled from low-level storage logic and allows shared state to be updated consistently while the user navigates across routes.

## 4. Curriculum and content architecture

The learning model is based on a layered structure:

- Level
- Stage
- Item
- Card / question / game

The curriculum data is typed in `src/lib/data/curriculum/types.ts` and used to compose the learner journey. Each item can be:

- a lesson
- a quiz
- a game

This structure mirrors a progression-based educational design and allows content to be overridden by administrative operators.

### Curriculum flow

1. User selects a track: kids or UMKM
2. The system loads the relevant level and stage structure
3. Learner completes lesson items and assessments
4. XP and completion data are persisted in their profile state
5. Learning games and quizzes support progress updates and badges

## 5. Admin architecture

The admin layer is built as a local-first override system backed by Supabase:

- `usePersistent` stores values in local storage
- remote sync writes to `public.admin_store`
- the content layer merges overrides with base curriculum content

This design makes the admin console responsive and allows fast local updates even before server sync completes.

## 6. Authentication and authorization

Authentication is handled by Supabase Auth. The schema defines a secure profile table and database-level restrictions.

### Security model

- New users automatically create a profile row through `public.handle_new_user()`
- Role assignment is guarded by a database trigger
- Learners cannot self-promote to `admin`
- RLS policies restrict row access
- Admin-only actions are enforced both in UI and in SQL safeguards

### Protected flows

Routes for learner and admin areas are guarded through application patterns and database checks. The system supports:

- standard email/password sign-in
- Google OAuth flow
- onboarding gating before access to learner features
- admin access restrictions

## 7. Data flow

### Learner data flow

```text
Auth event
  -> create profile row
  -> user completes onboarding
  -> profile track and progress are stored
  -> lesson/quiz/game completion updates xp and badges
  -> leaderboard and report views aggregate profile data
```

### Feedback data flow

```text
Public contact form
  -> insert into public.contacts
  -> admin dashboard reads submissions
  -> operator updates status: baru -> diproses -> selesai
```

### Admin settings flow

```text
Admin UI update
  -> localStorage cache update
  -> Supabase admin_store upsert
  -> other app screens read overrides
```

## 8. Persistence layer

The default persistence layer is Supabase PostgreSQL.

### Main tables

- `public.profiles` for learner state and roles
- `public.contacts` for public submissions and issue tracking
- `public.admin_store` for platform settings and content override data

The SQL schema is intentionally idempotent and includes trigger-based validations for privilege protection.

## 9. UI and design architecture

The product has a highly branded visual language centered on a paper, sketchbook, and village-school aesthetic. It uses:

- custom paper textures and hand-drawn illustrations
- high-contrast ink and accent colors
- bilingual UI labels
- card-like learning widgets and sticky-note panels

This visual system is implemented in global styles and reusable UI components instead of one-off page styling.

## 10. Scalability and extensibility

The platform is designed for incremental growth:

- curriculum items are data-driven rather than hard-coded per page
- admin override system supports dynamic content edits without redesigning the UI
- route-level separation keeps the product modular as new educational tracks are added
- Supabase makes it easy to extend tables for analytics, cohorts, or more advanced reporting

## 11. Risks and operational considerations

- The app relies on a single source of truth in Supabase and needs environment configuration for production deployment
- Learning content validation should stay centralized so quizzes and vocab remain consistent
- Admin overrides must be backed by validation to prevent malformed curriculum state
- As the user base grows, database indexes and performance monitoring should be reviewed for leaderboard and reporting queries

## 12. Recommended future improvements

- Add a dedicated api/ server layer for more complex analytics and content APIs
- Introduce automated tests for route guards and profile updates
- Add real migration tooling beyond the current SQL script approach
- Expand reporting dashboards with richer cohort filters and export formats
- Add content versioning for curriculum changes and admin approvals
