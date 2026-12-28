# ProjectDelta

Software development company website — Building Digital Excellence.

## Setup

See [PROJECTDELTA-SETUP.md](./PROJECTDELTA-SETUP.md) for local setup, Supabase configuration, admin creation, and deployment notes.

## Public content management

After the existing Supabase setup is complete, run [`supabase/public-content-migration.sql`](./supabase/public-content-migration.sql) once in Supabase SQL Editor. This adds the CMS fields and seeds the current public projects and services.

See [PROJECTDELTA-CMS-GUIDE.md](./PROJECTDELTA-CMS-GUIDE.md) for the JSON fields used to publish projects, services, testimonials, blog posts, and homepage hero content.
