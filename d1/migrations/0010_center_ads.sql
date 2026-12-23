-- Sponsor cards near the top of the home page feed, added by the admin on
-- /admin/ads after the customer has paid. Days are launch-day numbers
-- (src/lib/days.ts); end_day is the last day the ad shows.
create table if not exists center_ads (
  id text primary key,
  brand text not null check (length(brand) between 1 and 60),
  tagline text not null check (length(tagline) between 1 and 60),
  link text not null check (link glob 'http://*' or link glob 'https://*'),
  logo_url text,
  start_day integer not null,
  end_day integer not null,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index if not exists center_ads_days on center_ads (end_day, start_day);
