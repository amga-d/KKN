# Data Model and Database Schema

## 1. Data architecture overview

The platform uses a Postgres database via Supabase. The schema is intentionally simple, secure, and designed for both educational tracking and community operations.

## 2. Core entities

### `public.profiles`

The `profiles` table is the central source of truth for learner identity and progress.

#### Key fields

- `id` — UUID, linked to `auth.users`
- `name` — display name
- `email` — user email
- `username` — optional username for email-less sign-in
- `track` — `kids` or `umkm`
- `age_band` — track-specific learner profile data
- `biz_type` — business segment for UMKM learners
- `daily_goal` — daily learning goal
- `level_index` — current level index
- `unlocked_levels` — JSON array of unlocked levels
- `xp` — total experience points
- `streak` — consecutive learning days
- `completed` — completed item IDs
- `badges` — earned badge IDs
- `best_scores` — game scores by type
- `week_xp` — last seven days of XP
- `track_data` — per-track saved progress snapshots
- `role` — `learner`, `mentor`, or `admin`
- `status` — `active`, `idle`, or `suspended`
- `dusun` — community district label
- `joined_at` — join date
- `onboarded` — onboarding state
- `updated_at` — last update timestamp

#### Design intent

The table stores flat learner progress for the active track while also preserving prior track state via `track_data`. This keeps leaderboard and dashboard reads efficient while allowing learner switching without losing previous progress.

### `public.contacts`

This table stores public submissions from contact forms, bug reports, and general community messages.

#### Key fields

- `id` — UUID
- `name` — sender name
- `reply` — reply email or contact method
- `topic` — topic category
- `message` — submitted message
- `status` — workflow status (`baru`, `diproses`, `selesai`)
- `created_at` — created timestamp

This table supports admin inbox workflows and enables status changes as user issues move through resolution.

### `public.admin_store`

This table stores platform-level overrides and settings, including content edits and operator-driven configuration.

#### Key fields

- `key` — unique identifier for a setting or override document
- `data` — JSON payload
- `updated_at` — last modified timestamp

Examples include:

- content overrides
- stage edits
- item metadata patches
- platform settings
- user override records
- announcements or config snapshots

## 3. Security model

The database uses a layered security approach.

### Row Level Security (RLS)

- `public.profiles` allows authenticated users to read profiles and update their own rows
- Admin and mentor roles can update some protected fields
- `public.contacts` allows inserts from anonymous or authenticated users
- `public.admin_store` is readable to all and writable by authenticated users

### Trigger protections

The schema includes safeguards to prevent privilege escalation:

- `handle_new_user()` automatically creates a profile on signup
- `protect_privileged_profile_fields()` prevents learners from changing their own role or status

This is an important security measure because the app allows learner data updates through client-side flows.

## 4. Curriculum data model

Although the database tables are small, the learning content model is more elaborate in code.

### Main TypeScript entities

#### `Bi`

```ts
interface Bi {
  id: string;
  jv: string;
}
```

This represents bilingual content in Indonesian and Javanese.

#### `VocabCard`

A learning card contains:

- English word
- optional pictogram reference
- Indonesian/Javanese meaning
- example sentence in English
- example meaning in local language
- optional tip

#### `Question`

The quiz system supports four question types:

- picture
- translate
- listen
- build

Each question includes answer metadata and required choices.

#### `PathItem`

A learning item is one of:

- lesson
- quiz
- game

It contains metadata like title, XP value, time estimate, and data payload.

#### `Stage`

A stage is a unit in the curriculum path with:

- title and description
- accent label
- pictogram reference
- list of learning items
- publishing flag

#### `Level`

A level groups stages under a progression track and includes metadata such as CEFR-style descriptors.

## 5. Relationship summary

```text
auth.users
   1 ─── 1
public.profiles

public.profiles
   1 ─── many
completed / badges / xp / track_data aggregates

public.contacts
   1 ─── many
admin feedback workflows

public.admin_store
   1 ─── many
configuration entries and override payloads
```

## 6. Local state model

The app also stores some user and admin state in browser localStorage, especially for quick UI responsiveness.

Examples:

- theme selection
- language selection
- learner profile snapshot
- admin content overrides
- admin user override batches
- platform settings

These local values are synced to Supabase as needed, which gives the app a hybrid approach: fast local interaction with eventual backend persistence.

## 7. Data integrity considerations

To keep the platform healthy, the following practices should remain in place:

- Validate curriculum assets before publishing
- Keep JSON structures consistent across stages and items
- Prevent malformed admin override payloads
- Maintain business logic for player progression in one place
- Review RLS rules whenever new tables are added

## 8. Recommended future schema evolution

Possible future additions include:

- dedicated `lessons`, `quizzes`, and `games` tables for structured content management
- `badges` table with metadata and unlock criteria
- `analytics_events` table for learning and retention tracking
- `announcements` table with audience and publication schedule metadata
- `cohort` or `village_group` tables for regional reporting

These would make the platform easier to scale from a content-heavy prototype into a larger community learning system.
