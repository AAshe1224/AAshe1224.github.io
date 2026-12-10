# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single scrolling portfolio page for Austin Ashe, deployed to GitHub Pages by GitHub Actions.

**Architecture:** One Astro page, `src/pages/index.astro`. Project, experience and skills content are arrays in its frontmatter, and the markup loops over them. Scoped `<style>` and one inline `<script>` handle the scroll fade-in, the active nav highlight and the mobile menu. A Node script checks the built HTML for required content and for forbidden personal data.

**Tech Stack:** Astro 7 (already installed), plain CSS, vanilla JS, GitHub Actions (`withastro/action`, `actions/deploy-pages`). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-design.md`

## Global Constraints

- **Personal data:** No phone number, no personal (iCloud) email, no home address or ZIP anywhere in the output. The check matches these by pattern, so no real values appear in the repo.
- **Email:** The only email is `austinashe.tech@gmail.com`.
- **Resume:** No resume download link.
- **CPA client:** The CPA firm is never named.
- **Colors:**
  - Accent `#60a5fa` (only accent)
  - Background `#0b0d10`
  - Card background `#11151a`
- **Fonts:** System sans stack, with a mono stack for labels. No web fonts.
- **Breakpoint:** Below 860px the sidebar becomes a sticky top bar with a menu button.
- **Motion:** Fade-in and smooth scroll are off under `prefers-reduced-motion: reduce`. Content stays visible with JS disabled.
- **Commits:** None until Austin has seen the changes. The tasks below end in verification, not commits. There's one commit at the end, after approval.

## Review Focus

1. **JS disabled:** all sections must still be visible. The hidden state comes from a class the script adds to `<html>`. *(Task 2, step 3)*
2. **Reduced motion:** no fade and no smooth scroll. *(Task 3, browser check)*
3. **Phone width (375px):** no horizontal scroll, and the menu opens and closes and sets `aria-expanded`. *(Task 3, browser check)*
4. **Keyboard only:** the skip link is the first tab stop, and focus rings are visible on the accent color. *(Task 3, browser check)*
5. **External links:** use `target="_blank" rel="noopener"`. *(Task 2, step 1 asserts `rel="noopener"` is present)*

---

### Task 1: Deploy config

**Files:**
- Modify: `astro.config.mjs`
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1:** In `astro.config.mjs`, set `defineConfig({ site: 'https://aashe1224.github.io' })`.
- [ ] **Step 2:** Create the workflow.
  - Trigger on `push` to `main` and on `workflow_dispatch`.
  - Permissions: `contents: read`, `pages: write`, `id-token: write`.
  - Job `build` uses `actions/checkout@v4`, then `withastro/action@v5`.
  - Job `deploy` needs `build`, uses environment `github-pages`, and runs `actions/deploy-pages@v4`.
  - Check the current major versions of these actions on their READMEs before pinning.
- [ ] **Step 3:** Run `npm run build`. It must exit 0.

### Task 2: Content check, then the page content

**Files:**
- Create: `scripts/check-site.mjs`
- Modify: `package.json` (add a `"check": "astro build && node scripts/check-site.mjs"` script)
- Modify: `src/pages/index.astro` (replace the starter)

**Interfaces:**
- Produces: section ids `projects`, `experience`, `skills`, `education`, `contact`, plus `top` for the hero, and `.reveal` on each section.
- Produces: classes `nav-link` on sidebar links and `menu-toggle` on the mobile button. Task 3 styles and scripts against these.

- [ ] **Step 1: Write the check.** `scripts/check-site.mjs` reads `dist/index.html` and asserts with `node:assert`:
  - **Must contain:**
    - `Austin Ashe`
    - `IT student and Security+ certified developer building secure apps people actually use`
    - `mailto:austinashe.tech@gmail.com`
    - `github.com/AAshe1224`
    - `linkedin.com/in/austin-ashe-7b1a99294`
    - `apps.apple.com/us/app/wingman-sober-rides/id6757724996`
    - `aashe1224.github.io/riderview-site/`
    - `github.com/LabLens-JMU/Frontend`
    - `SY0-701`
    - `rel="noopener"`
    - each of `id="projects"`, `id="experience"`, `id="skills"`, `id="education"`, `id="contact"`
    - each project title: `Wingman`, `Spotlight`, `LabLens`, `CPA`
  - **Must not match** (by pattern, see `forbiddenFound(html)`): a phone number, a `tel:` link, an `@icloud.com` address, a state + ZIP, `resume.pdf`
  - On success it prints `site check passed`.
- [ ] **Step 2:** Run `npm run check`. It should FAIL on the starter page (missing `Austin Ashe`).
- [ ] **Step 3: Write the content into `src/pages/index.astro`.**
  - **Frontmatter arrays:**
    - `projects`: `{ title, status?, security?, description, tags[], links[{label, href}] }`
    - `experience`
    - `skillGroups`: `{ name, items[] }`
    - `coursework`
  - Take all copy verbatim from the spec's Sections list.
  - **Head:**
    - `<html lang="en">`
    - title `Austin Ashe | IT & Security Portfolio`
    - meta description
    - viewport `width=device-width, initial-scale=1`
    - the existing favicon links
    - a first inline script: `document.documentElement.classList.add('js')`
  - **Body order:**
    - skip link to `#main`
    - `<aside>` sidebar: name, `B.S. IT · JMU '27`, the Security+ badge, nav links with `nav-link`, icon links, and the `menu-toggle` button with `aria-controls` and `aria-expanded="false"`
    - `<main id="main">` holding the hero (`id="top"`) and then the five sections
  - **Icons:** inline SVG, each with `aria-label` on its link.
  - **External links:** `target="_blank" rel="noopener"`.
  - **Spotlight:** show the `In development` label.
  - **LabLens:** no security line.
- [ ] **Step 4:** Run `npm run check`. Expected output: `site check passed`.

### Task 3: Styling and behavior

**Files:**
- Modify: `src/pages/index.astro` (`<style is:global>` and the bottom `<script>`)

**Interfaces:**
- Consumes: the ids and classes from Task 2.

- [ ] **Step 1: CSS.**
  - **Layout:**
    - Desktop has a fixed sidebar about 240px wide. The content column has a max width of about 820px and generous section padding (about 96px vertical).
    - The project grid is `repeat(auto-fit, minmax(300px, 1fr))`.
  - **Cards:**
    - The screenshot placeholder is a striped box.
    - Hover: `translateY(-4px)` with a border tinted toward the accent. It's a transition, and it's disabled under reduced motion.
  - **Active nav:** the link with `aria-current="true"` gets a blue left border and blue text.
  - **Below 860px:** the sidebar becomes a sticky top bar. The nav is hidden until `.menu-open`.
  - **Reveal:** `html.js .reveal` starts at `opacity:0; translateY(16px)`. Adding `.visible` transitions it in.
  - **Smooth scroll:** `scroll-behavior: smooth` only inside `@media (prefers-reduced-motion: no-preference)`. The reduce media query sets reveal elements visible with no transition.
  - **Focus:** `:focus-visible` gets a 2px accent outline.
- [ ] **Step 2: Script.**
  - **Fade-in:** one IntersectionObserver adds `.visible` to `.reveal` elements and then unobserves them.
  - **Active section:** a second IntersectionObserver uses `rootMargin: '-40% 0px -55% 0px'` and sets `aria-current` on the matching `.nav-link`.
  - **Mobile menu:** clicking `menu-toggle` toggles `.menu-open` and `aria-expanded`. Clicking a nav link closes the menu.
- [ ] **Step 3:** Run `npm run check`. It must still pass.
- [ ] **Step 4: Browser check.** Run `astro dev --background` and open it.
  - **At 1280px:** the sidebar is fixed, the active link follows scrolling, and cards lift on hover.
  - **At 375px:** no horizontal scroll, the menu toggles and `aria-expanded` flips, and tapping a link closes the menu.
  - **With reduced motion emulated:** no fade.
  - **With JS disabled:** everything is visible.
  - **With Tab:** the skip link comes first and focus rings show.
  - Stop the server with `astro dev stop`.

### Task 4: Show Austin, then commit

- [ ] **Step 1:** Show `git status` and `git diff --stat`, plus screenshots or a running preview, to Austin.
- [ ] **Step 2:** After approval, commit everything on a branch, with the message ending in the Co-Authored-By line. Include the spec and plan, and not `.superpowers/`, which is already ignored. Ask before pushing.
