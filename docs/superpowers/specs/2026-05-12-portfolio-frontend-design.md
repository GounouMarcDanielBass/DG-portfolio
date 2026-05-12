# Portfolio Frontend — 3D Modern-Dark Design

**Owner:** Gounou Marc Daniel
**Date:** 2026-05-12
**Status:** Design Approved — Ready for Implementation

---

## 1. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Vite + React 18 + TypeScript |
| Routing | React Router v6 (lazy-loaded routes) |
| Styling | Tailwind CSS v4 + shadcn/ui (zinc theme) |
| Animation | framer-motion |
| 3D | `@splinetool/react-spline` (floating interactive scenes) |
| Auth | `@supabase/supabase-js` (direct, sbClient) |
| Icons | lucide-react |
| Data fetching | Custom hooks + native fetch |
| Build | `npm run dev` (HMR), `npm run build` (deploy) |

---

## 2. Routes

| Path | Page | Auth Required | Notes |
|---|---|---|---|
| `/` | Homepage | No | One-page landing, 8 sections |
| `/projects` | Projects Archive | No | Filter + pagination |
| `/blog` | Blog Archive | No | Filter + pagination |
| `/admin` | Admin Dashboard | Yes (admin email only) | CRUD for all models |
| `/settings` | Settings | Yes (any auth user) | Profile + password |

---

## 3. Layout + Component Tree

```
<ThemeProvider>          ← dark/light, localStorage persistence, CSS variables
  <AuthProvider>        ← sbClient init, session state, login/signup/logout
    <Router>
      <Layout>
        <Navbar />      ← mini-nav pattern, logo, theme toggle, auth button/user initials
        <SideNav />     ← fixed left, social links (LinkedIn, GitHub, WhatsApp, Instagram)
        <main>
          <Outlet />    ← page content injected here
        </main>
        <Footer />      ← logo, copyright, social links
        <AuthModal />   ← shadcn dialog, glassmorphism, login/signup tabs
      </Layout>
    </Router>
  </AuthProvider>
</ThemeProvider>
```

### Shared Modals
- **ProjectModal** — project detail: large image, category, title, description, tech tags, Live Demo link, GitHub link
- **BlogModal** — blog detail: image, author, date, title, HTML content, comments section (auth-gated), like button (visual toggle), share buttons (UI only)

---

## 4. Page-by-Page Layout

### 4.1 Homepage (8 sections, top-to-bottom)

1. **Hero** — greeting + name + title + description + 2 CTAs + quick links + Spline 3D scene (right side, floating interactive)
2. **Specializations** — "What I Do" / "My Specializations" — 4 cards with EvervaultCard hover effect, fetched from API, clickable → `/projects?category={slug}`
3. **About** — image (left, with "4 Years Exp" badge) + bio paragraph + biography card + skills progress bars + education card (right)
4. **Projects** — "Recent Work" / "Showcasing My Projects" — latest 3 projects as AnimatedCards, "View All Projects" link
5. **Testimonials** — 3 cards in Swiper-style carousel (autoplay 5s), using TestimonialCarousel component from components guide
6. **Tech Stack Marquee** — infinite horizontal scroll, 12 Devicon icons from CDN
7. **Blog** — "News & Articles" / "Latest from Blog" — latest 3 posts, "Read More Articles" link
8. **Contact** — gradient "Let's Talk" title + contact info + form (name, email, phone, message)

### 4.2 Projects Archive
- Breadcrumb hero + title + project count badge
- Category filter dropdown (populated from specializations API)
- Project grid (3 cols desktop, 2 tablet, 1 mobile)
- Client-side pagination (6 per page)
- URL param support: `?category=slug`

### 4.3 Blog Archive
- Same pattern as projects archive
- Blog cards with image date overlay, author, likes count
- Client-side pagination (6 per page)
- URL param support: `?category=slug`

### 4.4 Admin Dashboard (Protected)
- Fixed sidebar (240px): Logo + navigation tabs + Logout + Back to Site
- 3 tab-based content panels:
  - **Projects** — table (image thumbnail, title, category, edit/delete) + "Add New" → modal form
  - **Blog Posts** — table (image, title, date, edit/delete) + "Add New" → modal form
  - **Specializations** — table (icon, title, slug, edit/delete) + "Add New" → modal form
- Image upload via `/api/upload` (multipart → Supabase Storage)
- Category dropdowns populated from specializations (auto-refresh on new spec)

### 4.5 Settings (Protected)
- Profile form: email (read-only), full name, avatar preview + file upload
- Password form: new password + submit
- Avatar → Supabase Storage → profile update

---

## 5. API Integration

### Config
```typescript
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
const sbClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
```

### Custom Hooks

| Hook | Endpoints | Purpose |
|---|---|---|
| `useAuth()` | Supabase Auth | Session, login, signup, logout |
| `useTheme()` | localStorage | Dark/light toggle, persisted |
| `useProjects()` | `/api/projects` | Fetch all, filter, paginate |
| `usePosts()` | `/api/posts` | Fetch all, filter, paginate |
| `useSpecializations()` | `/api/specializations`, `/api/specializations/stats` | Fetch specs + project counts |
| `useComments(postId)` | `/api/posts/:id/comments` | Fetch + post comments |
| `useProfile(userId)` | `/api/profiles/:id` | Fetch + update profile |

### Data Flow
- Homepage: on mount → fetch specs → fetch projects (latest 3) → fetch posts (latest 3) → render all
- Archive: on mount → fetch all items → filter by category (client-side) → paginate (client-side) → render
- Admin: CRUD actions → API mutate → refetch list → re-render table
- Contact form: POST to `/assets/mail/contact.php` (legacy, functional status unknown)

---

## 6. 3D Integration (Spline)

### Strategy
- `@splinetool/react-spline` with `React.lazy` + `Suspense` for code splitting
- Loading fallback: shimmer/skeleton matching section dimensions
- Component: `<SplineScene sceneUrl="url" className="..." />`

### Placement
| Section | Scene Type | Behavior |
|---|---|---|
| Hero | Main 3D scene (abstract tech geometry) | Floating, responsive, interactive on hover |
| Specializations | Mini scenes per card background | Subtle, low-opacity, decorative |
| Contact | Floating particles/shapes | Ambient background element |

### Error Handling
- Spline's `onError` callback → hide 3D element gracefully
- Fallback: static gradient or geometric CSS art
- If no API key / scene unavailable → component is a no-op

---

## 7. Auth & Security

- Supabase Auth: email + password login/signup
- Admin check: `user.email === ADMIN_EMAIL` (frontend gate — known limitation, matches current behavior)
- Protected routes: `<ProtectedRoute>` wrapper checks auth state, redirects to `/` if unauthorized
- Admin routes: `<AdminRoute>` wrapper checks auth + admin email, redirects to `/` if not admin
- Session persisted via Supabase (auto-refresh tokens)
- Logout clears session → redirects to homepage

---

## 8. Theme System

- Default: dark mode
- Toggle stored in localStorage key `portfolio-theme`
- CSS variables on `<html>` `data-theme` attribute
- Color palette: shadcn zinc theme with muted slate-blue accent
- Tailwind dark mode: `class` strategy

---

## 9. Project Structure

```
portfolio-frontend/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── components.json
├── .env
├── public/
│   ├── favicon.png
│   └── assets/img/        ← logo, illustrations, shapes (migrated from assets/)
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── lib/
    │   ├── api.ts
    │   ├── supabase.ts
    │   └── utils.ts
    ├── hooks/
    │   ├── useAuth.ts
    │   ├── useTheme.ts
    │   ├── useProjects.ts
    │   ├── usePosts.ts
    │   ├── useSpecializations.ts
    │   ├── useComments.ts
    │   └── useProfile.ts
    ├── components/
    │   ├── ui/             ← shadcn primitives
    │   ├── layout/         ← Navbar, SideNav, Footer, Layout
    │   ├── shared/         ← AuthModal, ProjectModal, BlogModal, ThemeToggle,
    │   │                     SplineScene, EvervaultCard, AnimatedCard,
    │   │                     TestimonialCarousel, TechMarquee
    │   └── sections/       ← Hero, Specializations, About, ProjectsSection,
    │                         Testimonials, TechStack, BlogSection, Contact
    ├── pages/
    │   ├── Home.tsx
    │   ├── ProjectsArchive.tsx
    │   ├── BlogArchive.tsx
    │   ├── Admin.tsx
    │   └── Settings.tsx
    └── contexts/
        ├── AuthContext.tsx
        └── ThemeContext.tsx
```

---

## 10. Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| ≤ 480px | Extra small (single column, compact nav) |
| ≤ 767px | Mobile (stack all grids, hamburger menu) |
| ≤ 991px | Tablet (2-column grids) |
| > 991px | Desktop (3-column grids, full nav) |

---

## 11. Key Constraints (From PORTFOLIO-DATA.md)

1. `API_BASE` configurable via env var (`VITE_API_URL`)
2. Admin email must match env + frontend (`marcdanielbassgounou@gmail.com`)
3. Image URLs are full Supabase Storage public URLs
4. Pagination is client-side (6 items per page)
5. Category filtering is client-side, case-insensitive slug match
6. Comments require auth — comment form hidden behind auth gate
7. Like button: visual toggle only (API endpoint exists but not called)
8. Contact form target: `/assets/mail/contact.php` (may need replacement)
9. Spline scenes gracefully handle load failures (no breaking UI)

---

## 12. Implementation Order

1. Project scaffolding (Vite + deps + Tailwind + shadcn + folder structure)
2. Core infrastructure (ThemeContext, AuthContext, supabase client, API lib)
3. Layout shell (Navbar, SideNav, Footer, ThemeToggle)
4. Auth flow (AuthModal, protected routes, admin routes)
5. Homepage sections (top-to-bottom, one by one)
6. Archive pages (projects + blog with filter/pagination)
7. Admin dashboard (3 CRUD tabs)
8. Settings page (profile + password)
9. Spline 3D integration (hero + specs + contact)
10. Image + asset migration
11. Polish (responsive, loading states, error states, animations)