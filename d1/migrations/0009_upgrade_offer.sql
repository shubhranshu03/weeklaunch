-- When the "go live today with Premium" reminder was emailed for a free launch
-- (the day before it launches), so each launch gets it only once.
alter table products add column upgrade_offer_at text;
