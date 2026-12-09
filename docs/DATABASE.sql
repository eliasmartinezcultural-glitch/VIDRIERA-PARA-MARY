-- VIDRIERA · Supabase PostgreSQL schema
-- Run only in a NEW Supabase project after reviewing the security guide.
-- This migration creates the data model and photographer-side RLS.
-- Client access MUST go through the Edge Functions described in API-CONTRACT.md.

create extension if not exists pgcrypto;

create table if not exists public.photographer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.galleries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  client_label text not null default '' check (char_length(client_label) <= 100),
  status text not null default 'draft' check (status in ('draft','active','closed','archived')),
  selection_limit integer not null default 10 check (selection_limit >= 0 and selection_limit <= 500),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_access (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  token_hash text not null unique,
  label text not null default 'Cliente',
  expires_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  original_path text not null unique,
  preview_path text unique,
  original_filename text not null,
  mime_type text not null check (mime_type in ('image/jpeg','image/png','image/webp')),
  byte_size bigint not null check (byte_size > 0),
  display_order integer not null default 0,
  processing_status text not null default 'pending' check (processing_status in ('pending','ready','failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.selections (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  access_id uuid not null references public.gallery_access(id) on delete cascade,
  version integer not null default 1 check (version > 0),
  status text not null default 'draft' check (status in ('draft','confirmed')),
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (gallery_id, access_id, version)
);

create table if not exists public.selection_items (
  selection_id uuid not null references public.selections(id) on delete cascade,
  photo_id uuid not null references public.photos(id) on delete cascade,
  selected_at timestamptz not null default now(),
  primary key (selection_id, photo_id)
);

create table if not exists public.access_events (
  id bigint generated always as identity primary key,
  gallery_id uuid not null references public.galleries(id) on delete cascade,
  event_type text not null check (event_type in ('opened','selection_saved','selection_confirmed','access_denied')),
  created_at timestamptz not null default now()
);

create index if not exists galleries_owner_created_idx on public.galleries(owner_id, created_at desc);
create index if not exists photos_gallery_order_idx on public.photos(gallery_id, display_order);
create index if not exists gallery_access_gallery_idx on public.gallery_access(gallery_id);
create index if not exists selections_gallery_idx on public.selections(gallery_id, created_at desc);
create index if not exists access_events_gallery_created_idx on public.access_events(gallery_id, created_at desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists galleries_set_updated_at on public.galleries;
create trigger galleries_set_updated_at before update on public.galleries
for each row execute function public.set_updated_at();

alter table public.photographer_profiles enable row level security;
alter table public.galleries enable row level security;
alter table public.gallery_access enable row level security;
alter table public.photos enable row level security;
alter table public.selections enable row level security;
alter table public.selection_items enable row level security;
alter table public.access_events enable row level security;

-- Profiles: each photographer reads and updates only their own profile.
drop policy if exists "profile_select_own" on public.photographer_profiles;
create policy "profile_select_own" on public.photographer_profiles
for select to authenticated using (id = auth.uid());
drop policy if exists "profile_insert_own" on public.photographer_profiles;
create policy "profile_insert_own" on public.photographer_profiles
for insert to authenticated with check (id = auth.uid());
drop policy if exists "profile_update_own" on public.photographer_profiles;
create policy "profile_update_own" on public.photographer_profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Galleries: photographer owns every row they can access.
drop policy if exists "galleries_select_own" on public.galleries;
create policy "galleries_select_own" on public.galleries
for select to authenticated using (owner_id = auth.uid());
drop policy if exists "galleries_insert_own" on public.galleries;
create policy "galleries_insert_own" on public.galleries
for insert to authenticated with check (owner_id = auth.uid());
drop policy if exists "galleries_update_own" on public.galleries;
create policy "galleries_update_own" on public.galleries
for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "galleries_delete_own" on public.galleries;
create policy "galleries_delete_own" on public.galleries
for delete to authenticated using (owner_id = auth.uid());

-- Access tokens and client selections are server-managed only.
-- Do not add anon/authenticated policies to these tables.
-- Photographer can inspect their gallery's access links and photos.
drop policy if exists "access_select_owner" on public.gallery_access;
create policy "access_select_owner" on public.gallery_access
for select to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "photos_select_owner" on public.photos;
create policy "photos_select_owner" on public.photos
for select to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "photos_insert_owner" on public.photos;
create policy "photos_insert_owner" on public.photos
for insert to authenticated with check (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "photos_update_owner" on public.photos;
create policy "photos_update_owner" on public.photos
for update to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
) with check (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "photos_delete_owner" on public.photos;
create policy "photos_delete_owner" on public.photos
for delete to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "selections_select_owner" on public.selections;
create policy "selections_select_owner" on public.selections
for select to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);
drop policy if exists "selection_items_select_owner" on public.selection_items;
create policy "selection_items_select_owner" on public.selection_items
for select to authenticated using (
  exists (
    select 1 from public.selections s
    join public.galleries g on g.id = s.gallery_id
    where s.id = selection_id and g.owner_id = auth.uid()
  )
);
drop policy if exists "events_select_owner" on public.access_events;
create policy "events_select_owner" on public.access_events
for select to authenticated using (
  exists (select 1 from public.galleries g where g.id = gallery_id and g.owner_id = auth.uid())
);

-- Storage bucket policies are installed separately, after creating private buckets.
-- The Edge Functions use the service role only on the server. Never put that key in the browser.
