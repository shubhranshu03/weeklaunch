-- Launch analytics (same as Cloudflare D1 migration 0005). Only needed if the
-- site keeps running on Supabase. Run once in Supabase → SQL Editor.
create table if not exists public.launch_events (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  kind text not null check (kind in ('view', 'click')),
  source text not null default 'direct' check (char_length(source) <= 60),
  day int not null,
  created_at timestamptz not null default now()
);
create index if not exists launch_events_product_idx on public.launch_events (product_id, day);
-- Written and read only by the server (service role); no public access
alter table public.launch_events enable row level security;
