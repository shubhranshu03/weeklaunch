-- WeekLaunch on Cloudflare D1 (SQLite). Same tables as supabase/schema.sql.
-- Sign-in stays on Supabase: profiles.id is the Supabase user id.
--
-- SQLite notes: ids are UUID text made by the app, true/false are 0/1,
-- lists and objects are JSON text, and times are ISO text like 2026-11-25T10:00:00.000Z.

-- Profiles: one per signed-in user, created on first sign-in (src/lib/profiles.ts)
create table profiles (
  id text primary key,
  handle text not null unique
    check (length(handle) between 3 and 20 and handle not glob '*[^a-z0-9_]*'),
  name text not null default '' check (length(name) <= 50),
  avatar_url text,
  bio text not null default '' check (length(bio) <= 160),
  location text not null default '' check (length(location) <= 50),
  website text not null default '' check (length(website) <= 200),
  x_handle text not null default '' check (length(x_handle) <= 30),
  notify text not null default '{"launch":true,"comments":true,"newsletter":false}'
    check (json_valid(notify)),
  -- Blue tick: set when the maker pays for a Premium launch
  verified integer not null default 0 check (verified in (0, 1)),
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Products (launches)
create table products (
  id text primary key,
  slug text not null unique,
  maker_id text references profiles (id) on delete cascade,
  -- Shown when there is no maker account (the sample products)
  maker_name text not null default '',
  name text not null check (length(name) between 1 and 40),
  tagline text not null check (length(tagline) between 10 and 80),
  description text not null default '' check (length(description) <= 1000),
  website text not null,
  tags text not null default '[]' check (json_valid(tags)),
  logo_glyph text not null default '',
  logo_from text not null default '#7c5cff',
  logo_to text not null default '#5a32db',
  logo_fg text,
  logo_url text,
  screenshots text not null default '[]' check (json_valid(screenshots)),
  -- Premium only: up to 5 "Why choose us" points and 5 FAQs ({"q", "a"})
  highlights text not null default '[]'
    check (json_valid(highlights) and json_array_length(highlights) <= 5),
  faqs text not null default '[]'
    check (json_valid(faqs) and json_array_length(faqs) <= 5),
  plan text not null default 'free' check (plan in ('free', 'premium')),
  boosted integer not null default 0 check (boosted in (0, 1)),
  status text not null default 'pending_review'
    check (status in ('pending_payment', 'pending_review', 'approved', 'rejected')),
  launch_year integer not null,
  -- Week 1 is the first week of WeekLaunch (Nov 2 – 8, 2026)
  launch_week integer not null check (launch_week >= 1),
  verified integer not null default 0 check (verified in (0, 1)),
  upvotes_count integer not null default 0,
  comments_count integer not null default 0,
  rating_score real,
  rating_count integer not null default 0,
  -- What it runs on, plus details for Mac apps
  platform text not null default 'web'
    check (platform in ('web', 'mac', 'ios', 'android', 'chrome', 'windows', 'other')),
  price_model text check (price_model is null or price_model in ('free', 'paid', 'freemium')),
  get_from text not null default '[]' check (json_valid(get_from)),
  apple_silicon integer check (apple_silicon is null or apple_silicon in (0, 1)),
  -- When the WeekLaunch badge was found on a free launch's site
  badge_verified_at text,
  -- Shared on 3 platforms: reviewed first
  share_links text not null default '[]'
    check (json_valid(share_links) and json_array_length(share_links) <= 6),
  shared_at text,
  -- A made-up demo launch, shown with a "Sample" tag
  is_sample integer not null default 0 check (is_sample in (0, 1)),
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index products_week_idx on products (launch_year, launch_week) where status = 'approved';
create index products_maker_idx on products (maker_id);
create index products_status_idx on products (status, created_at);

-- Upvotes and comments
create table upvotes (
  product_id text not null references products (id) on delete cascade,
  user_id text not null references profiles (id) on delete cascade,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  primary key (product_id, user_id)
);
create index upvotes_user_idx on upvotes (user_id);

create table comments (
  id text primary key,
  product_id text not null references products (id) on delete cascade,
  user_id text not null references profiles (id) on delete cascade,
  body text not null check (length(body) between 1 and 1000),
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index comments_product_idx on comments (product_id, created_at desc);

-- Keep the counts on products in step (counted up and down, so the
-- starting numbers on the sample products are kept)
create trigger upvotes_count_up after insert on upvotes begin
  update products set upvotes_count = upvotes_count + 1 where id = new.product_id;
end;
create trigger upvotes_count_down after delete on upvotes begin
  update products set upvotes_count = max(0, upvotes_count - 1) where id = old.product_id;
end;
create trigger comments_count_up after insert on comments begin
  update products set comments_count = comments_count + 1 where id = new.product_id;
end;
create trigger comments_count_down after delete on comments begin
  update products set comments_count = max(0, comments_count - 1) where id = old.product_id;
end;

-- Payments (Dodo Payments checkouts)
create table payments (
  id text primary key,
  user_id text references profiles (id) on delete set null,
  product_id text references products (id) on delete set null,
  premium integer not null default 0 check (premium in (0, 1)),
  boost integer not null default 0 check (boost in (0, 1)),
  amount_cents integer not null,
  currency text not null default 'USD',
  status text not null default 'pending'
    check (status in ('pending', 'succeeded', 'failed', 'refunded')),
  checkout_session_id text unique,
  provider_payment_id text unique,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index payments_product_idx on payments (product_id);

-- Done-for-you directory submissions ($49 / $99 / $149)
create table directory_orders (
  id text primary key,
  user_id text references profiles (id) on delete set null,
  package text not null check (package in ('30', '50', '100')),
  product_name text not null check (length(product_name) between 1 and 60),
  website text not null check (length(website) <= 200),
  tagline text not null default '' check (length(tagline) <= 120),
  description text not null default '' check (length(description) <= 1000),
  contact_email text not null default '',
  notes text not null default '' check (length(notes) <= 500),
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'paid', 'in_progress', 'done', 'refunded')),
  amount_cents integer not null,
  currency text not null default 'USD',
  checkout_session_id text unique,
  provider_payment_id text unique,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index directory_orders_user_idx on directory_orders (user_id);

-- Contact page messages, read by admins in /admin
create table contact_messages (
  id text primary key,
  name text not null check (length(name) between 1 and 80),
  email text not null check (length(email) between 3 and 200),
  topic text not null check (length(topic) <= 40),
  message text not null check (length(message) between 10 and 4000),
  -- The Supabase user id when someone was signed in (no link: accounts can go)
  user_id text,
  handled integer not null default 0 check (handled in (0, 1)),
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
create index contact_messages_inbox_idx on contact_messages (handled, created_at desc);

-- One advertiser per TV spot (1 or 2). An empty spot shows "Advertise here".
create table sidebar_ads (
  spot integer primary key check (spot in (1, 2)),
  brand text not null check (length(brand) between 1 and 40),
  tagline text not null check (length(tagline) between 1 and 80),
  details text not null default '' check (length(details) <= 200),
  link text not null check (link glob 'http://*' or link glob 'https://*'),
  logo_url text,
  -- Accent color for the screen, like #3b82f6
  color text not null default '#f2c14e'
    check (length(color) = 7 and substr(color, 1, 1) = '#'
           and lower(substr(color, 2)) not glob '*[^0-9a-f]*'),
  active integer not null default 1 check (active in (0, 1)),
  is_sample integer not null default 0 check (is_sample in (0, 1)),
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
