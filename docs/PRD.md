# Portfolio Website PRD — Quest Log

Owner: Alejandro Luque Reigal · Draft for handoff to a coding agent · Stack: React + TypeScript + Vite + Tailwind · Static site, no backend

## Progress tracker (build checklist)

Tick items here as you finish them. The rules for each task are in section 18.

Work in milestones and commit after each. Tick items as they are done.

**M0 — Setup**

- [x] Create the React application
  - [x] Create the Vite + React + TypeScript project
  - [x] Configure ESLint and Prettier
  - [x] Configure Vitest
- [x] Configure Tailwind and assets
  - [x] Add Tailwind and map the color tokens to CSS variables
  - [x] Self-host the Inter and Space Grotesk fonts
- [x] Configure repository automation
  - [x] Add GitHub repository configuration
  - [x] Add the CI workflow for lint, typecheck, tests and build

**M1 — Theme and shell**

- [x] Dark/light theme foundations
  - [x] Define the color tokens and `data-theme`
  - [x] Detect the system theme and save an explicit override
  - [x] Set the initial theme in `<head>` to prevent a flash
- [x] EN/ES foundations
  - [x] Add the typed language context
  - [x] Add the language switcher
  - [x] Save the choice and update `<html lang>`
- [x] Desktop shell: About column + main area
  - [x] App-level `main` shell with `About` and `MainArea`
  - [x] Desktop two-column CSS Grid: 280px About column + remaining main area
  - [x] Apply the About column and main area tokens/components to the desktop layout
  - [x] Add the basic mobile layout switch below 768px
  - [x] Verify that desktop and mobile shell layouts render without overlap
  - [x] Quality gate passed

**M2 — Data and timeline**

- [x] Data model and content
  - [x] Define the typed `Entry` model
  - [x] Create `entries.ts` and replace placeholders with real content
  - [x] Add the localized nerd line and serious line fields
- [x] Timeline layout pure logic
  - [x] Implement month scaling and duration calculation
  - [x] Implement minimum-height and sub-lane overlap layout
  - [x] Unit test overlap, 1-week item, same-month items, ongoing and planned items
- [x] Timeline view
  - [x] Add the year axis and three lanes
  - [x] Render solid campaign/side-quest/training cards
  - [x] Render planned cards with a dashed outline
  - [x] Add proportional heights and tall-card content
  - [x] Quality gate passed

**M3 — Details**

- [x] Selection and navigation
  - [x] Sync the selected entry with `#id`
  - [x] Add stable newest-first entry ordering
  - [x] Add previous/next and jump-list navigation to the detail panel
- [x] Desktop details
  - [x] Add the timeline detail drawer beside or overlaying the lanes by breakpoint
  - [x] Dim non-selected cards and auto-pan horizontally to reveal the selected card
  - [x] Add the permanent list detail panel
  - [x] Add overlaps/At-the-same-time pills
- [x] Entry detail content
  - [x] Render nerd line, serious line, highlights and loot
  - [x] Render screenshots and store/GitHub links
- [x] List view
  - [x] Add chronological year headers
  - [x] Add neutral rows with colored left borders and type labels
  - [x] Remember the Timeline/List choice
  - [x] Quality gate passed

**M4 — Mobile**

- [x] Mobile shell
  - [x] Add the top language/theme bar
  - [x] Add the collapsed About accordion
  - [x] Add the Email, copy, CV, GitHub and LinkedIn button row
  - [x] Keep every tap target at 44px or larger
- [x] Mobile content
  - [x] Add the grouped chronological list
  - [x] Add the bottom sheet
  - [x] Add swipe handle and close/focus behavior
  - [x] Quality gate passed

**M5 — Contact**

- [x] Email and copy
  - [x] Add the runtime-built email address
  - [x] Add the mailto button
  - [x] Add copy fallback and a Copied announcement
  - [x] Show the visible address
- [x] Downloads and profiles
  - [x] Add the language-specific CV download
  - [x] Add GitHub and LinkedIn links
  - [x] Quality gate passed

**M6 — Quality**

- [ ] Accessibility
  - [x] Keyboard and screen-reader pass
  - [x] Add drawer/sheet focus handling
  - [ ] Check contrast for every color pair in both themes
- [ ] Performance and SEO
  - [ ] Optimize/compress images
  - [ ] Reach Lighthouse 90+ across all categories
  - [ ] Add meta tags and Open Graph/Twitter assets
  - [ ] Add the favicon and `robots.txt`
- [ ] Edge cases
  - [ ] Verify 320px width
  - [ ] Verify long Spanish strings
  - [ ] Verify entries without screenshots
  - [ ] Verify very long titles
  - [ ] Quality gate passed

**M7 — Deploy**

- [x] Deployment pipeline
  - [x] Configure GitHub Pages or the selected hosting provider
  - [x] Make the deploy workflow green on `main`
- [ ] Live verification
  - [x] Verify the live URL and HTTPS
  - [ ] Verify EN/ES on the deployed site
  - [ ] Verify light/dark on a real phone
- [ ] Profile links
  - [ ] Add the URL to LinkedIn
  - [ ] Add the URL to the CV
  - [ ] Add the URL to the GitHub profile README
  - [ ] Quality gate passed

## 1. Goal and context

A personal portfolio that recruiters and hiring managers can skim in under a minute. The owner is a Senior Mobile Engineer (Flutter/Dart, React Native, learning Kotlin/Spring). The site replaces "paste my GitHub link" with a clear story: jobs, side projects and training on one interactive timeline, plus contact buttons.

**Success criteria**

- Main content visible in under 2 seconds on a mid-range phone.
- Lighthouse 90+ in Performance, Accessibility, Best Practices and SEO.
- WCAG 2.1 AA contrast and full keyboard use.
- English and Spanish, light and dark, desktop and mobile.
- Content editable by changing one data file, with no code changes.

**Users**

- Recruiters (30–60 seconds, mostly mobile): want name, role, stack, CV, email.
- Engineers/hiring managers: want projects, tech used, repo and store links.

## 2. Scope

**In scope:** About column, proportional timeline, grouped list, detail panel/drawer/sheet, EN/ES switch, dark/light toggle, email button with copy, CV download, GitHub and LinkedIn links, screenshots per project, deployment with CI.

**Out of scope (for now):** blog, CMS, contact form, backend, analytics, authentication, animations beyond simple transitions.

## 3. Design reference

The approved mockups are in the Claude design canvas "Quest Log Portfolio – Mockups" (desktop timeline, drawer open, desktop list, mobile list, mobile sheet, light desktop, light mobile). If the agent cannot open it, use the specs below.

**Concept:** a quest log. Jobs are **Campaigns**, projects are **Side quests**, education is **Training**. Use the words as labels, but keep content easy to read.

**Type colors** (never use color alone: always pair with shape and text label)

| Type | Shape | Dark mode | Light mode (fill) | Light mode (text/borders) |
| --- | --- | --- | --- | --- |
| Campaign (jobs, main accent) | ● | #E8B04A | #E8B04A | #89580E |
| Side quest (projects) | ◆ | #3FB8A0 | #3FB8A0 | #11715E |
| Training (education) | ▲ | #9C86F0 | #9C86F0 | #6247C8 |

**Surface tokens**

| Token | Dark | Light |
| --- | --- | --- |
| Page background | #15131C | #EFE8DA |
| Card/panel | #1F1C2A | #F7F5EF |
| Border | #34304A | #D6CDB8 |
| Text | #EDE6D6 | #1B1A22 |
| Muted text | #A39FB0 | #5E5B6B |
| Text on colored fills | #15131C | #1B1A22 |

**Typography:** headings Space Grotesk (500/700), body Inter (400/500/600). Self-host with `@fontsource` packages instead of Google Fonts (faster, no third-party request).

**Light mode rule:** bright gold/green/violet are used as fills with dark text. For any thin text, outline or chip on a light surface, use the darker variants in the table above.

All contrast pairs must be verified with a contrast checker; the values above are estimates.

## 4. Screens and behavior

### 4.1 Desktop layout (1280px reference)

- **Left column (about 260–280px, always visible):** EN/ES switch and theme toggle on top, avatar (initials), name, title, short bio with "Read more" expander, stack in three tiers (Main / Also worked with / Learning), `Email me` button + copy icon + visible address, CV (PDF), GitHub, LinkedIn.
- **Main area:** title "Quest log", a `Timeline | List` switch, then the active view.
- **Timeline view (default):** years on the left axis (newest at the top), three lanes: Campaigns, Side quests, Training. Cards are solid color blocks with dark text. Card height is proportional to duration.
- **Detail in Timeline view:** clicking a card opens a slide-over drawer on the right (about 380px) that overlays the lanes, so the layout never shifts. The selected card stays highlighted. Esc or the close button closes it.
- **List view:** a narrower chronological list with year headers, plus a permanent info panel column on the right (about 380px) showing the selected item. List rows are neutral cards with a colored left border and a small same-color label (`● CAMPAIGN`, `◆ SIDE QUEST`, `▲ TRAINING`), main tech chips and a duration pill. The first/most recent item is selected by default.
- The choice Timeline/List is remembered.

### 4.2 Mobile layout (390px reference)

- Top bar with EN/ES switch and theme toggle.
- Avatar, name, title, then a collapsed "About me" accordion (bio, stack tiers, address text).
- Button row: `Email me` (primary), copy icon, CV, GitHub icon, LinkedIn icon. All tap targets at least 44px.
- One grouped list only (no timeline, no filters), same neutral cards with colored left border and type label, year headers, duration pill.
- Tapping a card opens a bottom sheet with the details (swipe handle, close button, focus trapped).

### 4.3 Detail content (panel, drawer and sheet)

For apps on a store: screenshot strip, one-line summary, **Legendary loot** (the 1–3 core technologies, in the type's highlight style) and **Common loot** (everything else), store and GitHub buttons. For repo-only projects: GitHub button and optionally an architecture diagram. For jobs: dates, org, 2–3 highlights, loot.

## 5. Timeline algorithm

- Scale: 4px per month (48px per year). `top = (maxDate − endDate) × scale`, `height = max(duration × scale, 36px)`.
- **Minimum height 36px** so a one-week item still shows its title on one line.
- **Overlaps inside a lane:** group items whose intervals overlap and place them side by side in sub-lanes (interval-graph coloring). Width is 100% divided by the number of sub-lanes in the group.
- **Ongoing items** have no end date and end at today. **Planned items** (`status: planned`) render as a dashed outline with no fill.
- **Tall cards** (above about 120px) show 2–3 highlights inside; shorter cards show title only. Titles stay visible while scrolling (sticky).
- Long empty gaps stay literal for now. Optional later: compress gaps with a "···" break.
- Keep this logic in pure functions (`layoutLane`, `monthsBetween`) so they are unit-tested.

## 6. Data model

All content lives in one typed file (`src/data/entries.ts`) with both languages. No code changes needed to add an entry.

```ts
type EntryType = 'campaign' | 'sidequest' | 'training';
type Status = 'done' | 'ongoing' | 'planned';
type L10n = { en: string; es: string };

interface Entry {
  id: string;                 // used in the URL hash, e.g. #pitwall
  type: EntryType;
  status: Status;
  title: L10n;
  org?: string;               // company, school or platform
  start: string;              // 'YYYY-MM'
  end?: string;               // omit when ongoing or planned
  summary: L10n;              // one line
  highlights?: { en: string[]; es: string[] };
  tech: { legendary: string[]; common: string[] };
  links?: { playStore?: string; github?: string; demo?: string };
  screenshots?: { src: string; alt: L10n; w: number; h: number }[];
}
```

Example:

```ts
{
  id: 'senior-flutter',
  type: 'campaign',
  status: 'done',
  title: { en: 'Senior Flutter Developer', es: 'Desarrollador Flutter Senior' },
  org: 'Dots · Memories',
  start: '2025-01',
  summary: { en: '[ONE LINE]', es: '[UNA LÍNEA]' },
  highlights: { en: ['[ACHIEVEMENT]'], es: ['[LOGRO]'] },
  tech: { legendary: ['Flutter', 'Bloc / Cubit'], common: ['GetIt', 'Freezed', 'go_router', 'Firebase'] },
}
```

Placeholders such as `[COMPANY]`, `[DATES]` and `[1-WEEK PROJECT]` in the mockups must be replaced with real content. Mark unknown fields `TODO` in code and never invent facts.

## 7. Technologies and why

| Technology | Why it is here |
| --- | --- |
| **React + TypeScript + Vite** | Matches the owner's React Native job targets and gives web credibility. Vite builds fast and outputs a static folder. |
| **Tailwind CSS** | Quick, consistent styling. Define the color tokens above as CSS variables and map them in the Tailwind config. |
| **CSS variables + `data-theme`** | Dark/light switching without re-rendering. Follow `prefers-color-scheme` by default, let the toggle override it, and save the choice in `localStorage`. |
| **Inline script in `<head>`** | Sets `data-theme` before first paint, which avoids a flash of the wrong theme. |
| **Simple i18n (typed dictionaries + React context)** | Only two languages, so avoid a heavy library. Detect `navigator.language`, save the choice, update `<html lang>`, `<title>` and meta description on switch. |
| **Hash navigation (`#id`)** | No router needed. Opening `#pitwall` selects that entry; selecting an entry updates the hash so links are shareable. Never put private values in the hash. |
| **Framer Motion (optional)** | Only for the drawer/sheet transition. Respect `prefers-reduced-motion`; CSS transitions are fine if it adds weight. |
| **@fontsource (Space Grotesk, Inter)** | Self-hosted fonts, `font-display: swap`, no third-party requests. |
| **Inline SVG icons** | GitHub, LinkedIn, copy, sun/moon. No icon library needed. |
| **Vitest + React Testing Library** | Unit-test the timeline layout functions, date helpers and the i18n/theme hooks. |
| **Playwright (optional)** | A smoke test: page loads, toggle theme, switch language, open an entry, copy email. |
| **ESLint + Prettier + `tsc --noEmit`** | Keep the code consistent and typed; run in CI. |
| **GitHub Actions** | Lint, typecheck, test, build and deploy on every push to `main`. |
| **Images in WebP** | Compress screenshots, set width/height, lazy-load (`loading="lazy"`), always write alt text. |

Do not add dependencies beyond this list without asking the owner.

## 8. Email, CV and links

Small details that matter:

- **`Email me` button:** a `mailto:` link with a prefilled subject (`encodeURIComponent`), for example "Hello from your portfolio". Label it "Email Alejandro" for screen readers.
- **Copy icon next to it:** `navigator.clipboard.writeText(address)`; if the Clipboard API is unavailable, fall back to a hidden `<textarea>` and `document.execCommand('copy')`. Show "Copied" for 1–2 seconds and announce it in an `aria-live="polite"` region.
- **Visible address as text (desktop About column, and inside the expanded About on mobile):** some recruiters paste the address into their tracker, and some browsers have no mail app, so `mailto:` alone often fails.
- **Spam protection:** do not write the full address in the static HTML. Build it at runtime from two parts (for example `user` + `@` + `domain`, stored in an env var or constant). This stops simple scrapers but not bots that run JavaScript, so use a dedicated address for job applications.
- **CV:** a PDF download button. Keep `cv-en.pdf` and `cv-es.pdf` in `public/` and serve the one matching the active language.
- **GitHub and LinkedIn:** icon links with `aria-label`s and `rel="noopener noreferrer"` when opening in a new tab.

## 9. Accessibility

- Every timeline card and list row is a real `<button>` with `aria-pressed` or `aria-selected`; visible focus ring.
- Timeline drawer: a non-modal dialog; focus moves in when opened from a card and returns on close. Other cards remain usable. The mobile sheet is modal, traps focus, and restores it on close. Esc closes both.
- Type is always shown by shape and text label as well as color (for color-blind visitors).
- Respect `prefers-reduced-motion`.
- Check at 320px width, at 200% zoom, with keyboard only and with a screen reader.

## 10. Performance and SEO

- Static build only. Target a small bundle (no heavy libraries) and lazy-load screenshots.
- Meta title and description (EN/ES), canonical URL, Open Graph and Twitter card image (1200×630), favicon, `robots.txt` and a one-line sitemap.
- Optional JSON-LD `Person` schema.
- No analytics at first. If added later, choose a privacy-friendly one.

## 11. Suggested structure

```
src/
  data/entries.ts        # all content, EN + ES
  i18n/                  # dictionaries + LanguageProvider
  theme/                 # tokens.css, ThemeProvider
  lib/timeline.ts        # layout functions (pure, tested)
  components/
    AboutColumn/ Timeline/ ListView/ DetailPanel/ Drawer/ Sheet/
    EmailButton/ TypeLabel/ ViewToggle/ Controls/
  App.tsx
public/ cv-en.pdf cv-es.pdf og-image.png
```

## 12. Build checklist

The build checklist moved to the top of this document, under Progress tracker, so it is easy to find.

## 13. Deployment

**Recommended: GitHub Pages with GitHub Actions** (free, same place as the code).

1. Create the repo. If the site lives at `https://<user>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.ts`. For a user site (`<user>.github.io`) or a custom domain, keep `base: '/'`.
2. In the repo, open Settings → Pages and set the source to "GitHub Actions".
3. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --run
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Check the current major versions of these actions before using them.

4. Push to `main`. The Actions tab shows progress, and the live URL appears in the deploy job.
5. **Custom domain (optional):** add it under Settings → Pages, create the DNS record your registrar needs (a CNAME to `<user>.github.io` for a subdomain), wait for the certificate, and enable "Enforce HTTPS". Use `base: '/'`.
6. **Environment values** (such as the email parts) go in `.env` files for local work and in repository variables for CI. They end up in the public bundle, so never put real secrets in a static site.

**Alternatives:** Netlify or Cloudflare Pages. Connect the repo, set the build command to `npm run build` and the output folder to `dist`, add environment variables in their dashboard, and each push deploys automatically. Both give preview URLs for branches and easy custom domains.

## 14. Content the owner must provide

- [ ] Real dates (start/end by month) for every job, project and course
- [ ] Bio in English and Spanish (2 lines + a longer version)
- [ ] Per project: summary, 2–3 highlights, Legendary tech, Common tech, links
- [ ] 2–3 screenshots per app on a store (WebP, with alt text)
- [ ] CV PDFs in English and Spanish
- [ ] Dedicated email address, GitHub and LinkedIn URLs, optional photo

## 15. Working agreement for the coding agent

- Follow the milestones in order; commit after each and keep commits small.
- Ask before adding any dependency not listed in section 7.
- Keep components small; put the timeline math in pure, tested functions.
- Use `TODO` markers for missing content and never invent facts, dates or numbers.
- No backend, no secrets in the repo, no tracking.
- At the end of each milestone, report what was done, what is left and any decisions that need the owner.

## 16. Selection, dimming and focus states

These rules extend section 4. They apply to timeline cards and list rows.

- **Selected item (all views):** a 2px solid ring in the text color (light on dark, dark on light) with a 2px offset. Do not rely on color alone. Set `aria-pressed` (or `aria-selected`) on the selected button.
- **Timeline view, while the detail drawer is open:** dim all non-selected cards to about 70% opacity. Do not go lower, because text on the gold and green blocks becomes hard to read, and those cards stay clickable. Clicking another card swaps the drawer content without closing it.
- **List view (desktop):** ring only, no dimming. The info panel is permanent and the list stays fully readable.
- **Mobile:** no lasting selection state, because the bottom sheet covers the screen. Show a pressed state while tapping, and keep the ring on the card behind the sheet.
- **Keyboard focus vs selected:** use two different looks. Focus is a thicker offset outline in the accent color (visible with keyboard only, via `:focus-visible`). Selected is the ring described above. Never let the two be confused.
- **Reduced motion:** the dim and ring changes should not animate when `prefers-reduced-motion` is set.

**Two lines per entry (nerd line and serious line):**

- **Nerd line** (`tagline` in the data): quest-style, shown on tall timeline cards, in list rows (up to two lines on mobile), and in the detail view as a larger quote-style line.
- **Serious line** (`summary` in the data): plain one-liner, shown only in the detail view, directly under the nerd line, in italics and a distinct blue (`#8DB8D8` in dark mode, `#326185` in light mode). It must be worded differently from the CV text.

**Open decision (owner to confirm):** in the timeline view the detail drawer currently overlays the right part of the lanes, which hides some cards while it is open. Alternative: push the layout so the lanes compress to make room (all cards stay visible and clickable, but lanes get narrow). Until confirmed, build the overlay version and keep it easy to change.

## 17. Final desktop, light and mobile decisions (overrides sections 4.1, 4.2 and 16 where they conflict)

The open decision in section 16 (overlay vs push) is settled: there is no overlay at 1280px and up. The detail drawer sits beside the lanes. Below that width it overlays them.

### 17.1 Desktop states

- **Idle (nothing selected):** the About column is expanded (about 280px) with the bio, stack tiers and buttons. There is no detail panel. The lanes use the remaining width.
- **Entry selected at 1280px and up:** the About column stays expanded and the main area is reduced to make room for the detail panel. The detail panel remains about 320px beside the lanes, with no overlay.
- **Entry selected at 768–1279px:** the About column collapses to a 64px rail and the detail panel overlays the lanes.
- **Rail contents (top to bottom):** expand/collapse button (`»` / `«`), avatar, Email, Copy email, CV, GitHub, LinkedIn (44px icon buttons), then at the bottom the language and theme buttons. In the expanded column the language and theme buttons are also at the bottom, so they never move.
- **Collapse rules:** a manual collapse or expand is remembered. Selecting an entry auto-collapses the column only if it was expanded. Closing the panel keeps the column collapsed until the user manually expands it.
- **Auto-pan:** the timeline scrolls so the selected card is never covered by the panel. If the screen is too narrow for the lanes and the panel, the panel overlays the lanes and the timeline keeps the selected card in view.

### 17.2 Detail panel (desktop) and sheet (mobile)

Top to bottom: navigation row, “At the same time” pill, type label, title, org and dates, nerd line (quote style), serious line (italic, soft blue), highlights, Legendary loot (core stack), Common loot (also used), then screenshots and store/GitHub buttons when they exist.

- **Navigation row:** `‹  n / N ▾  ›` and a close button. The arrows step through all entries in one fixed order: planned, then ongoing, then done. Planned entries sort by newest start date, with undated entries last. Other entries sort by newest end date, then lane (Campaign, Side quest, Training), then longest duration. Remaining ties use English title and ID. Ongoing items use the current month as their end date. The counter is a button that opens a plain list of all entries to jump to any one. There is no dot strip and no scrolling strip.
- **Ordering details:** tie-breakers are locale-independent, so changing language does not reorder navigation.
- **At the same time pill:** shown only when the entry overlaps in time with others (their date ranges intersect). It sits directly above the type label, in a subtle blue tint (`#8DB8D8` on `rgba(141,184,216,.14)` in dark mode, `#326185` on `rgba(58,111,150,.12)` in light). Clicking it selects that entry. If there are several, show one pill each, wrapping onto lines.
- **Esc** closes the panel, and arrow keys move to the previous or next entry when focus is inside the panel.

### 17.3 Flexible layout (no hard-coded pixel widths)

- Use CSS Grid with limits, for example: rail `64px`, lanes `repeat(3, minmax(160px, 1fr))`, detail panel `clamp(280px, 25vw, 340px)`, and a `24px` gap between major columns.
- The pixel values in the mockups are for a 1280px frame only. Tokens below are the defaults.
- Card content adapts with container queries: very narrow cards show an ellipsis title only, wider cards add the org and the nerd line. Overlapping half-width cards get a `title` tooltip.
- Breakpoints: 1280px and up is the layout described here; about 1024–1279px shows the panel as an overlay; below 768px it becomes the mobile layout.
- Fixed on purpose: the timeline scale (4px per month, 48px per year), the 36px minimum card height and the 44px minimum tap target.

### 17.4 Spacing and shape tokens

| Token | Value |
| --- | --- |
| Page padding | 32px |
| Major column gap (rail to timeline, timeline to panel) | 24px |
| Lane gap | 10px |
| Year axis width | 34px |
| Card padding | 8px vertical, 10px horizontal |
| Panel padding | 16px vertical, 20px horizontal |
| Card radius / panel radius | 8px / 16px |
| Selected ring | 2px, offset 2px |
| Minimum card height | 36px |
| Minimum tap target | 44px |

The canvas has a “SPEC – spacing redlines” screen that shows these measurements on the final dark screen.

### 17.5 Light mode differences

- Use the surface and accent tables in section 3. The page background is a warm sand (`#EFE8DA`) and cards and panels use `#F7F5EF`, so nothing is pure white.
- Colored fills (cards, avatar, primary buttons) stay the same bright colors with dark text. Use the darker variants for any thin text or outline: `#89580E` (gold), `#11715E` (green), `#6247C8` (violet).
- The planned (dashed) card uses `#11715E` for border and text in light mode.

### 17.6 Mobile differences

- No rail and no timeline: a top bar with the language and theme buttons, the name and role, a collapsed “About me” accordion, and a button row (Email, Copy, CV, GitHub icon, LinkedIn icon).
- One grouped list with year headers and duration pills. Each card shows the nerd line, limited to two lines.
- Tapping a card opens a bottom sheet with the same content and navigation row as the desktop panel, plus the At the same time pill.
- No lasting selected state, no dimming and no auto-pan. Only a pressed state while tapping.
- Touch targets stay at 44px or more.

## 18. Working mode, quality gate and code rules (overrides section 15 where they conflict)

The goal of this section is to avoid a big refactor at the end of the project. Small clean-ups happen inside every task.

### 18.1 Working mode

- **Tutor mode is the default**, as in the project's Copilot instructions: one concept at a time, a short explanation, then a small exercise for the owner to do. Give hints before answers. Give a full solution only when the owner asks for it.
- This replaces “the agent writes the code” in section 15. The rest of section 15 still applies: ask before adding dependencies, use TODO placeholders for missing content, never invent facts, no secrets in the repo.
- At the start of every session, read this PRD, say which milestone is in progress and what the next unchecked task is. Do not introduce work from later milestones unless the owner asks.
- If UI details conflict between sections, section 17 wins.

### 18.2 Quality gate (end of every task, before checking its box)

Every milestone M0–M7 in the Progress tracker at the top ends with an extra item: **“\[ \] Quality gate passed”**. Run the gate after each task and again at the end of the milestone. In tutor mode the owner answers first and the agent gives hints.

- [ ] No component over about 150 lines or about 4 levels of JSX nesting. What could be extracted?
- [ ] No markup or group of classes repeated twice or more. Should it be a component?
- [ ] No hard-to-scan `className` strings. Keep long Tailwind groups in named constants or multiline arrays, with JSX reading like a description.
- [ ] No logic inside JSX that belongs in a custom hook or a pure function in `lib/`.
- [ ] No hex colors and no visible hard-coded text. Colors come from tokens and text from the EN/ES dictionary.
- [ ] No `any`. Types are shared, and content lives in `entries.ts`.
- [ ] Lint, typecheck and tests pass.
- [ ] Accessibility basics: semantic element, accessible name, visible focus.

**Rules for findings:** fix them in the same task. Never leave a “refactor later” note. If a fix is too big for the task, add a checkbox to the current milestone, not a future one. The quality gate is part of the work and is not an unsolicited refactor.

### 18.3 Code rules

- **Components:** one component, one responsibility. One folder per component with an `index` file and its test next to it. Stateful logic goes in custom hooks (`useSomething`).
- **Pure logic first:** timeline layout, ordering, overlap detection and date helpers live in `lib/` as pure functions. Write their Vitest tests before building the UI that uses them.
- **Tailwind:** define the color and spacing tokens as CSS variables and map them in the Tailwind theme (surface, muted, text, border, campaign, side quest, training, serious line). No raw hex values in components. No dynamically built class names (such as `bg-${x}`), because Tailwind cannot detect them: use a lookup map with full class names. Inline `style` only for computed numbers such as timeline `top`, `height`, `left` and `width`. Repeated class groups become components. Use arbitrary values only for the timeline scale or true one-offs. Check the documentation of the Tailwind version in use, because the configuration style differs between major versions.
- **Tailwind readability:** break long class groups into named constants or multiline arrays instead of leaving dense template strings inside JSX. Prefer semantic names such as `panelClassName` and `segmentedButtonClassName`.
- **i18n:** every visible string goes through the typed EN/ES dictionary from the first component, never added later.
- **Accessibility:** semantic elements and accessible names from the start (cards are buttons, `aria-pressed` on the selected one).
- **Imports and types:** use a `@/` path alias, no `any`, shared types in one place.
- **Dependencies:** ask first. The allowed list is in section 7.

### 18.4 Habits

- One commit per checked box, with a clear prefix (`feat:`, `fix:`, `refactor:`, `test:`).
- Run lint, typecheck and tests before checking a box.
- Record any deviation from this PRD as a one-line note under the relevant milestone, so the document stays true.
- At the end of a session, summarize what changed and the quality-gate results.

### 18.5 Web gotchas for a Flutter developer

- CSS `flex` defaults to `row` (React Native defaults to `column`).
- State updates are batched, and effects and event handlers can capture stale values.
- `useEffect` needs cleanup and correct dependency arrays (listeners, hash changes).
- Do not store derived values in state. Compute them.
- List items need stable `key`s, forms need controlled inputs, and JSX uses `className` and camelCase SVG attributes.
- `localStorage` is synchronous (unlike React Native's AsyncStorage).
- Vite and TypeScript errors look different from Metro and Dart errors.
