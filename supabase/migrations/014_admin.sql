-- Admin tools: launches an admin features on the home page, and banned accounts.

-- Last launch day (inclusive) an admin made this launch Featured; null when not
alter table public.products add column if not exists featured_until integer;

-- When an admin banned this account; null when not banned
alter table public.profiles add column if not exists banned_at timestamptz;

-- Everything admins do, and blocked attempts to open the admin area.
-- Server only: row level security on, with no policies.
create table if not exists public.admin_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  email text not null default '',
  action text not null,
  target text not null default '',
  detail text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists admin_log_time_idx on public.admin_log (created_at desc);
alter table public.admin_log enable row level security;
