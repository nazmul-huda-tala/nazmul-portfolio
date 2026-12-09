# MD. Nazmul Huda — Portfolio

Personal portfolio website built with **Angular** to showcase my profile, skills, projects, education, training, and contact information.

**Live site:** https://nazmul-portfolio-inky.vercel.app/

## Overview

This project is a responsive single-page portfolio for an aspiring Java Backend Developer. It includes:

- A clean landing page with profile and call-to-action links
- Dedicated sections for About, Skills, Projects, Education, Training, and Development Process
- Contact information with direct email/phone/social links
- Light/Dark theme support (with saved preference)
- SEO and social sharing metadata (Open Graph, Twitter card, JSON-LD)
- Vercel SPA routing configuration for deep-link refresh support

## Tech Stack

- **Frontend:** Angular 21 (standalone components), TypeScript, SCSS
- **Routing:** Angular Router (lazy-loaded routes)
- **Build/Tooling:** Angular CLI
- **Testing:** Vitest (Angular unit-test builder)
- **Deployment:** Vercel

## Featured Sections

- **Home** — quick introduction and primary actions (projects/contact/CV)
- **About** — background and career objective
- **Skills** — current technical learning areas
- **Projects** — learning projects and tech used
- **Education / Training** — academic and professional training details
- **Development Process** — how I approach building software
- **Contact** — email, phone, location, LinkedIn, GitHub

## Getting Started (Local Development)

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm start
```

Then open `http://localhost:4200/`.

## Available Scripts

```bash
npm start      # Start local dev server
npm run build  # Create production build
npm test       # Run unit tests (Vitest)
```

## Project Structure (high level)

```text
src/
  app/
    pages/                 # Route pages (home, about, skills, projects, etc.)
    shared/components/     # Reusable UI (navbar, footer, theme toggle)
    core/services/         # App services (theme)
  index.html               # Global metadata / SEO / social tags
public/
  images/                  # Profile image
  documents/               # CV PDF
  robots.txt               # Search engine crawling rules
  sitemap.xml              # Sitemap for search engines
vercel.json                # SPA rewrites + static asset caching headers
```

## Deployment (Vercel)

This project includes a `vercel.json` with SPA rewrites so route refreshes (e.g. `/about`) work correctly.

Typical setup:
- Framework preset: **Angular**
- Build command: `npm run build`
- Output directory: `dist/nazmul-portfolio/browser` (or the Angular build output shown by your Vercel build logs)

## Customization Notes

When reusing/customizing this portfolio, update:
- `src/index.html` (site URL, metadata, JSON-LD)
- `public/robots.txt` and `public/sitemap.xml` (site URL)
- `src/app/pages/contact/*` and footer/navbar links (social/contact links)
- `public/documents/Nazmul_Huda_CV.pdf` and `public/images/profile.jpg`

## Contact

- **Email:** nazmulhudatala@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/nazmul-huda-759694218/
- **GitHub:** https://github.com/nazmul-huda-tala
- **Portfolio:** https://nazmul-portfolio-inky.vercel.app/

---

© MD. Nazmul Huda
