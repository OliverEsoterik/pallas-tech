# Pallas Technology Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Ombra restaurant theme into a 7-page professional services site for Pallas Technology, a boutique operations strategy consultancy.

**Architecture:** Astro 7 multi-page static site with shared layout, typed config files, and component-based pages. All content sourced from `pallas-technology-business-outline.md`. Dark editorial theme adapted for professional services (same color palette, new typographic feel).

**Tech Stack:** Astro 7, TypeScript, Cormorant Garamond (headings), Source Sans 3 (body), Sharp (images), CSS custom properties for theming.

## Global Constraints

- Node >= 22.12.0 (current: v22.22.3)
- Keep Astro 7, no new framework dependencies
- Static site output (no SSR)
- All content from `pallas-technology-business-outline.md` — no lorem ipsum
- Multi-page site with routes: `/`, `/services`, `/approach`, `/about`, `/insights`, `/contact`, `/work-with-me`
- Dark editorial palette: `#17130f` background, `#d98a34` accent, `#f0e7d8` foreground
- No deployment config (local only)
- Every `.astro` file uses TypeScript frontmatter (`---` blocks)

---

### Task 1: Project Scaffolding & Config

**Files:**
- Modify: `package.json`
- Modify: `astro.config.mjs`
- Modify: `.gitignore` (check)

- [ ] **Step 1: Update package.json**

Replace name, description, author, homepage, keywords for Pallas Technology:

```json
{
  "name": "pallas-tech",
  "version": "1.0.0",
  "description": "Pallas Technology — Boutique operations strategy consultancy. Resilient operations, built on strategy.",
  "type": "module",
  "license": "MIT",
  "author": "Oliver <oliver@pallas-tech.com>",
  "homepage": "https://pallas-tech.com",
  "repository": {
    "type": "git",
    "url": ""
  },
  "keywords": [
    "astro",
    "consulting",
    "operations-strategy",
    "professional-services"
  ],
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "format": "prettier --write ."
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.7.3",
    "@fontsource/cormorant-garamond": "^5.2.11",
    "@fontsource/source-sans-3": "^5.2.9",
    "astro": "^7.1.0",
    "sharp": "^0.35.2"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.9",
    "prettier": "^3.8.4",
    "typescript": "^6.0.3"
  },
  "engines": {
    "node": ">=22.12.0"
  }
}
```

- [ ] **Step 2: Update astro.config.mjs**

Replace site URL with localhost placeholder:

```js
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "http://localhost:4321",
  trailingSlash: "never",
  integrations: [sitemap()],
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
});
```

- [ ] **Step 3: Install dependencies**

Run: `npm install`
Expected: exits without errors, node_modules/ created

- [ ] **Step 4: Verify dev server starts**

Run: `npm run dev` for 5 seconds then kill
Expected: starts on localhost:4321 without errors

- [ ] **Step 5: Commit**

```bash
git add package.json astro.config.mjs
git commit -m "chore: configure project for Pallas Technology"
```

---

### Task 2: Site Configuration

**Files:**
- Modify: `src/config/site.ts`
- Create: `src/config/services.ts`
- Create: `src/config/approach.ts`
- Delete: `src/config/home.ts` (restaurant content — replaced by page-specific configs)

- [ ] **Step 1: Rewrite src/config/site.ts**

Replace restaurant config with Pallas Tech branding, multi-page nav links:

```typescript
export const siteConfig = {
  name: "Pallas Technology",
  tagline: "Resilient operations, built on strategy.",
  title: "Pallas Technology — Operations Strategy Consultancy",
  description:
    "Pallas Technology architects resilient operational foundations for engineering organizations. Diagnosing what's broken, designing realistic operating models, and enabling your team to sustain them.",
  locale: "en_US",
  defaultImage: "/og.png",
  email: "hello@pallas-tech.com",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Approach", href: "/approach" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
  ],
  effects: {
    reveal: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;
```

- [ ] **Step 2: Create src/config/services.ts**

```typescript
export const servicesContent = {
  hero: {
    eyebrow: "Services",
    title: "What we build together.",
    body: "Four engagement models, one methodology. Each designed for a specific stage of your operational maturity journey.",
  },
  services: [
    {
      title: "Diagnostic Deep-Dive",
      subtitle: "1–2 weeks · €5k–€10k",
      description: "Structured interviews, system observation, incident analysis, and team workshops. Delivers a findings report with a clear hypothesis about the 2–3 highest-leverage interventions — no obligation to continue.",
      features: [
        "Stakeholder and team interviews",
        "System observation and workload analysis",
        "Incident archeology and pattern identification",
        "Findings report with strategic options",
      ],
    },
    {
      title: "Operations Strategy & Target Operating Model",
      subtitle: "4–8 weeks · €20k–€40k",
      description: "The core engagement. For IT leaders who need to move from reactive firefighting to stable, predictable operations. Sourcing strategy, partner governance, roadmap, and leadership communication — integrated into a coherent operating model.",
      features: [
        "Current-state assessment: team topology, workload analysis, bottlenecks",
        "Target operating model: team structure, toolchain, escalation paths, SLOs",
        "Sourcing architecture: build vs. buy vs. partner decisions",
        "Technical architecture advisory (Go, K8s, hybrid cloud/on-prem)",
        "Multi-horizon roadmap with business case",
        "Governance framework and leadership communication",
      ],
    },
    {
      title: "Team Capability Building",
      subtitle: "Part of strategy engagement or standalone · €10k–€20k",
      description: "Not training. Real capability transfer that survives the engagement. Upskilling needs analysis, coaching for team leads, hiring support, and retention strategy for overloaded teams.",
      features: [
        "Capability needs analysis (what vs. what's asked for)",
        "Technical leadership coaching",
        "Hiring profiles and interview support",
        "Team motivation and retention strategy",
      ],
    },
    {
      title: "Advisory Retainer / Fractional Head of Operations",
      subtitle: "3–12 months · €10k–€25k/mo",
      description: "Part-time strategic leadership for clients who can't justify a full-time Head of Operations. Monthly check-ins, decision support, sourcing governance — with an explicit exit condition when your team can run without us.",
      features: [
        "Part-time strategic oversight of operations",
        "Sourcing and partner governance",
        "Monthly leadership check-ins",
        "On-call decision support for escalations",
        "Explicit exit condition built in",
      ],
    },
  ],
} as const;

export type ServicesContent = typeof servicesContent;
```

- [ ] **Step 3: Create src/config/approach.ts**

```typescript
export const approachContent = {
  hero: {
    eyebrow: "The Pallas Method",
    title: "An engineering framework for operational architecture.",
    body: "Five phases. No delivery. The goal is your independence.",
  },
  intro: {
    heading: "Why a method?",
    body: "Most consultancies sell you a target state and leave you to figure out how to get there. The Pallas Method is different: it's an engineering framework for operational architecture. Each phase produces a concrete output, and together they form a coherent path from where you are to where you need to be — with your team in control the entire way.",
  },
  phases: [
    {
      number: "01",
      title: "Ask",
      timeframe: "Week 1",
      description: "Structured interviews with stakeholders, team members, and adjacent teams. System observation. Data gathering — incidents, cycle times, work-in-progress, deployment frequency.",
      output: "Problem map, constraint inventory",
    },
    {
      number: "02",
      title: "Analyze",
      timeframe: "Weeks 2–3",
      description: "Map the current operating model. Identify the 2–3 interventions that will have the highest leverage. Not a laundry list — a hypothesis, tested against data from the Ask phase.",
      output: "Findings report, strategic options",
    },
    {
      number: "03",
      title: "Design",
      timeframe: "Weeks 3–5",
      description: "Target operating model, roadmap, team topology, sourcing strategy. Designed for the specific constraints of your environment — your team size, your technology stack, your regulatory context, your budget reality.",
      output: "Operating model document, transition roadmap",
    },
    {
      number: "04",
      title: "Enable",
      timeframe: "Weeks 5–12",
      description: "Coach the team through initial implementation. Help with hiring. Review decisions. Be the strategic backstop while they build muscle. We don't take over delivery — we make your team better at it.",
      output: "Capability transfer — measured by: can they run without us?",
    },
    {
      number: "05",
      title: "Step Back",
      timeframe: "Ongoing",
      description: "Reduce engagement to a check-in cadence — monthly or quarterly. You own the operations. The goal was never to keep you dependent; it was to make you self-sufficient.",
      output: "Your team, independently running the operating model",
    },
  ],
  principle: {
    heading: "Every engagement has an exit condition.",
    body: "The goal is not to keep the client dependent. It's to make them self-sufficient. When we step back, you should be able to run without us. That's how we know it worked.",
  },
} as const;

export type ApproachContent = typeof approachContent;
```

- [ ] **Step 4: Remove src/config/home.ts (restaurant content)**

Delete the file — no longer needed.

- [ ] **Step 5: Verify build still works**

Run: `npm run build`
Expected: builds to dist/ without errors

- [ ] **Step 6: Commit**

```bash
git add src/config/
git rm src/config/home.ts
git commit -m "feat: replace restaurant config with Pallas Tech content configs"
```

---

### Task 3: CSS Rewrite

**Files:**
- Modify: `src/styles.css` (971 lines → complete rewrite)

The CSS needs a full replacement from restaurant theme to consultancy theme. Palette: dark background (`#17130f`), warm accent (`#d98a34`), light foreground (`#f0e7d8`), muted text (`#a09888`).

Key sections: reset, typography, layout, header/nav, hero, section styles, service cards, approach timeline, about page, contact form, footer, animations, utilities, responsive.

- [ ] **Step 1: Write new src/styles.css**

Full CSS covering all 7 pages — reset, typography, layout, components, animation, responsive.

(Detailed CSS written in file — see implementation)

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/styles.css
git commit -m "feat: replace restaurant CSS with consultancy theme"
```

---

### Task 4: Core Components

**Files:**
- Modify: `src/components/Nav.astro`
- Modify: `src/components/Footer.astro`
- Modify: `src/components/SeoHead.astro`

- [ ] **Step 1: Rewrite Nav.astro**

Remove Michelin stars, restaurant branding, "Reserve" button. Add multi-page navigation with active state:

```astro
---
import { siteConfig } from "../config/site";
---

<header class="site-header">
  <div class="nav-grid">
    <a class="brand" href="/" aria-label={`${siteConfig.name} home`}>
      <span class="brand-name">{siteConfig.name}</span>
      <span class="brand-tagline">{siteConfig.tagline}</span>
    </a>
    <nav class="nav-links" aria-label="Primary navigation">
      {siteConfig.nav.map((item) => (
        <a href={item.href}>{item.label}</a>
      ))}
      <a class="button-link button-link--outline" href="/contact">
        <span class="ember-dot" aria-hidden="true"></span>
        Book a call
      </a>
    </nav>
    <details class="mobile-nav">
      <summary class="mobile-nav__toggle">Menu</summary>
      <nav class="mobile-nav__panel" aria-label="Mobile navigation">
        {siteConfig.nav.map((item) => (
          <a href={item.href}>{item.label}</a>
        ))}
        <a class="button-link" href="/contact">Book a call</a>
      </nav>
    </details>
  </div>
</header>
```

- [ ] **Step 2: Rewrite Footer.astro**

Remove restaurant address/hours, add Pallas Tech copyright and social:

```astro
---
import { siteConfig } from "../config/site";

const year = new Date().getFullYear();
---

<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <strong>{siteConfig.name}</strong>
      <p class="footer-tagline">{siteConfig.tagline}</p>
    </div>

    <div class="footer-col">
      <p class="label-eyebrow">Navigate</p>
      <ul class="footer-links">
        {siteConfig.nav.map((item) => (
          <li><a href={item.href}>{item.label}</a></li>
        ))}
      </ul>
    </div>

    <div class="footer-col">
      <p class="label-eyebrow">Contact</p>
      <p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
      <p class="footer-note">No recruiters. No agencies. No body shops.</p>
    </div>

    <div class="footer-col">
      <p class="label-eyebrow">Elsewhere</p>
      <ul class="footer-links">
        {siteConfig.social.map((item) => (
          <li><a href={item.href} target="_blank" rel="noreferrer">{item.label}</a></li>
        ))}
      </ul>
    </div>

    <div class="footer-bottom">
      <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
      <p>Built on strategy. <span class="ember-dot" aria-hidden="true"></span></p>
    </div>
  </div>
</footer>
```

- [ ] **Step 3: Update SeoHead.astro**

Already mostly generic — verify it works with new config.

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 5: Commit**

```bash
git add src/components/
git commit -m "feat: rewrite Nav and Footer for consultancy site"
```

---

### Task 5: Layout

**Files:**
- Modify: `src/layouts/BaseLayout.astro`

- [ ] **Step 1: Update BaseLayout.astro**

Remove restaurant-specific structured data types. Keep reveal animations. Add page title/description handling:

```astro
---
import "../styles.css";
import SeoHead from "../components/SeoHead.astro";
import { siteConfig } from "../config/site";

type Props = {
  title?: string;
  description?: string;
  image?: string;
  structuredData?: Record<string, unknown>;
  enableReveal?: boolean;
};

const { title, description, image, structuredData, enableReveal = siteConfig.effects.reveal } = Astro.props;
const pageTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.title;
const pageDescription = description || siteConfig.description;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#17130f" />
    <title>{pageTitle}</title>
    <meta name="description" content={pageDescription} />
    {enableReveal && (
      <script is:inline>
        document.documentElement.classList.add("reveal-ready");
      </script>
    )}
    <SeoHead title={pageTitle} description={pageDescription} image={image} structuredData={structuredData} />
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="site-shell">
      <slot />
    </div>
    {enableReveal && (
      <script is:inline>
        (() => {
          const header = document.querySelector(".site-header");
          const updateHeader = () => {
            header?.classList.toggle("is-scrolled", window.scrollY > 12);
          };

          updateHeader();
          window.addEventListener("scroll", updateHeader, { passive: true });

          const elements = Array.from(document.querySelectorAll(".reveal"));

          if (!elements.length) {
            return;
          }

          const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

          if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            elements.forEach((element) => element.classList.add("is-visible"));
            return;
          }

          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                  return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              });
            },
            {
              rootMargin: "0px 0px -12% 0px",
              threshold: 0.12,
            },
          );

          elements.forEach((element) => observer.observe(element));
        })();
      </script>
    )}
  </body>
</html>
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/layouts/BaseLayout.astro
git commit -m "feat: update BaseLayout for Pallas Tech"
```

---

### Task 6: Homepage

**Files:**
- Modify: `src/pages/index.astro`
- Cleanup: remove restaurant image imports from assets/

- [ ] **Step 1: Rewrite src/pages/index.astro**

Replace restaurant hero, concept, tasting menu, chef, interior, reservation with:
- Full-screen hero: value proposition, tagline, CTA
- Problem/solution statement
- Services summary (4 cards linking to /services)
- Approach preview (Pallas Method phases teaser)
- CTA section

Remove all restaurant-specific structured data, image imports.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: rewrite homepage for Pallas Technology"
```

---

### Task 7: Services Page

**Files:**
- Create: `src/pages/services/index.astro`

- [ ] **Step 1: Create services page**

Hero section, 4 service cards with description + feature lists, CTA to contact.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/services/index.astro
git commit -m "feat: add services page"
```

---

### Task 8: Approach Page

**Files:**
- Create: `src/pages/approach/index.astro`

- [ ] **Step 1: Create approach page**

Hero, intro paragraph, 5 phase timeline (Ask → Analyze → Design → Enable → Step Back), principle statement.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/approach/index.astro
git commit -m "feat: add approach page (Pallas Method)"
```

---

### Task 9: About Page

**Files:**
- Create: `src/pages/about/index.astro`

- [ ] **Step 1: Create about page**

Philosophy section ("Why I don't do delivery"), background (Accenture → independent), technical credibility (Go, K8s, platform architecture).

Content from `pallas-technology-business-outline.md` sections 1, 5 (About/Philosophy), and 2 (differentiator).

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/about/index.astro
git commit -m "feat: add about page"
```

---

### Task 10: Insights Page

**Files:**
- Create: `src/pages/insights/index.astro`

- [ ] **Step 1: Create insights page**

Page structure with heading and placeholder sections for Blog and Research. No actual posts yet — just the structure so the route exists.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/insights/index.astro
git commit -m "feat: add insights page (placeholder)"
```

---

### Task 11: Contact Page

**Files:**
- Create: `src/pages/contact/index.astro`

- [ ] **Step 1: Create contact page**

Inquiry form (name, email, company, message), Calendly placeholder, email fallback.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/contact/index.astro
git commit -m "feat: add contact page"
```

---

### Task 12: Work With Me Page

**Files:**
- Create: `src/pages/work-with-me/index.astro`

- [ ] **Step 1: Create work-with-me page**

ICP section: Engineering Directors, Heads of Infrastructure. Explicit "who this is NOT for" section. Engagement model overview. Price range reference. CTA to contact.

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 3: Commit**

```bash
git add src/pages/work-with-me/index.astro
git commit -m "feat: add work-with-me page"
```

---

### Task 13: Cleanup Restaurant Assets

**Files:**
- Delete: `src/assets/` (all restaurant images)
- Delete: `public/og.png` (replace with generic og image or placeholder)
- Keep: `src/env.d.ts`, `src/robots.txt.ts`

- [ ] **Step 1: Remove restaurant image assets**

```bash
rm -rf src/assets/*
```

- [ ] **Step 2: Create placeholder OG image**

Create a simple text-based og.png or just remove and reference nothing.

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: builds without errors

- [ ] **Step 4: Commit**

```bash
git add -A src/assets/
git commit -m "chore: remove restaurant image assets"
```

---

### Task 14: Final Verification

- [ ] **Step 1: Full build check**

Run: `npm run build`
Expected: clean build to dist/, no errors, no warnings

- [ ] **Step 2: Start dev server**

Run: `npm run dev` for 10 seconds then kill
Expected: server starts, all 7 routes accessible

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete Pallas Technology website implementation"
```