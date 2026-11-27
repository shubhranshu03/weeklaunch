-- Real "last changed" dates for the sitemap, and IndexNow bookkeeping.

-- When the maker or an admin last edited the listing; null until then
alter table products add column updated_at text;

-- One row per launch day once that day's launches were sent to IndexNow,
-- so it happens only once however many servers are running
create table indexnow_pings (
  day integer primary key,
  urls integer not null default 0,
  at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
