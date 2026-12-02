# Pallas Technology Website — Design Document

## Overview

Adapt the Ombra Astro theme (dark editorial one-page restaurant layout) into a multi-page professional services website for Pallas Technology, a boutique operations strategy consultancy. Deploy to GitHub Pages via GitHub Actions.

## Site Structure

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Hero, value prop, services summary, CTA |
| `/services/` | Services | 4 service descriptions with detailed copy |
| `/approach/` | Approach | The Pallas Method (Ask→Analyze→Design→Enable→Step back) |
| `/about/` | About | Philosophy + Background |
| `/insights/` | Insights | Blog + Research (placeholder structure) |
| `/contact/` | Contact | Inquiry form + booking link |
| `/work-with-me/` | Work With Me | Qualification / ICP page |

## Visual Design

- **Palette**: Ombra's dark editorial colors (`#17130f` background, `#d98a34` ember accent, `#f0e7d8` foreground)
- **Typography**: Cormorant Garamond (display), Source Sans 3 (body)
- **Imagery**: Dark abstract/architectural CC0 images replacing restaurant photography
- **Navigation**: Fixed header adapted for multi-page links

## Architecture

- Astro 7 with TypeScript
- Shared `BaseLayout` for all pages
- Typed config files per page (`src/config/site.ts`, `home.ts`, `services.ts`, etc.)
- Components: Nav, Footer, SeoHead (shared across all pages)
- Static build output to `dist/`

## Pages

### Home (`/`)
- Full-screen hero with value proposition
- Services summary (4 cards)
- Approach preview (Pallas Method phases)
- CTA: "Book a diagnostic call"

### Services (`/services/`)
- Diagnostic Deep-Dive (1-2 weeks, €5k-€10k)
- Operations Strategy & TOM (4-8 weeks, €20k-€40k)
- Team Capability Building
- Advisory Retainer / Fractional Head of Ops

### Approach (`/approach/`)
- Pallas Method phases as timeline layout
- Ask → Analyze → Design → Enable → Step back
- Each phase with description and output

### About (`/about/`)
- Philosophy ("Why I don't do delivery")
- Background (Accenture → independent)
- Technical credibility (Go, K8s, platform architecture)
- Published research references

### Insights (`/insights/`)
- Blog post list (3-5 placeholder posts as examples)
- Research papers list (reference existing papers)
- Ready for content as it grows

### Contact (`/contact/`)
- Inquiry form fields: name, email, company, message
- Calendar link for intro calls (Calendly placeholder)
- Email fallback: hello@pallas-tech.com

### Work With Me (`/work-with-me/`)
- ICP: Engineering Directors, Heads of Infrastructure
- Explicit "who this is NOT for" section
- Engagement model overview
- Price range reference

## Deployment

- GitHub Actions workflow builds and deploys to GitHub Pages
- Default URL: `https://oliveresoterik.github.io/pallas-tech/`
- Astro `site` config set for canonical URLs
- Sitemap generated automatically

## Content

All copy sourced from `pallas-technology-business-outline.md`. Homepage is a condensed summary; detail pages carry the full text.

## Future

- Blog posts and research papers added as content is created
- Case studies added after first engagements
- Form backend integration (currently mailto:)
- Custom domain when ready