-- Closes public access to the old Supabase copy of IndieShip's data.
-- The app's data lives in Cloudflare D1; Supabase is only used for sign-in.
-- Run once in Supabase → SQL Editor (project: weeklaunch).
--
-- Deletes nothing: the old rows stay, but the public key can't read or
-- change them. Sign-in, sign-up and password resets keep working.
begin;

-- 1. New sign-ups are no longer copied into the old profiles table
drop trigger if exists on_auth_user_created on auth.users;

-- 2. Visitors and signed-in users lose all access to the old tables
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
alter default privileges in schema public
  revoke all on tables from anon, authenticated;

-- 3. Images go to Cloudflare R2 now: no more uploads or file lists here.
--    (Files already in the bucket still open by their direct link.)
drop policy if exists "Users upload to their own folder" on storage.objects;
drop policy if exists "Users delete their own files" on storage.objects;
drop policy if exists "Media is public" on storage.objects;

commit;

-- Check: this should return no rows
select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated');
