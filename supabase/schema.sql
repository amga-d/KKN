-- Supabase Schema for Ngomong! (Kampung Inggris Sardonoharjo)
-- Fully idempotent script: safe to re-run on both fresh and existing databases.

-- ============================================================================
-- 1. Profiles Table (Learner profile, progress, and roles)
-- ============================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default 'Peserta Baru',
  email text,
  username text,
  track text not null default 'kids' check (track in ('kids', 'umkm')),
  age_band text not null default 'ob.age1',
  biz_type text not null default '',
  daily_goal integer not null default 10,
  level_index integer not null default 0,
  unlocked_levels jsonb not null default '[0]'::jsonb,
  xp integer not null default 0,
  streak integer not null default 0,
  completed jsonb not null default '[]'::jsonb,
  badges jsonb not null default '[]'::jsonb,
  best_scores jsonb not null default '{}'::jsonb,
  week_xp jsonb not null default '[0, 0, 0, 0, 0, 0, 0]'::jsonb,
  track_data jsonb not null default '{}'::jsonb,
  role text not null default 'learner' check (role in ('learner', 'mentor', 'admin')),
  status text not null default 'active' check (status in ('active', 'idle', 'suspended')),
  dusun text not null default 'Candi Winangun',
  joined_at timestamptz not null default now(),
  onboarded boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Ensure all columns exist even if table was created in an earlier migration
alter table public.profiles add column if not exists name text not null default 'Peserta Baru';
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists username text;
alter table public.profiles add column if not exists track text not null default 'kids';
alter table public.profiles add column if not exists age_band text not null default 'ob.age1';
alter table public.profiles add column if not exists biz_type text not null default '';
alter table public.profiles add column if not exists daily_goal integer not null default 10;
alter table public.profiles add column if not exists level_index integer not null default 0;
alter table public.profiles add column if not exists unlocked_levels jsonb not null default '[0]'::jsonb;
alter table public.profiles add column if not exists xp integer not null default 0;
alter table public.profiles add column if not exists streak integer not null default 0;
alter table public.profiles add column if not exists completed jsonb not null default '[]'::jsonb;
alter table public.profiles add column if not exists badges jsonb not null default '[]'::jsonb;
alter table public.profiles add column if not exists best_scores jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists week_xp jsonb not null default '[0, 0, 0, 0, 0, 0, 0]'::jsonb;
alter table public.profiles add column if not exists track_data jsonb not null default '{}'::jsonb;
alter table public.profiles add column if not exists role text not null default 'learner';
alter table public.profiles add column if not exists status text not null default 'active';
alter table public.profiles add column if not exists dusun text not null default 'Candi Winangun';
alter table public.profiles add column if not exists joined_at timestamptz not null default now();
alter table public.profiles add column if not exists onboarded boolean not null default false;
alter table public.profiles add column if not exists updated_at timestamptz not null default now();

-- Usernames back the emailless (username + password) auth flow. Unique so no two
-- accounts share one; NULL for Google/email accounts (Postgres allows many NULLs).
create unique index if not exists profiles_username_key on public.profiles (username);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

-- Drop existing policies to prevent "already exists" errors
drop policy if exists "Users can view their own profile" on public.profiles;
drop policy if exists "Authenticated users can view profiles" on public.profiles;
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Users can update their own profile or admins can update any" on public.profiles;

-- Allow reading profiles for authenticated users (for leaderboard, community stats, admin dashboard)
create policy "Authenticated users can view profiles"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile or admins can update any"
  on public.profiles for update
  to authenticated
  using (
    (select auth.uid()) = id
    or exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.role in ('admin', 'mentor')
    )
  )
  with check (true);

-- Function and trigger to auto-create profile on auth sign up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  -- Role is ALWAYS 'learner' at signup. Never trust a role from client-supplied
  -- signup metadata — that would be a privilege-escalation vector. Operator roles
  -- are granted only by an existing admin (or directly in the database).
  insert into public.profiles (id, email, name, username, onboarded, role, status)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), 'Peserta Baru'),
    new.raw_user_meta_data->>'username',
    false,
    'learner',
    'active'
  )
  on conflict (id) do update set
    email = excluded.email,
    name = coalesce(excluded.name, public.profiles.name),
    username = coalesce(excluded.username, public.profiles.username);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Guard the privileged columns (role, status). The profiles UPDATE policy lets a
-- learner write their own row (needed for XP/progress), so without this a learner
-- could set their own role to 'admin' and open the admin console. This trigger
-- forces role/status back to safe values for any authenticated caller who is not
-- an admin — self-promotion is impossible, whether from the app or a raw API call.
-- Callers with no auth.uid() (service_role / SQL editor / the signup trigger)
-- are unaffected, so admins can still be provisioned directly in the database.
create or replace function public.protect_privileged_profile_fields()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  caller_is_admin boolean;
begin
  if auth.uid() is null then
    return new;
  end if;

  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  ) into caller_is_admin;

  if caller_is_admin then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.role := 'learner';
    new.status := 'active';
  else
    new.role := old.role;
    new.status := old.status;
  end if;

  return new;
end;
$$;

drop trigger if exists protect_privileged_profile_fields on public.profiles;
create trigger protect_privileged_profile_fields
  before insert or update on public.profiles
  for each row execute procedure public.protect_privileged_profile_fields();


-- ============================================================================
-- 2. Contact Submissions Table
-- ============================================================================

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  reply text not null,
  topic text not null,
  message text not null,
  status text not null default 'baru',
  created_at timestamptz not null default now()
);

alter table public.contacts add column if not exists status text not null default 'baru';

alter table public.contacts enable row level security;

drop policy if exists "Anyone can submit contact form" on public.contacts;
drop policy if exists "Authenticated users can view contacts" on public.contacts;
drop policy if exists "Authenticated users can update contact status" on public.contacts;

create policy "Anyone can submit contact form"
  on public.contacts for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can view contacts"
  on public.contacts for select
  to authenticated
  using (true);

create policy "Authenticated users can update contact status"
  on public.contacts for update
  to authenticated
  using (true)
  with check (true);


-- ============================================================================
-- 3. Admin Overrides Store (Content, settings, badges, announcements)
-- ============================================================================

create table if not exists public.admin_store (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.admin_store enable row level security;

drop policy if exists "Anyone can read admin store" on public.admin_store;
drop policy if exists "Authenticated users can insert admin store" on public.admin_store;
drop policy if exists "Authenticated users can update admin store" on public.admin_store;
drop policy if exists "Authenticated users can delete admin store" on public.admin_store;

create policy "Anyone can read admin store"
  on public.admin_store for select
  to anon, authenticated
  using (true);

create policy "Authenticated users can insert admin store"
  on public.admin_store for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update admin store"
  on public.admin_store for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can delete admin store"
  on public.admin_store for delete
  to authenticated
  using (true);
