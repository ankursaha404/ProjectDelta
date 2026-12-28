-- ProjectDelta: repair public read permissions for published CMS content.
-- Safe to run more than once. RLS policies remain in force.
grant select on public.projects to anon, authenticated;
grant select on public.services to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant select on public.site_content to anon, authenticated;
