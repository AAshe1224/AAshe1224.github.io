# Portfolio site design

Date: 2026-12-09 · Status: draft, awaiting approval

## Intent

A one-page portfolio at aashe1224.github.io for Austin Ashe. Its main readers are recruiters for cybersecurity and law-enforcement roles. It stands in for a resume. The case it makes: Austin ships real apps, he builds them securely, and he holds Security+.

## Goals

- A recruiter sees the degree, Security+ and proof of shipped, secure work within seconds, at any scroll position.
- Each project card opens with its security highlights.
- The site deploys to GitHub Pages automatically on every push to `main`.

## Non-goals (for now)

- **Resume download.** Held until a public-safe PDF exists, one with no phone number and the Gmail address in place of the iCloud one.
- Blog, contact form, analytics, light-mode toggle, photo.
- Jobs other than Chick-fil-A in the "Additional Employment" part of the resume, such as Ozzie's and Ruthie's.

## Anti-goals

- Any phone number, home address/ZIP or personal (iCloud) email anywhere on the site.
- Naming the CPA firm or linking to its system.
- Looking like a dark copy of the friend's JMU portfolio.

## Approaches considered

1. **One Astro page:** content as data arrays in the page's frontmatter, one stylesheet, one small script. **Chosen**, because it's the least code and needs no dependencies.
2. Astro components per section: tidier only if the site grows to several pages.
3. Plain HTML in `public/`: throws away the existing Astro setup and means copying card markup by hand.

## Layout (decided: "A + C blend", blue accent)

**Desktop:** a fixed left sidebar (about 240px) holds:
- Austin Ashe
- B.S. IT · JMU '27
- A small "✓ CompTIA Security+ SY0-701" badge
- Nav links: Projects, Experience, Skills, Education, Contact. The link for the section in view is highlighted with a blue left border.
- GitHub, LinkedIn and email icons at the bottom

The content column sits to the right, with generous spacing.

**Mobile (my call: below about 860px):** the sidebar collapses into a sticky top bar showing the name and a menu button. The button opens the nav links.

```
┌────────────┬──────────────────────────────────────┐
│ Austin Ashe│  Austin Ashe                          │
│ B.S. IT·JMU│  IT student and Security+ certified   │
│ ✓ Sec+ 701 │  developer building secure apps…      │
│            │  [View Projects]  (GH) (in)            │
│▌Projects   │                                        │
│ Experience │  ┌ card ┐ ┌ card ┐                     │
│ Skills     │  │ shot │ │ shot │                     │
│ Education  │  │🔒 sec │ │🔒 sec │                     │
│ Contact    │  └──────┘ └──────┘                     │
│ GH in ✉    │                                        │
└────────────┴──────────────────────────────────────┘
```

## Sections

1. **Hero:** "Austin Ashe". The headline is "IT student and Security+ certified developer building secure apps people actually use". It has a "View Projects" button plus GitHub and LinkedIn icons. No resume button for now.
2. **Projects** (cards, two columns on wide screens and one on narrow). Each card has a screenshot placeholder, a title, a security-highlights line, a one-sentence description, tech tags and links.
   - **Wingman.** Security: request rate limiting against abuse, an admin-approval flow for access, a private app scoped to each organization. Features: shift scheduling, broadcast announcements, live ETA tracking, Edge Function push notifications, CodeMagic iOS CI/CD. Tech: Flutter, Dart, Supabase, PostgreSQL, Mapbox. Links: App Store (apps.apple.com/us/app/wingman-sober-rides/id6757724996) and site (aashe1224.github.io/riderview-site/).
   - **CPA intake and case management system** (client project, firm not named). Security: MFA/TOTP, PII masking, redacted CSV exports. Found and fixed an RLS recursion bug and a cross-organization privilege escalation. No link.
   - **Spotlight** (marked "In development"). Multi-tenant SaaS that replaces spreadsheet rate tracking for a media/advertising business. Security: token-gated forms, tenant isolation. Features: a staff dashboard with change tracking and automated email reminders. No link.
   - **LabLens.** A React dashboard showing real-time IoT occupancy for computer lab workstations. Link: github.com/LabLens-JMU/Frontend. *My call:* no security line, because none was given and I won't invent one.
3. **Experience:** Freelance Software Developer, 2025 to present, with the three resume bullets (CPA system, security fixes, Spotlight). Chick-fil-A front of house, 2022 to present, as a one-liner.
4. **Skills**, grouped as on the resume:
   - **Languages and Frameworks:** Python, JavaScript, Dart, HTML/CSS, React, Flutter
   - **Databases and Backend:** PostgreSQL, MySQL, Supabase (Auth, RLS, Edge Functions), ER diagrams, REST APIs
   - **Cybersecurity and Networking:** Kali Linux, Wireshark, MFA/TOTP, PII masking and redaction, networking fundamentals
   - **Tools:** Git, GitHub, CodeMagic CI/CD, Mapbox, Figma, Microsoft Office
5. **Education and certifications:** B.S. Information Technology, James Madison University, expected May 2027; Criminal Justice minor.
   - Coursework, from the request list rather than the resume: Information Security and Privacy, Wireless Networking and Security, Societal and Ethical Issues in IT, Database Management Systems, Web Technologies, Advanced Networking, Criminalistics, Courts and the Judiciary.
   - CompTIA Security+ SY0-701 (Aug 2026), shown as a badge.
   - Sigma Phi Epsilon, VP of Risk Management.
6. **Contact:** a mailto link to austinashe.tech@gmail.com, plus GitHub and LinkedIn.

## Style

- Background is near-black (#0b0d10) with slightly lighter cards (#11151a) and thin borders. Text is soft white or gray.
- The only accent is blue (#60a5fa). It's used for links, the active nav item, the badge and security lines.
- *My call:* fonts are the system sans-serif stack, so no web-font download. Small labels and dates use a mono stack.
- **Motion:**
  - Sections fade in on scroll via IntersectionObserver.
  - Cards lift slightly on hover.
  - Scrolling is smooth.
  - Fade-in and smooth scroll turn off under `prefers-reduced-motion`.
  - Content stays visible if JS is off, because the hidden state is only applied once the script runs.
- **Accessibility:**
  - A skip link
  - Visible focus rings
  - AA contrast
  - Labelled icon links
  - The menu button sets `aria-expanded`
- Icons are inline SVG.

## Deploy

- Add `.github/workflows/deploy.yml`, which builds with Astro and deploys to Pages on every push to `main`. (Pages source is already set to GitHub Actions.)
- Set `site` in `astro.config.mjs` to the Pages URL.

## Left to the builder

- Exact spacing, type scale and breakpoints
- Card description wording, kept close to the resume
- Placeholder style for the screenshots. Real images go in `public/projects/` later.

## Done when

- `npm run build` passes.
- The page has been checked in a browser at desktop and phone widths.
- Reduced-motion behavior has been checked.
- Nothing is committed until Austin has seen the changes.
