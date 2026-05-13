# Portfolio Text & Typography Redesign

**Date:** 2026-05-13
**Project:** DG Portfolio (Gounou Marc Daniel)
**Status:** Approved design spec

## Context

Personal portfolio site for Gounou Marc Daniel — AI & Software Engineer. Built with React/Vite + Tailwind CSS, framer-motion for animation, Spline for 3D scenes. Current design uses Inter font, standard gradient headings, and straightforward portfolio copy.

**Goal:** Redesign all static text content across the homepage — rewrite copy with bold first-person voice, upgrade typography with new font pairing, add hover-reactive text animations, and improve readability. Keep existing interactive components (carousel, modals, 3D scene, particle effects).

---

## 1. Typography System

### Font Pairing
- **Headings / Display:** Clash Display (Fontshare / Google Fonts)
  - Variable weight 200-700
  - Used for: hero name, section headings, large titles
  - Bold geometric character, playful without being childish
- **Body / UI:** Sora (Google Fonts)
  - Soft rounded terminals, friendly and readable
  - Used for: paragraphs, bio text, card content, nav links
- **Code-style labels:** Monospace (JetBrains Mono or Fira Code) for `// comment`-style section labels

### Sizing Scale (Clash Display headings)
| Element | Size |
|---|---|
| Hero name | `text-6xl` to `lg:text-8xl` or larger |
| Section headings | `text-3xl` to `md:text-4xl` |
| Section labels (`// ...`) | `text-sm` or `text-xs` monospace, muted accent |
| Body text | `text-base` to `text-lg` (Sora) |
| Small/subtle | `text-sm` (Sora) |

### Color Treatment
- Keep gradient pattern (`bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent`) for main headings
- Add subtle glow/shimmer animation on hover for gradient text
- Section labels in muted monospace (`text-muted-foreground font-mono`)

---

## 2. Hero Section

### Layout Change
- **Current:** Left text + right Spline 3D scene (2-column)
- **New:** Fullscreen centered text overlay, Spline 3D scene as full background
  - 3D scene gets `z-0`, dark overlay (`bg-black/40` or gradient mask)
  - Text centered both axes `z-10`
  - Keep `min-h-screen`

### Copy

```
> Hello, World                    (small, monospace, hover-reactive glow)

GOUNOU MARC                       (display, giant Clash Display)
DANIEL                            (display, giant Clash Display)

AI x Software Engineer           (subtitle, hover-reactive "x" animation)

I build software that computes, creates, and breathes.  (subtle fade-in line)

[View Projects] [Download CV]    (CTA buttons, restyled with hover effects)
```

### Text Animations
- `> Hello, World`: hover-reactive — glows brighter, slight scale, color shift
- Name: scroll reveal (framer-motion fade + slide up)
- "x" in subtitle: rotates or pulses on hover, color shifts
- Punch line: appears on scroll trigger or hover, subtle blur-to-clear
- CTA buttons: scale on hover, border glow

### Background
- Spline 3D scene goes full-width full-height behind text
- Dark overlay gradient so text remains readable
- Optional particle overlay (ParticleWave) above 3D, below text

---

## 3. About Section

### Structure & Copy
Block structure modeled on top-dev pattern (Brittany Chiang, Adrian Twarog, Olaolu Olawuyi):

```
// about_me                        (label, monospace)

I craft intelligent software       (hook - Clash Display, bold)
that solves real problems —
from code to clean air.

[Body paragraph - Sora]
I'm a Software Engineering graduate from Cameroon, specialized in AI and 
mobile development. My work bridges the gap between cutting-edge AI and 
everyday human needs — whether building real-time air quality systems 
or cross-platform mobile experiences.

I speak Flutter, React, Node.js, Python, and AI/ML — but I care more 
about what they build than the tools themselves. My current focus is 
using AI to tackle environmental challenges in Africa.

What drives me? Clean code that ships. Interfaces that feel intuitive. 
And technology that serves people who actually need it — not just those 
who can afford it. I'm currently pursuing a Master's in Artificial 
Intelligence to deepen that mission.

When I'm not training models or debugging state, I'm making music as a 
professional musician. I believe creativity and logic are the same thing 
— just in different languages.
```

### Visual layout
- Left column: text paragraphs (as above)
- Right column: profile image/bio card, skill bars (keep current but refresh styling)
- Bio card: show email, phone, interest (musician)
- Skill bars: keep existing animated bars, refresh colors

### Text Animations
- Section label: monospace `// about_me`, hover glows
- Hook line: scroll reveal (fade + slight upward motion)
- Body paragraphs: staggered fade-in on scroll

---

## 4. Specializations Section

### Copy Changes
- **Label:** `// my_services` (monospace)
- **Heading:** "Core Specializations" (Clash Display, gradient)
- Card text content stays dynamic (fetched from API)

### Animation Additions
- Carousel cards: existing drag/swipe interaction kept
- Text within cards: hover-reactive scale/glow
- Section label: hover glows

---

## 5. TechStack Section

### Copy
- Leave as-is: heading "My Professional Tech Stack & Tools"
- No changes to marquee or icons

---

## 6. Projects Section

### Copy Changes
- **Label:** `ls ./projects` (monospace, code-style)
- **Heading:** "Featured Work" (Clash Display, gradient)
- Project card content stays dynamic (fetched from API)

### Animation Additions
- Section label: hover glows
- Project cards: existing hover zoom + overlay kept

---

## 7. Blog Section

### Copy Changes
- **Label:** `// latest_thoughts` (monospace)
- **Heading:** "Words & Code" (Clash Display, gradient)
- Blog card content stays dynamic

### Animation Additions
- Section label: hover glows
- Blog cards: existing hover effects kept

---

## 8. Testimonials Section

### Copy Changes
- **Label:** `cat ./reviews` (monospace)
- **Heading:** "Trusted by colleagues" (Clash Display, gradient)
- Testimonial content stays hardcoded in carousel

---

## 9. Contact Section

### Copy Changes
- **Label:** `// get_in_touch` (monospace)
- **Heading:** "Let's build something" (Clash Display, gradient)
- Contact form content stays as-is

---

## 10. Footer

### Link Restructure
Replace generic placeholder links with real content. Keep 4-column grid but change content:

| Column | Links |
|---|---|
| **Product** | About, Projects, Services (specializations) |
| **Company** | Blog, Contact, Download CV |
| **Connect** | LinkedIn, GitHub, Email |
| **Social** | Facebook icon (keep), Instagram icon (keep), Youtube icon (keep), LinkedIn icon (keep) |

Remove: Features, Pricing, Integration, Testimonials, FAQs, Privacy Policy, Terms of Services, Changelog, Brand, Help

---

## 11. Global Animation Patterns

### Hover-Reactive Text (all `// label` elements)
- On hover: slight scale bump, color shift to primary, subtle glow
- Transition: 300ms ease

### Scroll Reveals (sections)
- Use framer-motion `whileInView` with `viewport: { once: true }`
- Stagger children with `delay: 0.1` increments
- Direction: fade + translateY(20px) → translateY(0)

### Gradient Text Enhancement
- Keep existing `from-primary to-blue-400` gradient
- Add shimmer/glow animation on main heading hover

---

## 12. Files to Modify

| File | Changes |
|---|---|
| `portfolio-frontend/src/components/sections/Hero.tsx` | New copy, fullscreen layout, hover animations on text, "x" animation |
| `portfolio-frontend/src/components/sections/About.tsx` | New copy, restructured text blocks, monospace label |
| `portfolio-frontend/src/components/sections/Specializations.tsx` | New label + heading text |
| `portfolio-frontend/src/components/sections/ProjectsSection.tsx` | New label + heading text |
| `portfolio-frontend/src/components/sections/BlogSection.tsx` | New label + heading text |
| `portfolio-frontend/src/components/sections/Contact.tsx` | New label + heading text |
| `portfolio-frontend/src/components/shared/TestimonialCarousel.tsx` | New label + heading text |
| `portfolio-frontend/src/components/layout/Footer.tsx` | Replace link content |
| `portfolio-frontend/src/index.css` | Add @import for Clash Display + Sora fonts |
| `portfolio-frontend/index.html` | Add font preload links |

---

## Verification

1. Run `cd portfolio-frontend && npm run dev` (or build command)
2. Check homepage in browser — verify all text renders with new fonts
3. Hover over `// label` elements — verify glow animation
4. Check hero: 3D background visible behind centered text, all text readable
5. Scroll through each section — verify scroll reveals work
6. Check About formatting — paragraphs render with correct spacing
7. Check Footer links — all link to real pages, no dead links
8. Check mobile responsive: hero text scales, About paragraphs wrap properly
9. Verify gradient text still renders in dark and light mode