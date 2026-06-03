# Linkage VA Hub — Build Specification

**Project root (work HERE):** `/Volumes/Extreme SSD/Linkage New/` (this folder is bind-mounted into the Paperclip container at the same path)

## Mission
Reproduce the Figma design **pixel-faithfully** as a production website using **Astro** (https://astro.build/). The site is a Filipino Virtual Assistant marketplace: employers hire VAs, job seekers find VA work and training.

Figma source: https://www.figma.com/design/avFQwRopWppCj9scO2DRlg/Linkage-VA-Website

## Non-negotiable requirements
1. **Astro** — static-first. Use `.astro` components; client-side JS only where interactivity demands it (nav dropdowns, mobile menu, tabs, carousels, form validation).
2. **Pixel-faithful to the design references** in `design/pages/*.png` (1920px desktop renders, full length). READ THE PNG for the page you are building before writing any code, and compare your output against it.
3. **100% mobile compatible** — every page must be fully responsive (375px, 768px, 1024px, 1440px+). The Figma only shows desktop; derive sensible mobile layouts (stack columns, hamburger menu, horizontal-scroll card rows where appropriate). No horizontal overflow at any width.
4. Shared `Header` (with the 5 hover/click dropdowns — see `design/components/dropdown-*.png`) and `Footer` used by every page via a base Layout.
5. Semantic HTML, real `<a>` links between pages, accessible (alt text, labels, focus states).
6. Deployable on **Vercel** (final step; `@astrojs/vercel` adapter or pure static output).

## Design tokens (from Figma variables)
- Primary (Purple Blue 500): `#4318FF` — note: many surfaces in the comps render as a corporate blue family; ALWAYS sample colors from the PNGs when in doubt.
- Secondary Grey 600: `#A3AED0`
- Secondary Dark Grey 900 (dark navy text/surfaces): `#1B2559`
- Heading Text (Light): `#192434`
- White: `#FFFFFF`
- Typography: match the comps (geometric sans — check PNGs; use a Google Font that matches, e.g. DM Sans / Plus Jakarta Sans family look).

## Pages (route ⇄ design reference)
| # | Route | Design PNG | Frame |
|---|-------|-----------|-------|
| 1 | `/` Homepage | `design/pages/01-homepage.png` | 1920×5712 |
| 2 | `/sign-in` | `design/pages/02-sign-in.png` | 1920×2517 |
| 3 | `/post-a-job` | `design/pages/03-post-a-job.png` | 1920×2069 |
| 4 | `/business-intake` | `design/pages/04-business-intake.png` | 1920×2069 |
| 5 | `/apply-as-va` | `design/pages/05-apply-as-va.png` | 1920×2388 |
| 6 | `/start-training` | `design/pages/06-start-training.png` | 1920×1845 |
| 7 | `/find-a-job` | `design/pages/07-find-a-job.png` | 1920×4172 |
| 8 | `/find-a-virtual-assistant` | `design/pages/08-find-a-virtual-assistant.png` | 1920×3714 |
| 9 | `/va-profile` (View Profile) | `design/pages/09-view-profile.png` | 1920×2478 |
| 10 | `/va-profile/work-history` | `design/pages/10-work-history.png` | 1920×2478 |
| 11 | `/va-profile/reviews` | `design/pages/11-reviews.png` | 1920×2478 |
| 12 | `/va-profile/certificate` | `design/pages/12-certificate.png` | 1920×2076 |
| 13 | `/job/[description]` (Job Description) | `design/pages/13-job-description.png` | 1920×4370 |
| 14 | `/job-seekers` | `design/pages/14-job-seekers.png` | 1920×1844 |
| 15 | `/employer` | `design/pages/15-employer.png` | 1920×1844 |

Pages 9–12 are the same VA-profile shell with tab navigation (Profile / Work History / Reviews / Certificate) — build as one layout + tabbed sub-pages.

## Nav dropdowns (`design/components/`)
- `dropdown-hire-talent.png` — Hire Talent menu
- `dropdown-training.png` — Training menu
- `dropdown-find-works.png` — Find Works menu
- `dropdown-why-linkage.png` — Why Linkage menu
- `dropdown-pricing.png` — Pricing menu
- `component-129.png` — composite nav reference

## Content & data
- Use the exact headline/section copy visible in the PNGs. VA cards, job cards, testimonials etc. should be driven from local data files (`src/data/*.ts` or JSON) with realistic placeholder entries matching the comps (photos via local placeholder images or https://i.pravatar.cc / unsplash placeholders).
- Photography in heros/collages: extract the layout, use license-free placeholder images of similar composition.
- Forms (Sign In, Post a Job, Business Intake, Apply as VA, Start Training): build full UI + client validation. Wire submission to Supabase ONLY in the dedicated backend issue — until then `console.log` + success state.

## Project conventions
- `src/layouts/BaseLayout.astro`, `src/components/` (Header, Footer, Button, Card, SectionHeading, etc. — reuse aggressively), `src/styles/` (CSS custom properties for tokens), `src/data/`.
- Plain modern CSS (custom properties + flex/grid) or Tailwind — pick ONE and stay consistent across all pages.
- Each issue's deliverable must `npm run build` cleanly with zero errors before being marked done.

## Verification checklist per page (do this before marking done)
1. `npm run dev`, screenshot/compare against the design PNG at 1920w.
2. Resize 375 / 768 / 1024 — no overflow, readable, tap-targets ≥44px.
3. `npm run build` passes.
4. All header/footer links resolve to real routes.
