# ProjectDelta Public CMS Guide

## Before you start

Your live database is already set up. Do not run `schema.sql` or `public-content-migration.sql` against it.
In the Admin Dashboard, choose a tab, click **Insert template**, fill it in and click **Create record**.
Changes appear on the public site immediately (edits made directly in Supabase can take about 30 seconds).

## Publishing projects

In Admin Dashboard > Projects, create or edit a JSON record with these columns:

```json
{
  "title": "Project title",
  "slug": "project-title",
  "client": "Client name",
  "summary": "Short card summary",
  "description": "Full project description",
  "category": "web",
  "year": 2026,
  "cover_image": "/your-image.jpg",
  "cover_image_alt": "Description of the project image",
  "tags": ["Next.js", "Supabase"],
  "featured": true,
  "order_index": 1,
  "status": "published"
}
```

Allowed project categories: `branding`, `web`, `product`, `campaign`.
Images: a file in the app's `public` folder (path beginning with `/`), or a public Supabase Storage URL from your own project. Other hosts show the placeholder.

## Publishing services

In Admin Dashboard > Services, use:

```json
{
  "title": "Web Development",
  "slug": "web-development",
  "short_description": "Fast, accessible websites and products.",
  "description": "Full service description.",
  "icon": "code",
  "category": "development",
  "features": [
    { "title": "Frontend", "description": "Modern interfaces." }
  ],
  "deliverables": ["Production website", "Source code"],
  "process_steps": [
    { "title": "Plan", "description": "Define requirements." }
  ],
  "featured": true,
  "order_index": 1,
  "status": "published"
}
```

Allowed icons: `compass`, `layers`, `code`, `trending-up`, `pen-tool`, `search`.
Allowed categories: `strategy`, `design`, `development`, `growth`.

## Publishing testimonials

Columns: `client_name`, `client_role`, `content`, `rating` (1–5 or null), `published`.
Set `published` to `true`. Only publish real client feedback with permission.

## Publishing blog posts

Use:
`title`, `slug`, `excerpt`, `content`, `cover_image`, `status`, `published_at`.
Set `status` to `published`. `published_at` is filled in automatically if left empty.

## Editing homepage hero

In Admin Dashboard > Website content, create/edit the row with:

- `content_key`: `home_hero`
- `content_value`:

```json
{
  "eyebrow": "Building Digital Excellence",
  "title": "We build brands and products people remember.",
  "description": "A short homepage introduction.",
  "primary_label": "Start a project",
  "primary_href": "/contact",
  "secondary_label": "View our work",
  "secondary_href": "/projects"
}
```

Only the `home_hero` key is publicly readable. Keep links on your own site (for example `/quote`, `/projects`).
