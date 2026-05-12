# Portfolio Full Redesign — Design Specification

**Author:** Claude Code
**Date:** 2026-05-11
**Status:** Approved
**Tech Stack:** Vanilla HTML/CSS/JS (no framework, no build step)

---

## Context

The current portfolio (`Ventix v1.0/souce/`) is a fully functional portfolio with a Node.js/Express backend and Supabase database, but the frontend is broken (missing `design-system.css`, `components.js`, `app.js`). The current visual style uses a green accent on dark backgrounds with the Ventix template layout.

The user wants a **complete visual redesign** keeping:
- Same 5 pages: homepage, projects archive, blog archive, admin, settings
- Same 8 homepage sections: Hero, Services, About, Projects, Testimonials, Tech Stack, Blog, Contact
- Same Ventix layout pattern: side navbar + one-page scroll homepage
- All current dynamic functionality (API data loading, auth, pagination, filtering, modals)

Changes:
- **Visual style:** Purple-blue glassmorphism (replacing current green accent)
- **Typography:** DM Serif Display (display) + Manrope (body) (replacing Inter + Space Grotesk)
- **File organization:** Clean separation of CSS/JS into logical modules
- **Build approach:** New `new-frontend/` directory alongside current site (old untouched)

---

## Architecture

```
new-frontend/
├── index.html              # Homepage — all 8 sections, one-page scroll
├── projects.html           # Projects archive — filter + pagination
├── blog.html               # Blog archive — filter + pagination
├── admin.html              # Admin dashboard — projects, posts, specializations CRUD
├── settings.html           # User settings — profile + password
├── css/
│   ├── design-tokens.css   # CSS custom properties (colors, spacing, typography, transitions)
│   ├── ventix-layout.css   # Side navbar, one-page scroll layout (based on Ventix pattern)
│   ├── glass.css           # Glassmorphism components: cards, panels, overlays, headers
│   ├── components.css      # Buttons, inputs, badges, pagination, dropdowns, forms
│   ├── animations.css      # Scroll reveal, hover effects, ambient background motion
│   └── sections.css        # Homepage section-specific styles
├── js/
│   ├── api.js              # Single API wrapper — all fetch calls, API_BASE from config
│   ├── components.js       # Shared UI rendering functions: header, footer, side nav, modals
│   ├── auth.js             # Supabase client, login/signup/logout, admin gate
│   ├── theme.js            # Dark/light toggle with localStorage persistence
│   ├── home.js             # Homepage: hero typing, services, projects preview, testimonials, tech marquee, blog preview, contact
│   ├── archive.js          # Shared archive logic: pagination, filtering, card grid
│   ├── project-modal.js    # Project details modal
│   ├── blog-modal.js       # Blog details modal + comments + likes
│   ├── admin.js            # Full CRUD for projects, blog posts, specializations
│   ├── settings.js         # Profile form + avatar upload + password change
│   ── init.js             # Page detection + module initialization router
└── assets/
    └── img/                # Copy from Ventix v1.0/souce/assets/img/
```

---

## Color Palette

| Token | Dark Value | Light Value | Usage |
|---|---|---|---|
| `--bg-body` | `#0a0a0f` | `#f2f1f6` | Page background |
| `--bg-card` | `rgba(255,255,255,0.03)` | `rgba(255,255,255,0.7)` | Card surfaces |
| `--glass-bg` | `rgba(255,255,255,0.05)` | `rgba(255,255,255,0.5)` | Glass overlays |
| `--glass-border` | `rgba(255,255,255,0.08)` | `rgba(0,0,0,0.08)` | Borders, separators |
| `--glass-border-hover` | `rgba(255,255,255,0.15)` | `rgba(0,0,0,0.15)` | Hover state borders |
| `--accent-1` | `#7c3aed` | `#7c3aed` | Primary accent (purple) |
| `--accent-2` | `#3b82f6` | `#3b82f6` | Secondary accent (blue) |
| `--accent-glow` | `rgba(124,58,237,0.4)` | `rgba(124,58,237,0.2)` | Glow effects |
| `--text-primary` | `#f1f0f5` | `#1a1a2e` | Main text |
| `--text-secondary` | `rgba(241,240,245,0.65)` | `rgba(26,26,46,0.65)` | Secondary text |
| `--text-muted` | `rgba(241,240,245,0.35)` | `rgba(26,26,46,0.35)` | Muted text |

---

## Typography

| Role | Font | Weights | Usage |
|---|---|---|---|
| Display | DM Serif Display | 400 | Hero name, section headings, logo, testimonial names |
| Body | Manrope | 300, 400, 500, 600, 700 | All body text, navigation, buttons, forms |

Gradient text uses `background: linear-gradient(135deg, var(--accent-1), var(--accent-2))` clipped to text.

---

## Layout: Side Navbar Pattern

Based on Ventix one-page scroll pattern:
- Fixed left sidebar (240px) with logo, nav links (Home, Services, Portfolio, Blog, Contact), social icons, and theme toggle
- Right content area scrolls, sections stack full-width
- Each section has full viewport width, contained content inside `max-width: 1200px`
- Side nav collapses to top bar on mobile (< 900px)

### Section Order (index.html)

1. **Hero** — greeting badge, "Hello, I'm", name (DM Serif Display), "AI & Software Engineer" (gradient, italic), description, CTA buttons, right illustration with glass card frame
2. **Services** — section label "What I Do", heading "My Specializations", 4-5 glass cards from specializations API with project count badges
3. **About** — section label "About Me", heading "I develop software that helps people", 2-col layout (left: profile image with "4 Years Exp" badge, right: bio paragraph, biography card, skills bars, education card)
4. **Projects** — section label "Recent Work", heading "Showcasing My Projects", 3 latest project cards with image, category, title, tech tags, "View All Projects" button
5. **Testimonials** — section label "Testimonials", heading "Customer Feedback", 3 hardcoded testimonial cards in Swiper carousel with avatars
6. **Tech Stack** — section label "Tech Stack", heading "My Professional Tech Stack & Tools", infinite marquee with 12 devicon icons duplicated
7. **Blog** — section label "News & Articles", heading "Latest from Blog", 3 latest blog cards with image, date overlay, category, title, author, likes, "Read More" button
8. **Contact** — section label "Get In Touch", heading "Let's Talk" (gradient), 2-col layout (left: phone, location, email, right: name/email/phone/message form)

---

## Component Specifications

### Glass Cards
```css
background: var(--glass-bg);
border: 1px solid var(--glass-border);
border-radius: var(--radius-md);
backdrop-filter: blur(16px);
-webkit-backdrop-filter: blur(16px);
transition: all 0.3s cubic-bezier(0.25, 0.46, 0.46, 0.96);
```
Hover: `border-color: var(--glass-border-hover); transform: translateY(-4px); box-shadow: var(--shadow-card);`
Optional top gradient line on hover.

### Buttons
- `.btn-primary`: gradient background (accent-1→accent-2), white text, glow shadow
- `.btn-ghost`: glass background, glass border, muted text
- `.btn-sm`: smaller padding for badges and small actions

### Badges / Tags
- Category badges: small rounded pills with accent background and 0.08 alpha
- Tech tags: glass cards with subtle border, muted text, 0.68rem

### Inputs (Forms)
- Glass background, glass border, focus: `border-color: accent-1` + glow ring
- Placeholder: text-muted color

### Pagination
- Numbered buttons, glass style, active state: gradient background
- "Previous" / "Next" navigation

### Modals
- Dark glass backdrop: `rgba(10,10,15,0.92)` with `backdrop-filter: blur(8px)`
- Modal content: glass card, large radius (var(--radius-lg)), max-width xl
- Scale reveal animation on open

### Side Navigation
- Fixed left sidebar, 240px width, glass background with blur
- Logo at top, vertical nav links with hover gradient underline
- Social icons at bottom (LinkedIn, GitHub, WhatsApp, Email)
- Theme toggle (dark/light icon)
- Collapses to hamburger top nav on mobile

---

## Animation Specifications

All animations are CSS-based, no GSAP/GSAP dependencies needed for core functionality.

| Animation | Duration | Easing | Trigger |
|---|---|---|---|
| Scroll reveal (fade-up) | 0.7s | ease | IntersectionObserver, threshold 0.1 |
| Card hover lift | 0.3s | cubic-bezier | hover |
| Button hover lift | 0.3s | cubic-bezier | hover |
| Ambient background drift | 20s | ease-in-out infinite alternate | page load |
| Tech marquee scroll | linear | infinite loop | page load |
| Floating badges | 4s | ease-in-out infinite | page load (hero card) |
| Nav link hover underline | 0.3s | ease | hover |
| Testimonial carousel | 5s interval | smooth slide | autoplay |
| Staggered reveal | 0.1s delay per item | — | parent visible |

---

## Data Flow

### Page Load Flow
```
index.html loads
  → init.js detects page
  → home.js fires homepage init
  → api.js fetches specializations/stats (for service cards)
  → api.js fetches 3 latest projects
  → api.js fetches 3 latest blog posts
  → components.js renders header, side nav, footer
  → testimonial carousel initialized (Swiper.js)
  → tech marquee initialized
  → scroll reveal observer initialized
```

### Filter Flow (archive pages)
```
User selects category from dropdown
  → archive.js resets to page 1
  → archive.js filters items by category (client-side)
  → archive.js renders current page of filtered results
  → pagination buttons updated
```

### Modal Flow
```
User clicks project/blog card
  → Bootstrap modal event triggers
  → project-modal.js / blog-modal.js reads data-* attributes
  → Populates modal content
  → For blog: fetches comments via API, checks auth for comment form
  → Applies scale-in animation
```

### Auth Flow
```
User clicks Sign In
  → Auth modal opens (components.js renders)
  → Login uses Supabase auth via auth.js
  → On success: updateAuthUI() shows initials, hides login btn
  → Admin email → redirect to admin.html
  → Regular user → stay on page
  → Logout → clear session, reload page
```

---

## API Integration

All API calls go through `js/api.js`. Single point of failure for API_BASE configuration.

```js
const API_BASE = 'http://localhost:4000/api';
// Exported fetch wrappers:
// getProjects(), getProject(id), createProject(), updateProject(), deleteProject()
// getPosts(), getPost(id), getPostBySlug(slug), createPost(), updatePost(), deletePost(), likePost(id)
// getComments(postId), createComment(postId, data)
// getSpecializations(), getSpecializationsWithStats()
// createSpecialization(), updateSpecialization(), deleteSpecialization()
// getProfile(id), updateProfile(id, data)
// uploadImage(file)
```

**API_BASE** is a single constant at the top of `api.js`. No hardcoded URLs elsewhere.

---

## Error Handling

- Loading states: spinner with "Loading..." text shown during fetch
- Error states: "Could not load. Ensure API is running." with retry button
- Failed image upload: "Upload failed." toast message
- Auth errors: Supabase error message shown in auth modal
- Empty data: "No items found" placeholder with appropriate icon

---

## Files to Modify vs Create

All new files created in `new-frontend/`. Existing `Ventix v1.0/souce/` and `portfolio-api-v2/` are untouched.

**Copied from Ventix:**
- `assets/img/` — all images, logos, illustrations
- Font Awesome 5 Pro icons (used in services spec icons)
- Swiper.js for testimonial carousel

**New files based on PORTFOLIO-DATA.md:**
- All HTML, CSS, JS files listed in Architecture section
- Personal data from Section 1 (name, bio, contact, education, skills)
- Testimonials from Section 9.2
- Specializations seed data from Section 9.1
- Pricing plans from Section 9.3 (NOT included in homepage sections — kept as reference data)

---

## Testing / Verification

1. Backend running on port 4000 — verify `curl http://localhost:4000/api/projects` returns data
2. Frontend on dev server — verify all pages load with correct layouts
3. Auth: login with email `marcdanielbassgounou@gmail.com`, verify redirect to admin
4. Admin: create/edit/delete a project, blog post, and specialization
5. Projects archive: filter by category, paginate
6. Blog archive: filter, paginate, open post modal, post comment
7. Theme toggle: dark → light → dark, verify preference persists
8. Responsive: test at 1200px, 768px, 480px — side nav collapse, grid reflow
9. Contact form: verify submission
10. Tech stack marquee: verify infinite smooth scroll

---

## Backend Compatibility

- Backend API remains **unchanged** — all endpoints, methods, request/response shapes same
- API_BASE: `http://localhost:4000/api`
- Supabase project: `https://irojjbgaikmtbjtjftnm.supabase.co`
- Image upload: Supabase Storage bucket `uploads`
