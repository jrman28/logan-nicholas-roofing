# Logan Nicholas Construction — Roofing & Exteriors
### Digital Business Card | North Alabama

[![Deployed on Vercel](https://img.shields.io/badge/Live%20Site-Vercel-black?logo=vercel)](https://logan-nicholas-roofing.vercel.app)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-B87333.svg)]()

---

> **Live Demo:** [https://logan-nicholas-roofing.vercel.app](https://logan-nicholas-roofing.vercel.app)

---

## Project Overview

A high-conversion, single-page digital business card built for **Logan Nicholas Construction**, a licensed roofing and exteriors contractor serving North Alabama and surrounding areas. 

The goal was to give Logan a professional online presence that directly supports Facebook advertising campaigns. Research shows that ad spend without a dedicated landing page results in significant revenue leak — this site is designed to be the "net" behind any ad campaign, capturing leads and converting them into phone calls.

---

## Design Aesthetic: "Traditional Clean"

### Philosophy
This project intentionally avoids the trendy dark-industrial aesthetic common in contractor sites. Instead, the design philosophy is **"Traditional Clean"** — a premium, trust-first experience that communicates reliability and professionalism to the homeowner demographic in North Alabama.

**Design Pillars:**
- **Authority via Typography**: Serif headings (`Playfair Display`) signal established credibility — the same visual language used by law firms and financial institutions.
- **Airy Layouts**: Generous white space and clean card components communicate organization and attention to detail.
- **Metallic Restraint**: Copper (`#B87333`) is used sparingly as an accent — it appears on CTAs, icon highlights, and brand markers. It evokes quality workmanship without overwhelming the page.

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--color-dark` | `#0B1221` | Nav, Footer, Dark Overlays |
| `--color-dark-muted` | `#16213E` | Secondary dark elements |
| `--color-accent` | `#B87333` | Copper — CTAs, icons, dividers |
| `--color-accent-hover` | `#9C5E26` | Hover state for accent elements |
| `--color-light` | `#FDFDF2` | Section backgrounds (warm ivory) |
| `--color-white` | `#FFFFFF` | Card backgrounds |

### Typography Stack
| Role | Font | Why |
|------|------|-----|
| Headings | `Playfair Display` (serif) | Classic authority, editorial feel |
| Body | `Inter` | Gold standard for clean legibility |
| Labels/Mono | `Source Code Pro` | License numbers, trust badges |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | Semantic HTML5 |
| Styling | Vanilla CSS (no frameworks) |
| Animation | [Motion](https://motion.dev/) (vanilla IIFE build) |
| Icons | [Phosphor Icons](https://phosphoricons.com/) |
| Fonts | Google Fonts |
| Hosting | Cloudflare Pages (production) / Vercel (demo) |
| Deployment | Git (GitHub → Vercel auto-deploy) |
| Domain | Cloudflare Domains (at close — $10.42/yr) |

---

## Project Structure

```
logan-nicholas-roofing/
├── index.html           # Main page — all sections
├── styles.css           # Design system & component styles
├── animations.js        # Motion.js scroll & entrance animations
├── assets/
│   ├── favicon.svg      # Custom LNC roof mark (SVG, scalable)
│   ├── favicon.png      # Fallback favicon
│   └── hero-bg.png      # AI-generated roofing crew hero image
└── README.md            # You are here
```

---

## Current Features

### ✅ Navigation
- Sticky dark navy nav with the **LNC roof mark SVG** logo
- Responsive: scales text cleanly from mobile to desktop
- Copper CTA phone button — collapses to icon-only on mobile

### ✅ Hero Section
- Full-viewport cinematic hero with a professional roofing crew image
- Staggered entrance animation (respects `prefers-reduced-motion`)
- Location badge with copper border-breathe animation
- Trust signals embedded: License `#31928`, Fully Insured

### ✅ Trust Strip
- Copper background band with 3 key value props (Free Inspection, Licensed & Insured, Storm Damage Specialists)
- Slide-in-from-left animation on scroll

### ✅ Services Grid (6 Services)
- Roof Replacement
- Storm Damage Repair
- Roof Inspections (Free)
- Gutters & Drainage
- Siding & Exteriors
- Flashing & Leak Repair
- Each card has navy top-border accent with hover lift

### ✅ Facebook CTA Section
- Replaces Google Reviews (client does not have a Google Business Profile yet)
- Facebook-branded "Leave a Recommendation" CTA
- URL is a placeholder — to be updated with Logan's Facebook Business Page URL on close

### ✅ Final CTA Section
- Large typography phone number (clickable `tel:` link)
- "Protect Your Home Today" call-to-action
- License number reinforcement

### ✅ Footer
- LNC brand mark repeated for consistency
- Service area & license info
- Clean dark navy background

### ✅ Micro-Animations
- Scroll progress bar (copper color)
- Spring-physics button hover effects
- Intersection Observer entry animations across all sections
- Mobile touch feedback on all CTAs

---

## Planned Features (Roadmap)

### Phase 2 — After Client Close
- [ ] **Domain Registration**: Lock in `LoganNicholasRoofing.com` or `LNRoofingAL.com` ($10.42/yr, Cloudflare Domains)
- [ ] **Cloudflare Pages Production Deploy**: Move from Vercel demo → Cloudflare Pages with custom domain
- [ ] **Facebook Business Page**: Set up Logan's page, wire the CTA button to the live URL
- [ ] **Google Business Profile**: Revisit once Facebook page is established — Google requires verification but the payoff for local SEO is significant

### Phase 3 — Growth Features
- [ ] **Senja.io Testimonials Widget**: Free tier (15 testimonials). Can be embedded in/alongside the Facebook CTA section as Logan's reputation grows
- [ ] **Local Service Area Pages**: Individual landing pages for Huntsville, Decatur, Madison, Athens — strong for local SEO
- [ ] **Before/After Gallery**: Photo grid of completed roof replacements
- [ ] **Free Quote Calculator**: Interactive form — "How big is your roof?" → estimated quote range → form capture → call
- [ ] **Storm Alert Banner**: Seasonal banner (spring/fall) that auto-activates based on time of year or triggered manually

---

## Business Context

| | |
|---|---|
| **Client** | Logan Nicholas Construction |
| **Service Area** | North Alabama & Surrounding Areas |
| **License** | #31928 |
| **Phone** | (256) 655-5568 |
| **Builder** | Ragland Labs |
| **Site Cost** | $1,500 (one-time) |
| **Hosting Cost** | $0/year (Cloudflare Pages) |
| **Domain Cost** | $10.42/year (Cloudflare Domains) |

---

## Deployment

### Demo (Vercel)
```bash
# Already deployed — managed via Vercel CLI
npx vercel --prod
```

### Production (Cloudflare Pages — at client close)
1. Connect `jrman28/logan-nicholas-roofing` repo to Cloudflare Pages
2. No build command needed (static site)
3. Output directory: `/` (root)
4. Point purchased domain to Cloudflare Pages custom domain settings

---

## Developer Notes

- This is a **pure static site** — no build step, no dependencies to install. Drop the files anywhere and it works.
- The `john_construction/` subfolder contains archived source files from the original template project (John's Concrete). These are kept for reference but are not part of the live site.
- `animations.js` uses the **Motion IIFE global build** loaded via CDN — this means it works with `file://` protocol for local development without needing a bundler.

---

*Built by [Ragland Labs](https://github.com/jrman28) — April 2026*
