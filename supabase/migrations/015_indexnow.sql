-- Real "last changed" dates for the sitemap, and IndexNow bookkeeping.

-- When the maker or an admin last edited the listing; null until then
alter table public.products add column if not exists updated_at timestamptz;

-- One row per launch day once that day's launches were sent to IndexNow.
-- Server only: row level security on, with no policies.
create table if not exists public.indexnow_pings (
  day integer primary key,
  urls integer not null default 0,
  at timestamptz not null default now()
);
alter table public.indexnow_pings enable row level security;
