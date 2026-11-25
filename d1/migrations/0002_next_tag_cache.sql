-- Used by OpenNext (open-next.config.ts) to remember when a cache tag like
-- "products" was refreshed, so every Cloudflare server sees fresh data at once
CREATE TABLE IF NOT EXISTS revalidations (
  tag TEXT NOT NULL,
  revalidatedAt INTEGER NOT NULL,
  stale INTEGER,
  expire INTEGER DEFAULT NULL,
  UNIQUE (tag) ON CONFLICT REPLACE
);
