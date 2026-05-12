# PORTFOLIO COMPLETE REFERENCE DATA

**Owner:** Gounou Marc Daniel
**Last site update:** May 2026
**Purpose:** Master reference file for rebuilding/customizing a new portfolio frontend. Contains ALL personal data, content, features, and logic that must be preserved regardless of template or technology used.

---

## TABLE OF CONTENTS

1. [Personal Information](#1-personal-information)
2. [Site Structure & Pages](#2-site-structure--pages)
3. [Page-by-Page Content & Layout](#3-page-by-page-content--layout)
4. [Features & Functionality (Language-Agnostic)](#4-features--functionality-language-agnostic)
5. [Logic & Behavioral Specifications](#5-logic--behavioral-specifications)
6. [Data Models](#6-data-models)
7. [API Contract](#7-api-contract)
8. [Design System](#8-design-system)
9. [Content Library](#9-content-library)
10. [Files & Assets Checklist](#10-files--assets-checklist)

---

## 1. PERSONAL INFORMATION

### Identity
- **Full Name:** Gounou Marc Daniel
- **Professional Title:** AI & Software Engineer
- **Tagline:** Fullstack & Mobile Developer
- **Profile Initials:** MD

### Bio / About
> Motivated Software Engineering graduate with strong experience in AI, mobile development, and environmental projects. Passionate about using technology to solve air pollution problems in Africa. I built AERIS, a real air quality system that helps families breathe safer air. I am ready to learn Artificial Intelligence at Master level and create useful solutions for my country.

### Contact
- **Email:** marcdanielbassgounou@gmail.com
- **Phone:** +237 695 469 798
- **Location:** Yaoundé, Cameroon
- **LinkedIn:** https://linkedin.com/in/gounou-marc-daniel
- **GitHub:** https://github.com/GounouMarcDanielBass
- **WhatsApp:** https://wa.me/237695469798

### Education
- **Degree:** B.Sc. Software Engineering
- **School:** CABMY high school college (2016-2022), and The ICT University (affiliated with Univ. of Buea), Cameroon (2022-2025)

### Other Interests
- Professional musician (7 years experience)

### Skills
| Skill | Level | Icon |
|---|---|---|
| Mobile Development (Flutter & Dart) | 95% | `fab fa-google` |
| Full-Stack Development (React, Node.js, MySQL) | 90% | `fab fa-react` |
| AI & Machine Learning (Python) | 85% | `fab fa-python` |

### Tech Stack (complete list)
Flutter, React, Node.js, Python, MySQL, Supabase, Arduino, Docker, Firebase, TailwindCSS, GitHub, AWS

### Years of Experience
- 4+ years

---

## 2. SITE STRUCTURE & PAGES

The portfolio has **5 pages** plus shared components:

| # | Page | URL | Purpose |
|---|---|---|---|
| 1 | **Homepage** | `index.html` | One-page landing with all sections |
| 2 | **Projects** | `projects.html` | Full project listing with pagination & filtering |
| 3 | **Blog** | `blog.html` | Full blog listing with pagination & filtering |
| 4 | **Admin Dashboard** | `admin.html` | Management interface (admin-only) |
| 5 | **Settings** | `settings.html` | User profile management |

### Shared Components (present on every page)
- **Header/Navbar:** Site logo + navigation links + theme toggle + auth button / user initials
- **Side Navigation:** Vertical side bar with social links (LinkedIn, GitHub, WhatsApp, Instagram)
- **Auth Modal:** Login/Signup popup
- **Project Modal:** Project detail popup
- **Blog Modal:** Blog post detail popup with comments & likes
- **Footer:** Copyright, social links

---

## 3. PAGE-BY-PAGE CONTENT & LAYOUT

### 3.1 HOMEPAGE (index.html) — One-Page Layout

Sections appear top-to-bottom in this order:

#### Section 1: HERO (#home)
- Greeting text: "Hey 👋, I'm"
- Full name: "GOUNOU MARC DANIEL" (large, prominent)
- Title: "AI & Software Engineer" (gradient text)
- Subtitle: "Fullstack & Mobile Developer"
- Description paragraph: "Motivated Software Engineering graduate with strong experience in AI and mobile development. I use AI technologies to solve real-world problems and build exceptional digital products."
- Two CTA buttons: "View Projects" (links to #portfolio) + "Download CV" (alert placeholder)
- Three quick links: Services →, Projects →, About →
- Right side: Hero illustration image (`assets/img/illustration/1.png`)
- Scroll indicator at bottom (mouse icon + "Scroll")

#### Section 2: SPECIALIZATIONS (#services) — "What I Do"
- Section subtitle: "What I Do"
- Section title: "My Specializations"
- Dynamic cards loaded from API (`/api/specializations/stats`)
- Each card shows: icon, title, description (2 lines max), project count badge
- Cards are clickable → navigate to `projects.html?category={slug}`
- Also includes a modal with a generic "Dedicated Software Engineering Solutions" description

#### Section 3: ABOUT (#about)
- Section subtitle: "About Me"
- Section title: "I develop software that helps people"
- Left: `assets/img/illustration/2.jpg` with "4 Years Exp" floating badge
- Right side contains:
  - About paragraph (see Personal Information)
  - **Biography card:** Name, Email, Phone, Other Interest (Professional musician)
  - **Skills card:** Flutter 95%, React/Node 90%, Python/AI 85% (with progress bars)
  - **Education card:** B.Sc. Software Engineering, ICT University, 2022-2025

#### Section 4: PROJECTS (#portfolio) — "Recent Work"
- Section subtitle: "Recent Work"
- Section title: "Showcasing My Projects"
- Shows **latest 3 projects** from the database
- Each project card: image, category badge, title, tech stack tags
- "View All Projects →" button at bottom → links to `projects.html`

#### Section 5: TESTIMONIALS
- Title: "Customer Feedback"
- 3 testimonial cards in a carousel/slider:
  1. **Arnaud D.** — Tech Lead, StartupInc — "Marc Daniel developed an incredibly responsive MVP for our e-commerce platform using Flutter and Node.js..."
  2. **Michelle N.** — Project Manager — "The AERIS air quality monitoring system he built is phenomenal..."
  3. **Cedric B.** — Data Scientist — "Marc is an exceptionally fast learner. He delivered clean, fully documented, and robust code..."

#### Section 6: TECH STACK (Marquee)
- Title: "My Professional Tech Stack & Tools"
- Infinite horizontal scrolling marquee with all 12 tech icons
- Icons loaded from `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/`
- Technologies: Flutter, React, Node.js, Python, MySQL, Supabase, Arduino, Docker, Firebase, TailwindCSS, GitHub, AWS

#### Section 7: BLOG (#blog) — "News & Articles"
- Section subtitle: "News & Articles"
- Section title: "Latest from Blog"
- Shows **latest 3 blog posts** from the database
- Each card: image with date overlay, category badge, title, author, likes count
- "Read More Articles →" button at bottom → links to `blog.html`

#### Section 8: CONTACT (#contact)
- Title: "Let's Talk" (gradient text)
- Phone link: +237 695 469 798
- Location: Yaoundé, Cameroon
- Email link: marcdanielbassgounou@gmail.com
- Contact form: Name, Email (required), Phone, Message textarea (required), Submit button "Get in Touch"

#### Footer
- Logo
- Copyright: "© 2026 Gounou Marc Daniel. All Rights Reserved"
- Social links: LinkedIn, GitHub, Email

---

### 3.2 PROJECTS ARCHIVE (projects.html)

- **Breadcrumb:** Home / Portfolio, Title: "Project Archive", Badge: "{X} Projects"
- **Category Filter:** Dropdown select, populated dynamically from Specializations
- **Project Grid:** All projects, 6 per page
- **Each card:** Image, category badge, title (clickable → opens modal), tech tags
- **Pagination:** Numbered buttons, client-side
- Same header, side nav, footer, and modals as homepage

---

### 3.3 BLOG ARCHIVE (blog.html)

- **Breadcrumb:** Home / Blog, Title: "Blog Archive", Badge: "Articles & Insights"
- **Category Filter:** Dropdown select, populated dynamically from Specializations
- **Blog Grid:** All posts, 6 per page
- **Each card:** Image with date overlay (day + month), category badge, title (clickable → opens modal), author, likes count
- **Pagination:** Numbered buttons, client-side
- Same header, side nav, footer, and modals as homepage

---

### 3.4 ADMIN DASHBOARD (admin.html) — Admin Only

- Access: only when logged in with email `marcdanielbassgounou@gmail.com`
- **Sidebar navigation:** Projects | Blog Posts | Specializations | Logout | Back to Site
- **Tab-based content** (switchAdminTab function):

#### Projects Tab
- Table with columns: Image (thumbnail), Title, Category, Actions (Edit / Delete)
- "Add New Project" button opens modal
- **Project Form fields:** Title, Category (dropdown from Specializations), Cover Image (file), Tech Stack (comma-separated text), Live URL, Description
- Submit creates/updates via API
- Edit fetches single project and fills form
- Delete confirms before removing

#### Blog Posts Tab
- Table: Image, Title, Date, Actions (Edit / Delete)
- "Add New Post" button opens modal
- **Blog Form fields:** Title, Slug, Category (dropdown), Cover Image (file), Excerpt, Content (HTML)
- Submit creates/updates via API

#### Specializations Tab
- Table: Icon, Title, Slug, Actions (Edit / Delete)
- "Add Specialization" button opens modal
- **Spec Form fields:** Title, Slug, Icon CSS Class (e.g. `fab fa-react`), Description
- Submitting new spec reloads all dropdowns site-wide

---

### 3.5 SETTINGS PAGE (settings.html)

- Access: any logged-in user (redirects to homepage if not authenticated)
- **Profile form:** Email (read-only), Full Name, Avatar image preview + file upload
- **Password form:** New password field + submit
- Avatar upload → image uploaded to Supabase Storage → URL saved to profile

---

## 4. FEATURES & FUNCTIONALITY (Language-Agnostic)

### 4.1 Dynamic Content Loading
- All projects and blog posts are fetched from a backend API in real-time
- Homepage shows latest 3 items; archive pages show all with pagination
- Loading spinners shown while data loads
- Error states: "Could not load. Ensure API is running."

### 4.2 Category Filtering
- Both projects and blog pages have a category filter dropdown
- Dropdown categories are populated dynamically from the Specializations data
- "All Categories" option shows everything
- Filtering is client-side (all data loaded, then filtered in-browser)
- URL parameter `?category={slug}` can auto-select a filter on page load

### 4.3 Pagination
- Active only on archive pages (projects.html, blog.html)
- 6 items per page
- Numbered page buttons
- Resets to page 1 when filter changes

### 4.4 Project Detail Modal
- Triggered by clicking a project title/card
- Displays: large image, category badge, title, description, tech tags, Live Demo link, GitHub link
- Links hidden if URL is '#' or empty

### 4.5 Blog Post Modal
- Triggered by clicking a blog post card
- Displays: large image, author, date, title, full content (HTML)
- **Comments section:** Lists existing comments; authenticated users can post new comments
- **Like button:** Toggle visual state (not persisted to DB in current implementation)
- Share buttons (Twitter, LinkedIn, link) — UI only, not functional

### 4.6 Authentication
- Login/Signup modal available on every page
- Login with email + password via Supabase Auth
- Signup sends verification email
- On login: admin email → redirect to admin.html; regular user → stay on page + update UI
- User initials shown in header (fetched from profile full_name or email fallback)
- Admin initials link → admin.html; User initials → settings.html
- Logout available in admin sidebar

### 4.7 Theme Toggle
- Dark/Light mode switch in header (top-right corner)
- Preference persisted in localStorage under key `portfolio-theme`
- Also set as `data-theme` attribute on `<html>` for CSS theming

### 4.8 Image Upload
- Admin forms support image upload for projects and blog posts
- Images sent as multipart/form-data to `/api/upload`
- Returns a public URL stored in the database
- On edit: leaving file input empty keeps the existing image

### 4.9 Contact Form
- Fields: Name, Email (required), Phone, Message (required)
- Submits to `assets/mail/contact.php` (server-side handler — may not be configured)

### 4.10 Smooth Scrolling
- Navigation links use smooth scroll to sections on the homepage
- Quick links in hero section also use smooth scroll

### 4.11 Tech Stack Marquee
- Infinite horizontal auto-scrolling animation
- Duplicated content for seamless loop
- 12 technology icons from Devicon CDN

### 4.12 Testimonial Carousel
- Swiper.js slider with autoplay (5-second interval)
- 3 testimonial cards with avatar, quote, name, role

---

## 5. LOGIC & BEHAVIORAL SPECIFICATIONS

### 5.1 Page Detection Logic
- `window.location.pathname.includes('projects')` → archive mode for projects
- `window.location.pathname.includes('blog')` → archive mode for blog
- `window.location.pathname.includes('admin')` → admin page
- Homepage: no archive detection → show latest 3 only

### 5.2 Data Fetch Flow
```
Page Load
  → Fetch Specializations (for filter dropdowns + homepage service cards)
  → Fetch Projects or Blog Posts
  → Render cards
  → Initialize modals
  → Initialize Swiper carousel (if on homepage)
  → Initialize smooth scroll
```

### 5.3 Filter Flow
```
User selects category
  → Reset to page 1
  → Filter all items by category (case-insensitive, slug match)
  → Re-render current page
  → Update pagination buttons
```

### 5.4 Admin Authorization Flow
```
User logs in
  → Check email === ADMIN_EMAIL
  → If admin: redirect to admin.html
  → If regular user: update UI, redirect away from admin.html if accessed
```

### 5.5 Auth State Flow
```
Page load
  → Check existing session via sbClient.auth.getSession()
  → If session exists: show user initials, hide login button
  → If no session: show login button
  → On login/signup: update UI accordingly
```

### 5.6 Project Card Click Flow
```
Click project title
  → Bootstrap modal 'show.bs.modal' event fires
  → Read data-* attributes from clicked element (title, category, image, desc, tech, live, github)
  → Populate modal fields
  → Split tech string by comma → render individual tech-tag spans
  → Show/hide Live Demo and GitHub links based on URL value
```

### 5.7 Blog Card Click Flow
```
Click blog post
  → Bootstrap modal 'show.bs.modal' event fires
  → Read data-* attributes (title, date, author, likes, image, content, id)
  → Populate modal fields
  → Fetch comments via API: GET /api/posts/{id}/comments
  → Check auth session → show/hide comment form
```

### 5.8 Comment Posting Flow
```
User submits comment
  → Verify session exists
  → POST to /api/posts/{id}/comments with { author_name, content, user_id }
  → On success: clear textarea, re-fetch comments
```

---

## 6. DATA MODELS

### 6.1 Projects
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| created_at | Timestamp | Auto-generated |
| title | Text | Required |
| category | Text | Matches a specialization slug |
| description | Text | Long-form |
| image_url | Text | Full Supabase Storage public URL |
| project_url | Text | Live demo URL |
| tech_stack | Text | Comma-separated values |
| github_url | Text | GitHub repository URL |

### 6.2 Blog Posts
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| created_at | Timestamp | Auto-generated |
| title | Text | Required |
| slug | Text | URL-friendly identifier |
| category | Text | Matches a specialization slug |
| excerpt | Text | Short summary |
| content | Text | Full HTML content |
| image_url | Text | Full Supabase Storage public URL |
| author | Text | Display name |
| likes_count | Integer | Default 0 |

### 6.3 Comments
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| created_at | Timestamp | Auto-generated |
| post_id | UUID | Foreign key → posts.id |
| user_name | Text | Display name of commenter |
| content | Text | Comment body |
| user_id | UUID | Foreign key → auth.users.id |

### 6.4 Specializations
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key |
| created_at | Timestamp | Auto-generated |
| title | Text | Display name (e.g. "Web Development") |
| slug | Text | URL-friendly (e.g. "web-development") |
| description | Text | Short description |
| icon | Text | CSS class (e.g. "fas fa-laptop-code") |

### 6.5 Profiles
| Field | Type | Notes |
|---|---|---|
| id | UUID | Primary key, FK → auth.users |
| updated_at | Timestamp | |
| username | Text | Unique, min 3 chars |
| full_name | Text | Display name |
| avatar_url | Text | Full Supabase Storage public URL |
| website | Text | |

---

## 7. API CONTRACT

**Base URL:** `http://localhost:4000/api` (configurable)

### Upload
| Method | Endpoint | Body | Response |
|---|---|---|---|
| POST | `/upload` | multipart/form-data (image file) | `{ imageUrl: string }` |

### Projects
| Method | Endpoint | Response |
|---|---|---|
| GET | `/projects` | Array of all projects (newest first) |
| GET | `/projects/single/:id` | Single project object |
| POST | `/projects` | Created project |
| PUT | `/projects/:id` | Updated project |
| DELETE | `/projects/:id` | `{ success: true }` |

### Blog Posts
| Method | Endpoint | Response |
|---|---|---|
| GET | `/posts` | Array of all posts (newest first) |
| GET | `/posts/:slug` | Single post by slug |
| GET | `/posts/single/:id` | Single post by ID |
| POST | `/posts` | Created post |
| PUT | `/posts/:id` | Updated post |
| DELETE | `/posts/:id` | `{ success: true }` |
| POST | `/posts/:id/like` | `{ success: true, new_count: number }` |

### Comments
| Method | Endpoint | Response |
|---|---|---|
| GET | `/posts/:id/comments` | Array of comments (oldest first) |
| POST | `/posts/:id/comments` | Created comment |

### Specializations
| Method | Endpoint | Response |
|---|---|---|
| GET | `/specializations` | Array of all specs |
| GET | `/specializations/stats` | Array of specs with project count |
| POST | `/specializations` | Created spec |
| PUT | `/specializations/:id` | Updated spec |
| DELETE | `/specializations/:id` | `{ success: true }` |

### Profiles
| Method | Endpoint | Response |
|---|---|---|
| GET | `/profiles/:id` | Single profile |
| PUT | `/profiles/:id` | Updated profile |

---

## 8. DESIGN SYSTEM

### 8.1 Theme
- **Default:** Dark mode
- **Toggle:** Persisted in localStorage (`portfolio-theme`: "dark" | "light")
- **CSS attribute:** `data-theme` on `<html>` element

### 8.2 Color Palette (Dark Mode)
| Role | Usage |
|---|---|
| `--bg-primary` | Page background |
| `--bg-secondary` | Card/sidebar backgrounds |
| `--glass-bg` | Glassmorphism overlay backgrounds |
| `--glass-border` | Subtle borders (rgba white ~0.06-0.1) |
| `--accent` / `--accent-glow` | Primary brand color (green #86b817 or blue #2667FF depending on section) |
| `--text-primary` | Main text (white) |
| `--text-secondary` | Secondary text |
| `--text-muted` | Muted/dimmed text |

### 8.3 Typography
- **Primary font:** Inter (300, 400, 500, 600, 700)
- **Display font:** Space Grotesk (400, 500, 600, 700)
- **Gradient text:** Used for hero name, section titles, "Let's Talk"

### 8.4 Key UI Patterns
- **Cards:** Rounded corners (var(--radius-lg) ≈ 12px), subtle border, hover lift effect
- **Badges/Tags:** Small rounded pills with accent background
- **Buttons:** Primary (filled accent) and Ghost (outlined) variants
- **Modals:** Dark glassmorphism (rgba(20-25, 20-25, 20-25, ~0.95-0.98), backdrop-blur)
- **Inputs:** Dark background (#252525), border (#333), rounded (8px)
- **Loading:** Spinner ring animation with "Loading..." text
- **Pagination:** Numbered buttons, active state highlighted with accent color

### 8.5 Responsive Breakpoints
| Breakpoint | Target |
|---|---|
| ≤ 480px | Extra small (mobile) |
| ≤ 767px | Mobile |
| ≤ 991px | Tablet |
| > 991px | Desktop |

### 8.6 Layout
- **Homepage:** Full-width sections, max-width container (Bootstrap container)
- **Archive pages:** Breadcrumb hero → filter → grid → pagination
- **Admin:** Fixed sidebar (240px) + main content area
- **Grid:** Bootstrap 12-column, cards in rows of 3 (col-lg-4/col-xl-4) or 2 (col-lg-6)

---

## 9. CONTENT LIBRARY

### 9.1 Specializations (Seed Data)
| Title | Slug | Icon | Description |
|---|---|---|---|
| Web Development | web-development | `fas fa-laptop-code` | Expertise in building scalable web applications using modern frameworks like React and Node.js, and robust backends with Laravel and MySQL. |
| Mobile Development | mobile-development | `fas fa-mobile-alt` | Specialized in cross-platform mobile app development with Flutter and Dart, focused on seamless performance and real-time features. |
| AI & Data Science | ai-data-science | `fas fa-brain` | Leveraging Python and cutting-edge AI technologies to solve real-world problems and provide data-driven insights for complex challenges. |
| Embedded Systems & IoT | embedded-systems-iot | `fas fa-microchip` | Designing integrated solutions with Arduino and ESP32 hardware, like the AERIS air quality monitoring system, for environmental protection. |
| Professional Musician | professional-musician | `fas fa-guitar` | Over 7 years of experience as a professional bassist, bringing creativity, discipline, and teamwork from the stage to the software world. |

### 9.2 Testimonials (Hardcoded)
| Name | Role | Quote |
|---|---|---|
| Arnaud D. | Tech Lead, StartupInc | "Marc Daniel developed an incredibly responsive MVP for our e-commerce platform using Flutter and Node.js. His understanding of full-stack architecture and rapid problem-solving skills saved us weeks of development time. Highly recommended." |
| Michelle N. | Project Manager | "The AERIS air quality monitoring system he built is phenomenal. Bridging IoT hardware (ESP32) with a smooth web dashboard requires serious skill. Marc's dedication to environmental tech and clean software architecture is inspiring." |
| Cedric B. | Data Scientist | "Marc is an exceptionally fast learner. I assigned him to implement a complex Python data pipeline for our machine learning dataset, and he delivered clean, fully documented, and robust code in record time." |

### 9.3 Pricing Plans (Hardcoded on Homepage)
| Plan | Price | Features |
|---|---|---|
| Web/Mobile MVP | $1,500 | Full Responsive Design, React or Flutter Implementation, Basic Backend Integration |
| Full-Stack Solution | $3,500 | Scalable Node.js Backend, Database Design (MySQL/Supabase), Admin Dashboard & Auth |
| AI & Data Science | $2,500 | Custom Model Training, API Integration (Gemini/OpenAI), Data Visualization & Insights |
| IoT & Embedded Systems | $4,500 | Hardware Prototyping (Arduino), Sensor Integration & IoT Cloud, Firmware & Mobile Control |

### 9.4 Social Links
| Platform | URL |
|---|---|
| LinkedIn | https://linkedin.com/in/gounou-marc-daniel |
| GitHub | https://github.com/GounouMarcDanielBass |
| WhatsApp | https://wa.me/237695469798 |
| Email | mailto:marcdanielbassgounou@gmail.com |

### 9.5 Key Images/Assets
| Asset | Path | Usage |
|---|---|---|
| Favicon | `assets/img/favicon.png` | Browser tab icon |
| Logo | `assets/img/logo-light.png` | Header + footer |
| Logo Icon | `assets/img/logo-icon.png` | Side nav + admin sidebar |
| Hero Image | `assets/img/illustration/1.png` | Homepage hero right side |
| About Image | `assets/img/illustration/2.jpg` | About section left side |
| Hand Wave | `assets/img/shape/harnd.png` | Hero greeting emoji |
| Background | `assets/img/shape/banner-1.png` | Body background pattern |
| Placeholder | `assets/img/800x600.png` | Fallback for missing images |

---

## 10. FILES & ASSETS CHECKLIST

When rebuilding with a new template, ensure these files/assets are preserved or recreated:

### Must-Preserve Content Files
- [ ] All personal information (Section 1)
- [ ] All testimonial quotes (Section 9.2)
- [ ] All specialization data (Section 9.1)
- [ ] All pricing plans (Section 9.3)
- [ ] All social links (Section 9.4)
- [ ] All tech stack icons (Section 1)

### Must-Preserve Images
- [ ] `assets/img/favicon.png`
- [ ] `assets/img/logo-light.png`
- [ ] `assets/img/logo-icon.png`
- [ ] `assets/img/illustration/1.png` (hero)
- [ ] `assets/img/illustration/2.jpg` (about)
- [ ] `assets/img/shape/harnd.png` (wave hand)
- [ ] `assets/img/shape/banner-1.png` (background)
- [ ] `assets/img/800x600.png` (placeholder)

### Must-Preserve Pages
- [ ] Homepage (one-page with all 8 sections)
- [ ] Projects Archive (with filter + pagination)
- [ ] Blog Archive (with filter + pagination)
- [ ] Admin Dashboard (3 tabs: Projects, Blog, Specializations)
- [ ] Settings Page (profile + password)

### Must-Preserve Features
- [ ] Dynamic content loading from API
- [ ] Category filtering (dynamic from specializations)
- [ ] Pagination (6 per page, client-side)
- [ ] Project detail modal
- [ ] Blog detail modal with comments
- [ ] Authentication (login/signup/logout)
- [ ] Admin authorization (email-based)
- [ ] Theme toggle (dark/light, persisted)
- [ ] Image upload to cloud storage
- [ ] Contact form
- [ ] Smooth scroll navigation
- [ ] Tech stack marquee
- [ ] Testimonial carousel
- [ ] Responsive design (mobile → desktop)

---

## NOTES FOR REBUILDING

1. **API_BASE** is currently hardcoded as `http://localhost:4000/api` in every JS file. When rebuilding, make this configurable (env variable or single config file).

2. **Admin email** is hardcoded as `marcdanielbassgounou@gmail.com` in both frontend auth logic and backend .env. Must be synced if changed.

3. **Supabase client** is initialized in `auth.js` as `sbClient` (global). The CDN also exposes `supabase` as a global factory. Be consistent — use `sbClient` everywhere.

4. **Modal HTML is duplicated** across pages. When rebuilding, consider a shared modal component/template.

5. **No server-side admin check** — admin access is enforced only on the frontend. This is a known limitation to address in the rebuild.

6. **Image URLs** in the database are full Supabase Storage public URLs. The upload flow: file → multer (memory) → Supabase Storage bucket "uploads" → public URL stored in DB.

7. **Pagination is client-side** — all items are loaded, then sliced by page. For large datasets, consider server-side pagination.

8. **The like button** on blog posts toggles visually but doesn't persist to the database in the current implementation. The API endpoint `POST /api/posts/:id/like` exists but isn't called from the frontend.

9. **Comments** require authentication. The comment form is hidden behind an auth gate showing "Login to post a comment."

10. **The contact form** submits to `assets/mail/contact.php` which may not be functional. Consider replacing with a service like EmailJS, Formspree, or a custom API endpoint.


NB : avant de commencer, tu vas run le projet d'abord et me donner le lien, avant de commencer a modifier, pour que je vois les modifications en temps réel

en fait cest le meme fontend mais en version initiale... tu vas garder les icones, images (que je vais changer par les miennes après)... breffff tu vas juste effectuer une mise à jour des textes, et rendre le site dynamique en fonction du backend présent, mais l'aspect du site me paraît déjà pro et m'arrange.