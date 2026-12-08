-- "Who is it for?", "Problem" and "Solution": three short answers the maker
-- gives when submitting, shown on the product page.
-- Stored as JSON: {"audience": "...", "problem": "...", "solution": "..."}
alter table products add column pitch text;
