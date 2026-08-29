-- Supabase Schema for Ngomong! (Kampung Inggris Sardonoharjo)

-- 1. Profiles Table (Learner profile and progress)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default 'Teman Belajar',
  email text,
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
  joined_at timestamptz not null default now(),
  onboarded boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Function and trigger to auto-create profile on auth sign up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, onboarded)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), 'Teman Belajar'),
    false
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. Contact Submissions Table
create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  reply text not null,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

create policy "Anyone can submit contact form"
  on public.contacts for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can view contacts"
  on public.contacts for select
  to authenticated
  using (true);


-- 3. Admin Overrides Store (Content, settings, badges, announcements, users)
create table if not exists public.admin_store (
  key text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.admin_store enable row level security;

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
