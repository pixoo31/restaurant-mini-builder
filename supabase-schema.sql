-- ================================================
-- MenuDrop — Supabase Database Schema
-- Run this in your Supabase SQL editor
-- ================================================

-- Enable UUID extension (usually already enabled)
create extension if not exists "uuid-ossp";

-- ─── restaurants ────────────────────────────────
create table if not exists public.restaurants (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  name        text not null,
  slug        text not null unique,
  description text,
  logo        text,
  whatsapp    text,
  location    text,
  created_at  timestamptz default now() not null
);

-- Indexes
create index if not exists restaurants_user_id_idx on public.restaurants(user_id);
create index if not exists restaurants_slug_idx on public.restaurants(slug);

-- Row Level Security
alter table public.restaurants enable row level security;

-- Policies
create policy "Public read restaurants"
  on public.restaurants for select
  using (true);

create policy "Owner insert restaurant"
  on public.restaurants for insert
  with check (auth.uid() = user_id);

create policy "Owner update restaurant"
  on public.restaurants for update
  using (auth.uid() = user_id);

create policy "Owner delete restaurant"
  on public.restaurants for delete
  using (auth.uid() = user_id);


-- ─── menu_items ─────────────────────────────────
create table if not exists public.menu_items (
  id              uuid primary key default uuid_generate_v4(),
  restaurant_id   uuid not null references public.restaurants(id) on delete cascade,
  name            text not null,
  price           numeric(10, 2) not null default 0,
  description     text,
  image           text,
  created_at      timestamptz default now() not null
);

-- Indexes
create index if not exists menu_items_restaurant_id_idx on public.menu_items(restaurant_id);

-- Row Level Security
alter table public.menu_items enable row level security;

-- Policies
create policy "Public read menu_items"
  on public.menu_items for select
  using (true);

create policy "Owner insert menu_items"
  on public.menu_items for insert
  with check (
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id
        and r.user_id = auth.uid()
    )
  );

create policy "Owner update menu_items"
  on public.menu_items for update
  using (
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id
        and r.user_id = auth.uid()
    )
  );

create policy "Owner delete menu_items"
  on public.menu_items for delete
  using (
    exists (
      select 1 from public.restaurants r
      where r.id = restaurant_id
        and r.user_id = auth.uid()
    )
  );
