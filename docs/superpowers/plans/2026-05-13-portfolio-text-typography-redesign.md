# Portfolio Text & Typography Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign all static text copy, typography, fonts, and hover-reactive animations across portfolio homepage.

**Architecture:** Modify section components individually. Fonts loaded via CSS @import in index.css. Hover effects use CSS transitions + Tailwind group-hover. The Spline 3D scene moves to fullscreen background in Hero. Footer links replaced with real content.

**Tech Stack:** React 18 + Vite + Tailwind CSS v4 + Framer Motion + Clash Display (Fontshare) + Sora (Google Fonts)

---

### Task 1: Font Imports + Global CSS

**Files:**
- Modify: `portfolio-frontend/index.html`
- Modify: `portfolio-frontend/src/index.css`

**Step info:** Load Clash Display (headings) and Sora (body), update CSS variables.

- [ ] **Step 1: Update index.html — title + font preconnect**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Gounou Marc Daniel | AI & Software Engineer</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://api.fontshare.com" />
    <link href="https://fonts.googleapis.com/css2?family=Sora:wght@100..800&display=swap" rel="stylesheet" />
    <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Update index.css — font-family variables**

Replace `--font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;` with `--font-sans: "Sora", ui-sans-serif, system-ui, sans-serif;` in both `:root` and `.dark`.

Add a new CSS variable for display font:

```css
:root {
  /* existing vars ... */
  --font-sans: "Sora", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Clash Display", ui-sans-serif, system-ui, sans-serif;
}

.dark {
  /* existing vars ... */
  --font-sans: "Sora", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Clash Display", ui-sans-serif, system-ui, sans-serif;
}
```

Add `--font-display` to `@theme inline` block:

```css
@theme inline {
  /* existing vars ... */
  --font-sans: var(--font-sans);
  --font-display: var(--font-display);
}
```

Define custom utility for heading font:

```css
@layer base {
  /* existing styles ... */
}
```

Add hover glow keyframe for interactive labels:

```css
@keyframes text-glow {
  0%, 100% { filter: brightness(1) drop-shadow(0 0 0px transparent); }
  50% { filter: brightness(1.2) drop-shadow(0 0 8px var(--primary)); }
}
```

- [ ] **Step 3: Verify fonts load**

Run: `cd portfolio-frontend && npm run dev`

Check devtools → Network tab. Confirm both font CSS files load (200 OK). No 404s.

- [ ] **Step 4: Commit**

```bash
git add portfolio-frontend/index.html portfolio-frontend/src/index.css
git commit -m "feat: add Clash Display + Sora fonts, update title"
```

---

### Task 2: Hero Section — Full Redesign

**Files:**
- Modify: `portfolio-frontend/src/components/sections/Hero.tsx`

**Step info:** Fullscreen layout with 3D as background. New copy. Hover-reactive text.

- [ ] **Step 1: Rewrite Hero.tsx**

Replace entire file content:

```tsx
import { HeroGlowEffect } from '@/components/shared/HeroGlowEffect'
import { SplineScene } from '@/components/shared/SplineScene'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section id="home" className="relative z-0 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <HeroGlowEffect />

      {/* Spline 3D as full background */}
      <div className="absolute inset-0 z-0">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
      </div>

      {/* Centered text overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 md:px-10 gap-3">
        {/* Hello World label — hover reactive */}
        <motion.p
          className="text-sm font-mono text-muted-foreground/60 tracking-widest cursor-default select-none"
          whileHover={{ scale: 1.05, color: 'var(--primary)', textShadow: '0 0 20px var(--primary)' }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          {'>'} Hello, World
        </motion.p>

        {/* Name — giant Clash Display */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[1.1]">
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            GOUNOU MARC
          </span>
          <br />
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            DANIEL
          </span>
        </h1>

        {/* Subtitle with animated X */}
        <div className="flex items-center gap-3 text-lg md:text-xl text-muted-foreground">
          <span>AI</span>
          <motion.span
            className="text-primary font-bold inline-block"
            whileHover={{ rotate: 180, scale: 1.3, color: '#3b82f6' }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          >
            x
          </motion.span>
          <span>Software Engineer</span>
        </div>

        {/* Punch line — fades in */}
        <motion.p
          className="text-muted-foreground/70 max-w-md mt-2"
          initial={{ opacity: 0, filter: 'blur(4px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          I build software that computes, creates, and breathes.
        </motion.p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <Link
            to="/projects"
            className="group relative px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-medium overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">View Projects</span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <a
            href="/CV.pdf"
            download
            className="group relative px-8 py-3.5 rounded-full border border-border text-foreground font-medium overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-secondary cursor-pointer"
          >
            <span className="relative z-10">Download CV</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10">
        <span className="text-xs">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify Hero in browser**

Run app. Check: fullscreen text centered, 3D visible behind with dark overlay, "x" rotates on hover, punch line fades in, CTAs scale on hover.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/Hero.tsx
git commit -m "feat: redesign Hero — fullscreen text layout, 3D background, hover animations"
```

---

### Task 3: About Section — New Copy + Structure

**Files:**
- Modify: `portfolio-frontend/src/components/sections/About.tsx`

**Step info:** Replace all static text with bold first-person copy. Add monospace label. Keep skill bars + bio card.

- [ ] **Step 1: Rewrite About.tsx**

```tsx
const skills = [
  { name: 'Mobile Development (Flutter & Dart)', level: 95 },
  { name: 'Full-Stack Development (React, Node.js, MySQL)', level: 90 },
  { name: 'AI & Machine Learning (Python)', level: 85 },
]

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            {'//'} about_me
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              I craft intelligent software that solves real problems&nbsp;&mdash; from code to clean air.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-card">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/10 flex items-center justify-center text-muted-foreground">
                <span className="text-sm">Image placeholder</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl border border-border bg-card shadow-lg">
              <p className="text-2xl font-bold font-display text-primary">4+</p>
              <p className="text-xs text-muted-foreground">Years Exp</p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-base">
              I&apos;m a Software Engineering graduate from Cameroon, specialized in AI and mobile development.
              My work bridges the gap between cutting-edge AI and everyday human needs &mdash; whether building
              real-time air quality systems or cross-platform mobile experiences.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              I speak Flutter, React, Node.js, Python, and AI/ML &mdash; but I care more about what they build
              than the tools themselves. My current focus is using AI to tackle environmental challenges in Africa.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              What drives me? Clean code that ships. Interfaces that feel intuitive.
              And technology that serves people who actually need it &mdash; not just those who can afford it.
              I&apos;m currently pursuing a Master&apos;s in Artificial Intelligence to deepen that mission.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              When I&apos;m not training models or debugging state, I&apos;m making music as a professional musician.
              I believe creativity and logic are the same thing &mdash; just in different languages.
            </p>

            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Biography</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Name:</span> <span className="text-foreground">Gounou Marc Daniel</span></div>
                <div><span className="text-muted-foreground">Email:</span> <span className="text-foreground">gounounoubissiemarcdaniel@gmail.com</span></div>
                <div><span className="text-muted-foreground">Phone:</span> <span className="text-foreground">+237 695 469 798</span></div>
                <div><span className="text-muted-foreground">Interest:</span> <span className="text-foreground">Professional Musician</span></div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Skills</h3>
              <div className="space-y-4">
                {skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

Check: new copy renders, monospace `// about_me` label shows with hover glow, bio card + skill bars intact, responsive layout works.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/About.tsx
git commit -m "feat: rewrite About section — bold first-person copy, monospace label"
```

---

### Task 4: Specializations Section — New Headings

**Files:**
- Modify: `portfolio-frontend/src/components/sections/Specializations.tsx`

**Step info:** Replace label + heading only. Keep carousel logic intact.

- [ ] **Step 1: Edit label and heading text**

Change from:
```tsx
<p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">What I Do</p>
<h2 className="text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    My Specializations
  </span>
</h2>
```

To:
```tsx
<p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
  {'//'} my_services
</p>
<h2 className="font-display text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Core Specializations
  </span>
</h2>
```

- [ ] **Step 2: Verify in browser**

Check: new label `// my_services` renders, heading "Core Specializations" shows with Clash Display font, carousel still works.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/Specializations.tsx
git commit -m "feat: update Specializations headings — // my_services, Core Specializations"
```

---

### Task 5: Projects Section — New Headings

**Files:**
- Modify: `portfolio-frontend/src/components/sections/ProjectsSection.tsx`

**Step info:** Replace label + heading. Keep card logic intact.

- [ ] **Step 1: Edit label and heading text**

Change from:
```tsx
<p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Recent Work</p>
<h2 className="text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Showcasing My Projects
  </span>
</h2>
```

To:
```tsx
<p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
  ls ./projects
</p>
<h2 className="font-display text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Featured Work
  </span>
</h2>
```

- [ ] **Step 2: Verify in browser**

Check: `ls ./projects` label renders, "Featured Work" heading shows.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/ProjectsSection.tsx
git commit -m "feat: update Projects headings — ls ./projects, Featured Work"
```

---

### Task 6: Blog Section — New Headings

**Files:**
- Modify: `portfolio-frontend/src/components/sections/BlogSection.tsx`

**Step info:** Replace label + heading. Keep card logic intact.

- [ ] **Step 1: Edit label and heading text**

Change from:
```tsx
<p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">News &amp; Articles</p>
<h2 className="text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Latest from Blog
  </span>
</h2>
```

To:
```tsx
<p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
  {'//'} latest_thoughts
</p>
<h2 className="font-display text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Words &amp; Code
  </span>
</h2>
```

- [ ] **Step 2: Verify in browser**

Check: `// latest_thoughts` label renders, "Words & Code" heading shows.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/BlogSection.tsx
git commit -m "feat: update Blog headings — // latest_thoughts, Words & Code"
```

---

### Task 7: Testimonials Section — New Headings

**Files:**
- Modify: `portfolio-frontend/src/components/shared/TestimonialCarousel.tsx`

**Step info:** Replace label + heading + subtitle. Keep carousel logic intact.

- [ ] **Step 1: Edit label, heading, and subtitle text**

Change from:
```tsx
<p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Testimonials</p>
<h2 className="text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    What people say
  </span>
</h2>
<p className="mt-4 text-muted-foreground text-sm max-w-sm mx-auto">
  Feedback from people I've worked with across different projects.
</p>
```

To:
```tsx
<p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
  cat ./reviews
</p>
<h2 className="font-display text-3xl md:text-4xl font-bold">
  <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
    Trusted by colleagues
  </span>
</h2>
<p className="mt-4 text-muted-foreground text-sm max-w-sm mx-auto">
  Kind words from people I&apos;ve built with.
</p>
```

- [ ] **Step 2: Verify in browser**

Check: `cat ./reviews` label renders, new heading + subtitle show, carousel still scrolls.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/shared/TestimonialCarousel.tsx
git commit -m "feat: update Testimonials headings — cat ./reviews, Trusted by colleagues"
```

---

### Task 8: Contact Section — New Headings

**Files:**
- Modify: `portfolio-frontend/src/components/sections/Contact.tsx`

**Step info:** Add label above heading. Keep form and contact info intact.

- [ ] **Step 1: Add label before heading**

Change from:
```tsx
<div className="text-center mb-12">
  <h2 className="text-3xl md:text-4xl font-bold">
    <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
      Let&apos;s Talk
    </span>
  </h2>
</div>
```

To:
```tsx
<div className="text-center mb-12">
  <p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
    {'//'} get_in_touch
  </p>
  <h2 className="font-display text-3xl md:text-4xl font-bold">
    <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
      Let&apos;s build something
    </span>
  </h2>
</div>
```

- [ ] **Step 2: Verify in browser**

Check: `// get_in_touch` label renders, "Let's build something" heading shows, form still works.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/sections/Contact.tsx
git commit -m "feat: update Contact headings — // get_in_touch, Let's build something"
```

---

### Task 9: Footer — Replace Links

**Files:**
- Modify: `portfolio-frontend/src/components/layout/Footer.tsx`

**Step info:** Replace `footerLinks` array with real links. Remove placeholders. Keep layout + animations.

- [ ] **Step 1: Replace footerLinks array**

Change from current `footerLinks` to:

```tsx
const footerLinks = [
  {
    label: 'Product',
    links: [
      { title: 'About', href: '/#about' },
      { title: 'Projects', href: '/projects' },
      { title: 'Services', href: '/#services' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'Blog', href: '/blog' },
      { title: 'Contact', href: '/#contact' },
      { title: 'Download CV', href: '/CV.pdf' },
    ],
  },
  {
    label: 'Connect',
    links: [
      { title: 'LinkedIn', href: 'https://linkedin.com/in/gounou-marc-daniel' },
      { title: 'GitHub', href: 'https://github.com/MarcDanielG' },
      { title: 'Email', href: 'mailto:gounounoubissiemarcdaniel@gmail.com' },
    ],
  },
  {
    label: 'Social',
    links: [
      {
        title: 'Facebook', href: '#',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
      },
      {
        title: 'Instagram', href: '#',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
      },
      {
        title: 'Youtube', href: '#',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
      },
      {
        title: 'LinkedIn', href: 'https://linkedin.com/in/gounou-marc-daniel',
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
      },
    ],
  },
]
```

- [ ] **Step 2: Verify in browser**

Check: Footer shows new columns (Product, Company, Connect, Social). All links point to real pages. Social icons render. LinkedIn icon in Social column links to profile.

- [ ] **Step 3: Commit**

```bash
git add portfolio-frontend/src/components/layout/Footer.tsx
git commit -m "feat: update Footer links — real pages, remove placeholder links"
```

---

### Task 10: Navbar — Add font-display to Logo text

**Files:**
- Modify: `portfolio-frontend/src/components/layout/Navbar.tsx`

**Step info:** Navbar currently has no static text that needs rewriting. The Logo component handles branding. No changes needed unless the user asks.

No changes — skip.

---

## Verification

1. Run `cd portfolio-frontend && npm run dev`
2. Check all sections render with Clash Display headings and Sora body text
3. Hero: fullscreen text centered, 3D visible behind, "x" rotates on hover, punch line fades in
4. Hover each `// label` — should glow with primary color + drop-shadow
5. About: new copy renders, 4 paragraphs visible, bio card + skill bars intact
6. Specializations: "Core Specializations" heading, carousel drag works
7. Projects: "Featured Work", cards render with data
8. Blog: "Words & Code", cards render
9. Testimonials: "Trusted by colleagues", infinite scroll works
10. Contact: "Let's build something", form submits
11. Footer: real links (About → #about, Projects → /projects, Blog → /blog, LinkedIn → profile)
12. Mobile responsive: hero text scales, all sections wrap properly
13. Dark mode toggle: fonts work in both themes
