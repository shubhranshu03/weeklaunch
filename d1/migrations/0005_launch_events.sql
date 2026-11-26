-- Launch analytics: one row per product page view or click to the maker's
-- website, with where the visitor came from. Insert-only; read per maker.
-- Run with: npx wrangler d1 execute weeklaunch --remote --file=d1/migrations/0005_launch_events.sql
create table launch_events (
  id text primary key,
  product_id text not null references products (id) on delete cascade,
  kind text not null check (kind in ('view', 'click')),
  -- google, x, linkedin, reddit, producthunt, indieship, direct, or another site's host
  source text not null default 'direct' check (length(source) <= 60),
  -- Launch day number of the event (Day 1 = Nov 2, 2026)
  day integer not null,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index launch_events_product_idx on launch_events (product_id, day);
