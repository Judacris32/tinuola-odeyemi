# Tinuola Odeyemi · Portfolio

Personal portfolio for **Tinuola Odeyemi**, Team Lead, Data Analytics (Abuja).
Designed and built by JayDev Stack.

**Concept: "Data you can trust".** The site reads like a well-made report coming to life. The palette comes from the red / amber / green (RAG) status colours analysts use in KPI reports, which also match the red, orange and green outfits in Tinuola's portraits.

## Stack

- Next.js 14 (App Router) + TypeScript, fully static
- Tailwind CSS (design tokens in `tailwind.config.ts`)
- Framer Motion for all animation
- `next/image` with blur placeholders, AVIF/WebP
- Self-hosted fonts via Fontsource: **Fraunces** (display) and **Manrope** (body)
- No backend. Contact is email-first: big email, copy button and mailto.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

Deploy: push to GitHub and import into Vercel. No environment variables needed.

> `package.json` pins `framer-motion` to 11.11.17 and overrides `csstype` to 3.1.3. Newer csstype adds a CSS `pathLength` type that breaks Framer Motion's SVG typings (`animate={{ pathLength: 1 }}` fails to type-check). Leave these pins in place.

## Pages

| Route | What's on it |
|---|---|
| `/` | Hero slideshow with a self-drawing chart line, recognition marquee, intro, "What I do" photo cards, selected work, the 10-check validation scroll section, career line chart, award funnel, insights and teaching teasers |
| `/about` | Story with red-suit portrait, quick facts, "How I work" steps, career chart, toolkit, education |
| `/projects` | All four case studies |
| `/projects/[slug]` | Case study: hero, stat tiles, the question, original dashboard (click to enlarge), what I did, what the data shows, redrawn charts, prev/next |
| `/recognition` | Both awards with trophy photos, the 202 → 88 → 1 funnel, press cards |
| `/insights` | Blueprint article feature, checklist summary, beliefs, Medium link |
| `/teaching` | Subjects taught, teaching approach, training call to action |
| `/contact` | Big email, copy button, LinkedIn and Medium, reasons to get in touch |
| 404 | "This page didn't pass the checks" |

SEO: per-page metadata, Open Graph image (`app/opengraph-image.jpg`), favicon set, `sitemap.xml`, `robots.txt` and Person JSON-LD in `app/layout.tsx`.

## Structure

```
app/                    routes, icons, OG image, sitemap, robots
components/layout/      Header (report-tabs navbar), Footer, CtaBanner
components/ui/          Container, Section (tones, curve edge, watermark), SectionHeading, StatusPill,
                        Button, CopyEmail, PageHero, ReportFrame (+ lightbox), ToolTag, Marquee, Logo, ChartLine
components/motion/      Reveal / Stagger, SplitWords, CountUp, ImageReveal
components/charts/      DonutChart, BarChart, ChartCard
components/home/        HomeHero, ValidationChecklist, CareerChart, PhotoCard
components/projects/    ProjectCard
components/recognition/ AwardFunnel
content/                ALL copy and data: site.ts, projects.ts, career.ts, checklist.ts, recognition.ts, images.ts
assets/images/          optimised photos and cleaned dashboards
public/logo/            logo SVGs (mark and lockup, navy and ivory)
```

To change text, edit the files in `content/`. You shouldn't need to touch components.

## Design system

| Token | Hex | Use |
|---|---|---|
| navy | `#0B1D3A` | base, dark sections, text |
| ivory | `#FBF6EE` | light sections |
| peach | `#FDE8D4` | alternate light sections |
| signal (red) | `#C8102E` | primary buttons, active tab |
| amber | `#F08A24` | highlights, accents on dark (fills and large text only) |
| emerald | `#0B6E4F` / `#06422F` | career section, "passed" states |

- **Hover rule:** every hover changes both the background and the text colour (0.45s).
- **Navbar ("report tabs"):** a credentials ticker on top, then links styled like Power BI page tabs. The active page is a red tab, and its underline fills with reading progress. The bar flips from ivory to navy on scroll. On mobile, a small bar-chart Menu button opens a bottom sheet.
- **Sections:** alternate ivory, peach, navy and emerald. Each meets the one above along a soft chart-line curve, with faded watermarks (line, donut, check, bars, logo mark).
- **Headings:** centred, a status pill label, Fraunces display heading with one italic accent word (`*word*` in the content strings).
- **No dark mode** (by choice), no numbered section tags, no footer clock.

## Content notes

- **Case studies** are written from what is visible in Tinuola's dashboards and her datascienceportfol.io summaries. Every figure in the "Key figures, redrawn" charts is read directly from her dashboards. "Listing value by district" is the dashboard's percentage shares × ₦803bn, rounded.
- **Dashboard images** are phone photos of her screen, straightened, cropped (taskbar and ribbon removed) and sharpened. KPI cards that sum meaningless figures ("Sum of Year", "Sum of CreditScore") were cropped out of the top of the budget and bank images.
- **Press** links were checked: Blueprint (her byline, 12 Nov 2024) and New Telegraph (9 Dec 2025) were fetched and confirmed. The Independent (26 Jul 2025, Abisola Shojobi) blocks automated access and was confirmed from a screenshot.
- **No personal documents** (letters, certificates, IDs) appear anywhere. Only facts from them are used, such as her title and start dates.

## Before launch checklist

- [ ] **Domain:** set the real domain in `content/site.ts` → `site.url` (currently `https://tinuolaodeyemi.com`). Sitemap, canonical URLs and the OG image all use it.
- [ ] **LinkedIn URL:** two versions exist: `/in/tinuola-odeyemi/` (used now) and `/in/tinuolaodeyemi` (on her CV and profile export). Confirm which one is right in `content/site.ts`.
- [ ] **Case study review:** ask Tinuola to read `content/projects.ts`, especially the "approach" and "findings" lines, and add the data source for each project.
- [ ] **Titans of Tech details:** 202 nominations, 88 shortlisted, highest overall score, 25 July 2025 at the Oriental Hotel, Lekki. These come from her award notification. Confirm them in `content/recognition.ts`.
- [ ] **Google Analytics Certificate year:** her CV says 2026. Confirm in `app/about/page.tsx`.
- [ ] **Portrait resolution:** the supplied portraits are small (608 to 810px wide). Ask for the originals and drop them into `assets/images/` with the same file names.
- [ ] **Cleaner dashboards (optional):** if she can export from Power BI (File → Export → PDF, or Win + Shift + S), replace `assets/images/dash-*.jpg` with the same names. The budget dashboard's table still shows a "Sum of Year" column.
- [ ] **TechTrends Africa feature (Jan 2025):** left out because the link couldn't be verified. Add it to `press` in `content/recognition.ts` once you have a working URL.
- [ ] **Phone number:** intentionally not shown. Add it to `site.ts` only if she wants it public.
- [ ] **Site credit:** "Site by JayDev Stack" in the footer. Remove it in `components/layout/Footer.tsx` if not wanted.

## Image credits

- **Portraits, trophy photos and dashboards:** supplied by Tinuola Odeyemi.
- **Workspace, classroom, awards-stage and project hero images:** generated for this site with an AI image tool, checked for invented text and figures.
- **Logo:** designed for this site (donut-chart "T" monogram).
