-- ProjectDelta: READ-ONLY checks. Nothing here changes schema or data.
-- Run the queries one at a time in the Supabase SQL Editor.

-- 1. Is row level security enabled on every table? (all should be true)
select relname as table_name, relrowsecurity as rls_enabled
from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' order by 1;

-- 2. What does is_admin() actually check? (every admin policy depends on it)
select pg_get_functiondef(oid) from pg_proc
where proname = 'is_admin' and pronamespace = 'public'::regnamespace;

-- 3. Column defaults. contact_messages.status / is_read and quote_requests.status
--    need defaults, or public form submissions will fail.
select table_name, column_name, column_default, is_nullable
from information_schema.columns
where table_schema = 'public' order by table_name, ordinal_position;

-- 4. Check and unique constraints (confirms the allowed status values).
select conrelid::regclass as table_name, conname, pg_get_constraintdef(oid)
from pg_constraint where connamespace = 'public'::regnamespace order by 1, 2;

-- 5. Drafts that are publicly readable right now because published = true.
select 'projects' as table_name, id, title, status from public.projects
where published is true and status <> 'published'
union all
select 'services', id, title, status from public.services
where published is true and status <> 'published';

-- 6. Sample portfolio rows seeded by public-content-migration.sql, if present.
select id, title, slug, status from public.projects
where slug in ('monoline', 'fielddesk', 'northbound', 'arclight');
