-- Admin tools: launches an admin features on the home page, and banned accounts.

-- Last launch day (inclusive) an admin made this launch Featured; null when not
alter table products add column featured_until integer;

-- When an admin banned this account; null when not banned
alter table profiles add column banned_at text;

-- Everything admins do, and blocked attempts to open the admin area
create table admin_log (
  id text primary key,
  user_id text,
  email text not null default '',
  action text not null,
  target text not null default '',
  detail text not null default '',
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index admin_log_time_idx on admin_log (created_at desc);
