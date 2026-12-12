-- EVERAFTER Supabase Database Schema, Private Media Bucket & Access Control Policies
-- Run inside the Supabase SQL Editor to enable cloud gift persistence & signed media URLs.

create extension if not exists pgcrypto;

-- 1. Core Gifts Table
create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  slug text unique not null,
  -- Capability token allowing recipients to view without logging in when matching ?k=<token>
  access_token text not null default encode(gen_random_bytes(16), 'hex'),
  passcode_hash text,
  occasion text not null default 'birthday',
  mode text not null check (mode in ('animation', '3d')) default '3d',
  template_id text,
  template_name text not null,
  recipient_name text not null,
  sender_name text not null,
  relationship text not null,
  special_date text not null,
  greeting_headline text not null,
  letter_body text not null,
  extra_message text,
  closing_message text not null,
  surprise_title text,
  surprise_subtitle text,
  cake_design text default 'velvet-berry',
  character_choice text default 'teddy',
  decoration_style text default 'balloons-gold',
  theme text not null default 'blush',
  background text not null default 'silk',
  typography text not null default 'serif',
  animation_style text not null,
  music_enabled boolean not null default true,
  song text not null,
  voice_message_path text,
  voice_message_name text,
  video_path text,
  video_filename text,
  friend_wishes jsonb not null default '[]'::jsonb,
  milestones jsonb not null default '[]'::jsonb,
  package_id text not null default 'Premium',
  price numeric not null default 299,
  status text not null check (status in ('draft', 'published')) default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Private Uploaded Photo Memories
create table if not exists public.gift_memories (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references public.gifts(id) on delete cascade,
  storage_path text not null,
  filename text not null,
  caption text not null,
  note text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Payment Orders (Verified server-side via webhook)
create table if not exists public.gift_orders (
  id text primary key,
  gift_id uuid references public.gifts(id) on delete set null,
  owner_id uuid references auth.users(id) on delete set null,
  package_id text not null,
  amount numeric not null,
  currency text not null default 'INR',
  gateway_payment_id text,
  status text not null check (status in ('pending', 'paid', 'failed')) default 'pending',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.gifts enable row level security;
alter table public.gift_memories enable row level security;
alter table public.gift_orders enable row level security;

-- Senders manage their own gifts
create policy "Senders manage own gifts"
  on public.gifts
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- Senders manage their own uploaded photo records
create policy "Senders manage own gift memories"
  on public.gift_memories
  for all
  using (
    exists (
      select 1 from public.gifts g
      where g.id = gift_memories.gift_id and g.owner_id = auth.uid()
    )
  );

-- Senders view their own payment orders
create policy "Senders read own orders"
  on public.gift_orders
  for select
  using (auth.uid() = owner_id);

-- Secure RPC for unauthenticated recipients: requires exact slug AND capability access_token
-- Recipients never need to sign in, while enumerating or scraping other gifts is blocked.
create or replace function public.get_recipient_gift(p_slug text, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_gift public.gifts;
  v_memories jsonb;
begin
  select * into v_gift
  from public.gifts
  where slug = p_slug
    and status = 'published'
    and access_token = p_token
  limit 1;

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(m order by m.sort_order asc), '[]'::jsonb)
  into v_memories
  from public.gift_memories m
  where m.gift_id = v_gift.id;

  return to_jsonb(v_gift) - 'passcode_hash' || jsonb_build_object(
    'memories', v_memories,
    'has_passcode', (v_gift.passcode_hash is not null)
  );
end;
$$;

grant execute on function public.get_recipient_gift(text, text) to anon, authenticated;

-- Private Storage Bucket for photos, voice notes, and celebration videos
insert into storage.buckets (id, name, public)
values ('gift-media', 'gift-media', false)
on conflict (id) do nothing;

-- Only authenticated senders can upload into their own <user_id>/ folder
create policy "Authenticated senders upload private gift media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'gift-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Owners manage own gift media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'gift-media'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
