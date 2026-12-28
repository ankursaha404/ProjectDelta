-- WARNING: historical script. It does not match the current live database. Do not run it there.
-- (public-content-migration.sql also publishes SAMPLE projects that are not real client work.)
-- ProjectDelta public CMS integration
-- Run once in Supabase SQL Editor before using the public-content integration.

-- Additional fields used by the Projects editor and public project pages.
alter table public.projects
  add column if not exists client text,
  add column if not exists year integer,
  add column if not exists tags text[] not null default '{}',
  add column if not exists service_ids text[] not null default '{}',
  add column if not exists gallery jsonb not null default '[]'::jsonb,
  add column if not exists cover_image_alt text,
  add column if not exists order_index integer not null default 0;

-- Additional fields used by the Services editor and public service pages.
alter table public.services
  add column if not exists category text,
  add column if not exists features jsonb not null default '[]'::jsonb,
  add column if not exists deliverables jsonb not null default '[]'::jsonb,
  add column if not exists process_steps jsonb not null default '[]'::jsonb,
  add column if not exists featured boolean not null default false,
  add column if not exists order_index integer not null default 0;

-- Public homepage can read only the home_hero CMS record.
drop policy if exists "Public can read homepage hero content" on public.site_content;
create policy "Public can read homepage hero content"
  on public.site_content for select to anon, authenticated
  using (content_key = 'home_hero');

-- Ensure the public API roles have table-level SELECT permission.
-- Row Level Security policies above/below still restrict which rows are visible.
grant select on public.projects to anon, authenticated;
grant select on public.services to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant select on public.site_content to anon, authenticated;

-- Seed the current public portfolio content once. Existing slugs are preserved.
insert into public.projects
  (title, slug, client, summary, description, category, year, cover_image, cover_image_alt, tags, featured, order_index, status)
values
  ('Monoline', 'monoline', 'Monoline',
   'A complete identity and web platform for a minimal furniture brand.',
   'Monoline came to us with a strong point of view and no visual language to match it. We built a brand identity and e-commerce platform around restraint: one typeface, one grid, near-infinite variation within it.',
   'branding', 2025, null, 'Monoline brand identity cover',
   array['Branding','Web Development','E-commerce'], true, 1, 'published'),
  ('Fielddesk', 'fielddesk', 'Fielddesk',
   'Product design and design system for a field service management platform.',
   'Fielddesk needed an interface that worked as well on a cracked tablet in a truck as it did in an office. We rebuilt their core product flows and shipped a design system to keep future work consistent.',
   'product', 2025, null, 'Fielddesk product design cover',
   array['Product Design','Design Systems'], true, 2, 'published'),
  ('Northbound', 'northbound', 'Northbound Capital',
   'Brand strategy and identity for an early-stage venture fund.',
   'Northbound needed to signal credibility to institutional LPs while staying approachable to first-time founders. We landed on a strategy and identity that does both.',
   'branding', 2024, null, 'Northbound Capital brand cover',
   array['Strategy','Branding'], true, 3, 'published'),
  ('Arclight', 'arclight', 'Arclight Energy',
   'Marketing site and campaign system for a renewable energy company.',
   'A marketing site and modular campaign system that lets Arclight''s small internal team ship new landing pages without waiting on an agency.',
   'campaign', 2024, null, 'Arclight Energy campaign cover',
   array['Web Development','Campaign'], false, 4, 'published')
on conflict (slug) do nothing;

insert into public.services
  (title, slug, short_description, description, icon, category, features, deliverables, process_steps, featured, order_index, status)
values
  ('Brand Strategy', 'brand-strategy',
   'Positioning, narrative, and voice built on research, not guesswork.',
   'We define who you are, who you''re for, and why it matters. Every strategy engagement starts with research and ends with a decision-making framework your team can use long after we''re gone.',
   'compass', 'strategy',
   '[{"title":"Positioning","description":"A clear, defensible place in the market."},{"title":"Messaging framework","description":"Consistent language across every channel."},{"title":"Naming","description":"Names that hold up under scrutiny."}]'::jsonb,
   '["Brand strategy document","Messaging framework","Positioning statement"]'::jsonb,
   '[{"title":"Discover","description":"Stakeholder interviews and market analysis."},{"title":"Define","description":"Positioning and messaging workshops."},{"title":"Deliver","description":"Documentation your team can act on."}]'::jsonb,
   true, 1, 'published'),
  ('Market Research', 'market-research',
   'Structured insight gathering before a single pixel is designed.',
   'We interview customers, audit competitors, and map the landscape so every downstream decision is grounded in evidence.',
   'search', 'strategy',
   '[{"title":"Competitive audit","description":"A clear-eyed view of the landscape."},{"title":"Customer interviews","description":"Direct signal from the people who matter."},{"title":"Opportunity mapping","description":"Where you can credibly win."}]'::jsonb,
   '["Research report","Opportunity map"]'::jsonb,
   '[{"title":"Scope","description":"Define research questions and audience."},{"title":"Gather","description":"Interviews, surveys, and audits."},{"title":"Synthesize","description":"Findings translated into decisions."}]'::jsonb,
   false, 2, 'published'),
  ('Identity Design', 'identity-design',
   'Visual systems that carry a brand across every surface.',
   'Logo, type, color, and imagery, built as a coherent system rather than a set of disconnected assets.',
   'pen-tool', 'design',
   '[{"title":"Logo & mark","description":"A distinct, ownable identity."},{"title":"Visual system","description":"Type, color, and imagery guidelines."},{"title":"Brand guidelines","description":"Documentation for consistent use."}]'::jsonb,
   '["Logo suite","Brand guidelines","Asset library"]'::jsonb,
   '[{"title":"Explore","description":"Concept directions grounded in strategy."},{"title":"Refine","description":"Iterate toward a final system."},{"title":"Systemize","description":"Guidelines and usable assets."}]'::jsonb,
   true, 3, 'published'),
  ('Product Design', 'product-design',
   'Interfaces designed around how people actually work.',
   'We design product experiences end to end: information architecture, interaction design, and the interface details that make software feel considered.',
   'layers', 'design',
   '[{"title":"UX architecture","description":"Structure that matches user goals."},{"title":"Interface design","description":"Detailed, production-ready screens."},{"title":"Prototyping","description":"Testable before it''s built."}]'::jsonb,
   '["UX flows","High-fidelity UI","Interactive prototype"]'::jsonb,
   '[{"title":"Map","description":"User flows and information architecture."},{"title":"Design","description":"Interface design at high fidelity."},{"title":"Validate","description":"Prototype and test with real users."}]'::jsonb,
   true, 4, 'published'),
  ('Web Development', 'web-development',
   'Fast, accessible, and built on a modern stack.',
   'We build the sites and products we design, using a modern, maintainable stack so performance and accessibility are never an afterthought.',
   'code', 'development',
   '[{"title":"Frontend engineering","description":"Modern, maintainable code."},{"title":"Performance","description":"Fast by default, not by patch."},{"title":"Accessibility","description":"Built for every user."}]'::jsonb,
   '["Production codebase","Deployment pipeline"]'::jsonb,
   '[{"title":"Architect","description":"Technical planning and setup."},{"title":"Build","description":"Iterative development with review."},{"title":"Ship","description":"Launch, monitor, and hand off."}]'::jsonb,
   true, 5, 'published'),
  ('Design Systems', 'design-systems',
   'Reusable foundations that keep teams moving fast.',
   'Component libraries and documentation that let design and engineering ship consistent work without starting from scratch each time.',
   'layers', 'development',
   '[{"title":"Component library","description":"Reusable, documented components."},{"title":"Design tokens","description":"A single source of truth for style."},{"title":"Documentation","description":"Clear usage guidance for teams."}]'::jsonb,
   '["Component library","Token documentation"]'::jsonb,
   '[{"title":"Audit","description":"Inventory existing patterns."},{"title":"Build","description":"Tokens and components."},{"title":"Document","description":"Guidance for adoption."}]'::jsonb,
   false, 6, 'published'),
  ('Digital Marketing', 'digital-marketing',
   'Campaigns and content that turn attention into measurable growth.',
   'We help businesses reach the right audience through practical digital campaigns, search visibility, content, and performance measurement.',
   'trending-up', 'growth',
   '[{"title":"Campaign planning","description":"Clear goals, audience, and channel strategy."},{"title":"Search visibility","description":"Technical and on-page foundations for discovery."},{"title":"Performance reporting","description":"Understand results and improve what works."}]'::jsonb,
   '["Campaign plan","Content and channel recommendations","Performance report"]'::jsonb,
   '[{"title":"Audit","description":"Review your audience, channels, and current performance."},{"title":"Launch","description":"Build and run focused campaigns."},{"title":"Optimize","description":"Measure outcomes and refine the approach."}]'::jsonb,
   true, 7, 'published')
on conflict (slug) do nothing;

-- Optional example homepage hero content. Edit this JSON from Admin > Website content.
insert into public.site_content (content_key, content_value)
values (
  'home_hero',
  '{
    "eyebrow":"Building Digital Excellence",
    "title":"We build brands and products people remember.",
    "description":"We design and develop thoughtful digital experiences for ambitious businesses.",
    "primary_label":"Get a Quote",
    "primary_href":"/quote",
    "secondary_label":"View our work",
    "secondary_href":"/projects"
  }'::jsonb
)
on conflict (content_key) do nothing;
