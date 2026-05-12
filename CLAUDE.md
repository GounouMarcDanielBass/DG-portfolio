# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working in this repository.

## Project Overview

Personal portfolio site for Gounou Marc Daniel — AI & Software Engineer. Built on a customized Ventix HTML template, with a Node.js/Express backend and Supabase (PostgreSQL) for database, authentication, and image storage.

## Running the Application

### Backend (API server)
```bash
cd "portfolio-api-v2"
node server.js
```
- Runs on `http://localhost:4000` by default (configurable via `PORT` in `.env`).
- Uses Supabase Service Role key for storage uploads and database operations.
- There are no build steps — it's a plain Node.js/CJS Express server.

### Frontend (static site)
```bash
cd "Ventix v1.0/souce"
npx serve .
```
- Any static file server works. The frontend expects the API at `http://localhost:4000` (hardcoded as `API_BASE` in JS files).
- No build step — plain HTML/CSS/JS served as-is.

### Environment Variables (`portfolio-api-v2/.env`)
```
SUPABASE_URL=...
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
PORT=4000
ADMIN_EMAIL=your_admin_email
FRONTEND_URL=http://localhost:3000
```

## Architecture

### Frontend (`Ventix v1.0/souce/`)
- **Pages**: `index.html` (homepage), `projects.html` (project archive), `blog.html` (blog archive), `admin.html` (admin dashboard), `settings.html` (user settings).
- **Entry point for shared JS**: Every page loads jQuery, Bootstrap, Supabase CDN client, then page-specific scripts. Scripts are loaded both in `<head>` and before `</body>` — this is intentional for the Ventix template's animation libraries.
- **Supabase client variable**: The globally exposed client is `sbClient` (from `auth.js`), **not** `supabase`. Some files also reference `window.supabase` — be careful not to confuse the CDN global with the client instance.

### Key JS Modules (`assets/js/`)
| File | Purpose |
|---|---|
| `auth.js` | Supabase Auth: login, signup, session management, admin check. Creates `sbClient` globally. |
| `theme.js` | Dark/Light theme toggle with localStorage persistence. Auto-init on DOMContentLoaded. |
| `dynamic-projects.js` | Fetches and renders projects on homepage (latest 3) and `projects.html` (all, with pagination). |
| `dynamic-blog.js` | Fetches and renders blog posts on homepage (latest 3) and `blog.html` (all, with pagination). |
| `project-modal.js` | Opens project detail modal. |
| `blog-modal.js` | Opens blog post modal with comments and likes. |
| `admin.js` | Full CRUD for projects, blog posts, and specializations on `admin.html`. Uses `API_BASE` for mutations. |
| `settings.js` | User profile management on `settings.html`. |

### Backend (`portfolio-api-v2/server.js`)
- Single-file Express server. No router separation.
- Uses Multer (memory storage) for image uploads to Supabase Storage bucket `uploads`.
- All endpoints are prefixed with `/api/`.
- **Admin authorization is NOT enforced server-side** — it's checked only on the frontend (via `ADMIN_EMAIL` comparison in `auth.js`). This is a known limitation.

### Database Tables (Supabase PostgreSQL)
- `profiles` — user profiles, linked to `auth.users`, RLS enabled with self-update policy.
- `projects` — portfolio projects (title, category, description, image_url, project_url, tech_stack).
- `posts` — blog posts (title, slug, category, excerpt, content, image_url, author, likes_count).
- `comments` — blog comments (post_id → posts.id, user_name, content, user_id).
- `specializations` — service categories (title, slug, description, icon).

SQL setup scripts: `setup_infrastructure.sql` (tables + seed comments) and `run_this_in_supabase.sql` (specializations seed data).

## Important Conventions

- **API_BASE** is hardcoded as `http://localhost:4000/api` in all frontend JS files. When updating the port, update every JS file that declares it.
- **Admin email** is hardcoded in both `auth.js` (frontend) and `.env` (backend). Changes must be synced.
- **Image URLs** in the database are full Supabase Storage public URLs. On edit forms, the code checks if a new file was selected before overwriting the image URL.
- **Pagination** on archive pages is 6 items per page, implemented client-side in JS.
- **Project categories** and **blog categories** are free-text but typically match `specializations.slug` values. The admin dashboard populates category dropdowns dynamically from the specializations table.
- **No tests exist** — the project has no test suite.

## Common Pitfalls

- The Supabase CDN script exposes `supabase` as a global factory, but the app's client instance is `sbClient`. Some legacy code (e.g., `blog-modal.js` line 110) uses `supabase.auth.getSession()` instead of `sbClient.auth.getSession()` — this happens to work because the CDN global and the client share the same library, but it's inconsistent.
- Modal HTML (project/blog/auth) is duplicated across `index.html`, `projects.html`, `blog.html`, and `admin.html`. When changing modal structure, update all copies.
- `index.html` loads `project-modal.js` and `blog-modal.js` both in `<head>` and at the end of `<body>`. Keep both copies in sync.
