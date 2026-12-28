-- PROPOSED, NOT APPLIED. Review, then run in the Supabase SQL Editor.
-- Changes access policies only. No rows or columns are modified or deleted.
--
-- Before running:
--   * Run query 5 in diagnostics.sql. Any row it lists will stop being public.
--   * Confirm the deployed site has SUPABASE_SERVICE_ROLE_KEY set, because the
--     contact and quote forms will then only work through your server.

begin;

-- 1. `published = true` currently exposes rows even when status is 'draft'.
--    The "Public can read published ..." (status) policies remain.
drop policy if exists "Public read published projects" on public.projects;
drop policy if exists "Public read published services" on public.services;

-- 2. Stop direct inserts with the publishable key, which skip validation and
--    rate limiting. The website inserts from the server and is unaffected.
drop policy if exists "Public submit contact" on public.contact_messages;
drop policy if exists "Public submit quote" on public.quote_requests;

commit;

-- ROLLBACK (restores the previous policies):
-- create policy "Public read published projects" on public.projects
--   for select to anon, authenticated using (published = true);
-- create policy "Public read published services" on public.services
--   for select to anon, authenticated using (published = true);
-- create policy "Public submit contact" on public.contact_messages
--   for insert to anon, authenticated with check (true);
-- create policy "Public submit quote" on public.quote_requests
--   for insert to anon, authenticated with check (true);
