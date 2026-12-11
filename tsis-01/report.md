# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Zhanibek Batyrbekov
**Group:** 2208
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | free Bolt.new (free tokens only, no subscription) |
| Assistant (tool) | Bolt.new; the agentic review used Codex (see AI_USAGE.md) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Vite 7 + React 18 + TypeScript, Tailwind CSS 3, lucide-react icons; the build is static HTML/CSS/JS |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | free InfinityFree subdomain over HTTPS, `dist/` uploaded to `htdocs/`; not published at the time of this commit (§9.1 gets the address when it is live) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Collaborators, HR |
| User goals | To show my history and experience |
| Scope | Simple landing page, with topbar navigation and animaitons. |
| Constraints | Bolt free plan, limited hosting resources, only three languages |
| Risks | exposure of personal data, hosting downtime |
| Exclusions | user registration and authorisation, db, backend, payment, admin page |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall provide a top navigation bar for accessing different sections of the landing page. |
| FR-02 | The website shall allow visitors to switch between Kazakh, Russian and English. |
| FR-03 | The website shall provide smooth scrolling between sections when navigation links are clicked. |
| FR-04 | The website shall display animations when visitors scroll through the page. |
| FR-05 | The website shall provide contact information or links to professional social media profiles. |
| FR-06 | The website shall work on different devices, including: pc, tablet, phone. |
| FR-07 | The website shall display the user's educational background and professional experience. |
| FR-08 | The website shall display the user's skills and competencies. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The website shall display correctly on screen widths of 360px, 768px and 1920px without horizontal scrolling or overlapping elements. |
| NFR-02 | Usability | Visitors shall be able to access any main section and switch languages within a maximum of two clicks. |
| NFR-03 | Accessibility | All interactive elements shall be accessible using keyboard navigation, informative images shall have alternative text, and normal text shall have a contrast ratio of at least 4.5:1. |
| NFR-04 | Privacy | The website shall not collect visitors' personal data or publicly display sensitive personal information, such as home addresses or identification numbers. |
| NFR-05 | Security | The website shall use HTTPS and contain no passwords, API keys or other confidential credentials in its source code. |
| NFR-06 | Performance | The website shall achieve a Largest Contentful Paint (LCP) of 2.5 seconds or less under defined Lighthouse test conditions. |
| NFR-07 | Maintainability | Every visible string shall exist in one place for all three languages (`src/data.ts`), no text shall be hard-coded in a component, and `npm run typecheck` and `npm run build` shall pass with no error. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID| As a … I want … so that …|
| --- | --- |
| US-01 | As an HR specialist, I want to view the portfolio owner's biography so that I can learn about their background. |
| US-02 | As a recruiter, I want to view professional experience and education so that I can evaluate the candidate's qualifications. |
| US-03 | As a potential collaborator, I want to view the portfolio owner's skills so that I can identify collaboration opportunities. |
| US-04 | As a visitor, I want to switch between Kazakh, Russian and English so that I can read the content in my preferred language. |
| US-05 | As a visitor, I want to navigate between sections using the topbar so that I can quickly find relevant information.|
| US-06 | As a potential collaborator, I want to access contact information so that I can contact the portfolio owner.|

At least one criterion per story, in Given / When / Then:

| ID | Story | Given| When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The website is available. | The visitor opens the landing page. | The personal introduction and biography are displayed. |
| AC-02 | US-02 | The visitor is on the landing page. | The visitor navigates to the experience section. | Professional experience and educational background are displayed. |
| AC-03 | US-03 | The visitor is on the landing page. | The visitor navigates to the skills section. | A list of skills and competencies is displayed. |
| AC-04 | US-04 | The website is displayed in one of the supported languages. | The visitor selects another language. | All translatable content is displayed in the selected language. |
| AC-05 | US-05 | The navigation bar is visible. | The visitor clicks a navigation link. | The page smoothly scrolls to the corresponding section. |
| AC-06 | US-06 | The visitor is on the landing page. | The visitor navigates to the contact section. | Contact information and professional social media links are displayed. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Create the landing page structure and biography section | US-01, FR-01 | must | 1 | Done |
| Implement education and professional experience section | US-02, FR-07 | must | 1 | Done |
| Implement skills section | US-03, FR-08 | must | 1 | Done |
| Implement topbar navigation and smooth scrolling | US-05, FR-01, FR-03 | must | 1 | Done |
| Implement contact section | US-06, FR-05 | must | 1 | Done |
| Ensure privacy and security | NFR-04, NFR-05 | must | 1 | Done |
| Organize and document source code | NFR-07 | should | 1 | Done |
| Implement multilingual functionality | US-04, FR-02 | must | 2 | Done |
| Implement responsive design | NFR-01, FR-06 | must | 2 | Done |
| Improve usability and accessibility | NFR-02, NFR-03 | must | 2 | Done |
| Add scroll animations | FR-04 | should | 2 | Done |
| Optimize website performance | NFR-06 | could | 2 | Partly: measured on the built bundle, not with Lighthouse |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Hero block: name, title, availability badge, tagline, two buttons | yes | yes | yes | I wrote the facts; I edited the three texts myself | my own text |
| About section: two paragraphs and three facts | yes | yes | yes | my own words, edited by me after the AI draft | my own text |
| Work experience: Owlpeer and RBK Bank, roles, periods, four and three bullets | yes | yes | yes | my CV; the AI reworded it, I checked every claim | my own text about my own jobs |
| Skills: 19 iOS skills, 9 tools, English level | yes | yes | yes | my own list | my own text; product names are trademarks of their owners |
| Education: KBTU, Information Systems | yes | yes | yes | my own record | my own text |
| Contact section: GitHub and LinkedIn buttons | yes | yes | yes | my own profiles | my own links; the platforms own their names |
| Portrait photograph in the hero | n/a | n/a | n/a | I own it; it shows only me | my own photo, background removed by me; no other person in it |
| Icons (mail, github, linkedin, briefcase, graduation cap, code, menu, close, chevrons) | n/a | n/a | n/a | lucide icons, bundled by `lucide-react` | ISC licence |
| Font Inter (Google Fonts stylesheet and the `.woff2` files) | n/a | n/a | n/a | Rasmus Andersson / Google Fonts, served from `fonts.googleapis.com` | SIL Open Font License 1.1 |
| Favicon `public/favicon.svg` | n/a | n/a | n/a | I made it (the letters ZB on the site palette) | my own work |
| Certificates, transcripts, ID cards, grades, other people's photos | no | no | no | — | not published, no permission needed because they are absent |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Phone number | omitted | I do not want phone calls from strangers. It is a private identifier that cannot be withdrawn once published. |
| Home address | omitted | Only the city (Almaty) is needed to place me geographically; the street adds risk and no value. |
| Student ID | omitted | Never published, not in the page and not in the subdomain. It is an identifier other people can use. |
| Grades and the GPA | omitted | The brief forbids publishing grades. The first version showed "3.32" in the education card; I removed that block during the clean-up (§5.2). |
| Documents (certificates, transcript, ID card) | omitted | Private files. The site links to no file and no scan. |
| Full name | public | My name is already on GitHub, LinkedIn and the university lists, and a portfolio needs an author. |
| City (Almaty, Kazakhstan) | public | Recruiters need to know whether I can work on site. The city alone locates nobody. |
| E-mail address | omitted | The contact path is GitHub and LinkedIn, so no mailbox is exposed to scrapers. |
| Employer names, dates and results (Owlpeer, RBK Bank, 5x, 16%, 40%) | public | They are my own work record and the numbers are the reason the page exists. I checked each one against my notes. |
| LinkedIn and GitHub profiles | public | These are the contact method, and both are already public. |
| Portrait photograph | public | It shows only me, I own it, and it is a professional photo I am willing to publish. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A visitor, a classmate or a scraper could collect my phone number, my address, my student ID or my grades and use them outside the site's purpose. | Phone, address, student ID, e-mail and grades are not on the site. The city is the only location. I checked the released `site/` with a search for a phone pattern and a student-ID pattern: no match. The GPA block that the first version showed was removed. |
| Copyright | The template, the icon set, the font or the photograph could belong to someone else and be used without a licence, or the AI could reproduce text from another portfolio. | The reused parts are named with their licences in §4.5 and in `site/README.md`. The portrait is my own photo. The texts are written for this site and checked for sentences that read like copied marketing copy. I publish no certificate or screenshot that belongs to another person. |
| False claims | An AI-written sentence could claim an award, a role, a metric or a skill I do not have, and a recruiter would act on it. | Every bullet was checked against my own record: two jobs, the periods, the metrics (5x chart rendering, 40% fewer sync errors, 16% longer sessions). I removed nothing that was true and added nothing. The skills list is only what I have used at work or in study. |
| Bias in generated text | The generated English reads like a generic senior developer, and the Russian and Kazakh versions could drift into a masculine or formal voice that misrepresents me, or the AI could translate a claim into a stronger one. | I read all three versions myself (§6.2). I fixed the Kazakh and Russian wording where the machine translation was literal, and I kept the same claim strength in all three: no "expert", no "leading", no number that is not in the English text. |
| Account security | If the hosting, the GitHub account or the Bolt.new account were taken over, an attacker could replace the page or publish something in my name. | The site has no login, no form and no database, so there is no credential on the site to steal. No key, token or `.env` file is committed. The InfinityFree, GitHub and Bolt.new accounts use their own strong passwords with two-factor authentication, and I keep the source in this repository so a defaced site can be restored. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The contact method is two links: my GitHub profile and my LinkedIn profile, in the contact section and
in the hero. A visitor who wants to reach me sends a message on one of those platforms, where the
conversation stays inside that platform's own privacy and blocking controls.

This exposes nothing that is not already public. There is no `mailto:` link, so no mailbox address
is printed for scrapers; there is no phone number and no address; there is no form, so the site
collects nothing and needs no privacy consent banner. The visitor's browser sends no data to me when
the page loads, and both links open in a new tab with `rel="noreferrer"`, so the site does not learn
where the visitor came from. The privacy statement on the page says exactly this: no cookies, no
analytics, no data collected.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html (the one page, six anchors, all three languages in one document)
├── #top        hero: name, title, availability, tagline, two buttons, portrait
├── #about      about: kicker, title, two paragraphs, three facts
├── #experience work experience: two job cards on a timeline
├── #skills     skills: iOS group (19 chips), tools group (9 chips)
├── #education  education: KBTU, Information Systems
└── #contact    contact: text, GitHub button, LinkedIn button

header (fixed): logo #top, five nav links, language switch (KAZ | RUS | ENG), hamburger under 1024 px
footer: copyright line and the privacy statement

Language: one page, not /kk /ru /en. The dictionary switches in place, so every anchor stays valid.
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.svg` |
| Mobile | `design/wireframe-mobile.svg` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | `design/use-case.puml` — three actors, seven use cases, the language switch drawn as an extension of reading |
| Structure | component or class | `design/components.puml` — the Vite shell, the React components, `data.ts` as the dictionary store, and the static assets |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One Vite entry (`index.html`) mounts `main.tsx`, which renders `App.tsx`. `App.tsx` holds the fixed header, the language switch and six `<section>` elements, with two local presentational components (`Section`, `JobCard`) and two hooks (`useReveal`, `useScrolled`). No router: the page is one document with six anchors. |
| Navigation | Five `<a href="#id">` links in the header and the same five in the mobile panel, plus the logo back to `#top`. Smooth scrolling comes from `scroll-behavior: smooth` in `src/index.css`, and `scroll-margin-top: 5rem` keeps a section title clear of the 64 px fixed header. The mobile panel is a `<button>` that toggles the menu and closes on a link click. |
| Language switching | `src/data.ts` exports `translations` as `Record<'kk' | 'ru' | 'en', Translation>`; `App.tsx` keeps the active key in `useState('en')` and reads `const t = translations[language]`. An effect sets `document.documentElement.lang`, `document.title` and the `meta[name=description]` content, so the flag, the tab title and the description follow the switch. Only texts re-render; the URL and the scroll position do not change, so the visitor stays on the same section. |
| Storage | No database and no `localStorage`: the texts live in the bundle as a TypeScript object, the portrait is a file in `src/assets`, the icons are bundled by `lucide-react`, and the chosen language is React state that resets on reload. The build writes static files that InfinityFree serves; nothing is stored on the server. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One page with anchors and one dictionary per language, switched in place by React state | Three separate page trees (`/kk/index.html`, `/ru/`, `/en/`) or a `?lang=` query | Sharing a link to a section is simple and there is one copy of every layout, so a layout fix lands once. The cost: the URL does not say which language is open, a crawler indexes only the English text, and a reload returns to English; separate pages would be better for search engines and for sharing a Russian link. |
| 2 | Build with Vite and Tailwind, upload only the static `dist/` to InfinityFree | Hand-written HTML/CSS with no build step, or PHP templates with the texts in arrays | The React source is maintainable and the texts stay apart from the markup, and the bundle is 171 kB of JS (55 kB gzipped) with a hashed filename for caching. The cost: the host serves only the build, so a change needs a local `npm run build` and a re-upload, and a visitor without JavaScript sees an empty `#root`; plain HTML would work without JS but would duplicate the header and the six sections. |
| 3 | Contact through GitHub and LinkedIn links only | A contact form with client-side validation, or a published e-mail address | No server, so no spam endpoint and no personal data collected, and no form to secure. The cost: a visitor without a GitHub or LinkedIn account cannot reach me from the page, and the brief's "validation messages" do not exist here, because nothing on the page accepts input. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Vite 7 (`vite`, `@vitejs/plugin-react`) | build and dev server, `vite.config.ts` | MIT |
| React 18 and React DOM | the whole UI, `src/main.tsx`, `src/App.tsx` | MIT |
| TypeScript 5 | the source language and `tsc --noEmit` | Apache-2.0 |
| Tailwind CSS 3 (+ PostCSS, Autoprefixer) | every layout and colour class; `tailwind.config.js` defines the `night` and `mint` palettes | MIT |
| lucide-react 0.446 | the nine icons in the header, sections and buttons | ISC |
| Inter | the type face, loaded from `fonts.googleapis.com` | SIL Open Font License 1.1 |
| Bolt.new starter template (`bolt-vite-react-ts`) | the initial file layout and the `.bolt/` folder | the platform's template terms; the resulting source is mine |
| Portrait photograph and `public/favicon.svg` | hero and browser tab | my own work, no third-party rights |
| No CSS template, no theme, no icon package beyond lucide, no analytics script | — | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 0fbc020

The exact initial prompt:

```text
For all designs I ask you to make, have them be beautiful, not cookie cutter. Make webpages that are fully featured and worthy for production.

By default, this template supports JSX syntax with Tailwind CSS classes, React hooks, and Lucide React for icons. Do not install other packages for UI themes, icons, etc unless absolutely necessary or I request them.

Use icons from lucide-react for logos.

Import project modules with the `@/` path alias, which maps to `src/` (e.g. `@/components/Foo` == `src/components/Foo`), instead of deep relative paths like `../../components/Foo`.

---

Build a personal portfolio website for Zhanibek Batyrbekov, a senior iOS developer with 4+ years of
experience, aimed at recruiters. Sections: hero, about, work experience (timeline), skills (iOS /
Tools and other groups), education, contact. Multilingual EN / RU / KK with a language switch in the
header. Dark, modern single page, scroll-reveal animations, fully responsive. Contact through GitHub
and LinkedIn only; no phone number.
```

Note on the two blocks above: the first block is the project instruction that Bolt.new kept in
`site/project/.bolt/prompt` and sent with every generation; the second is the scope it worked from,
as recorded by the platform in `site/project/.bolt/memory.md` (product intent, sections, data on
file). The free plan does not export the chat transcript, so the instruction file and the memory
file are the exact artefacts I can preserve, and both are committed unchanged.

The commit `0fbc020` holds that output as it was delivered, with one exception I must state: the
delivered folder also contained `src/assets/1774704103337.png` (200 kB, never referenced by any
import). I deleted it before that commit, so it is not in the history.

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Grep for every import and every export. `src/assets/1774704103337.png` (200 kB) was imported nowhere: removed. `export const highlights` at the end of `src/data.ts` repeated four numbers that `App.tsx` writes inline: removed. No dead component, no commented-out block, no empty file was left. |
| Placeholder text | Searched for `Lorem`, `ipsum`, `John Doe`, `TODO`, `FIXME`, `your name`, `example.com` in `site/`: no match in the source. The generated `index.html` did carry the platform's own social-preview image (`https://bolt.new/static/og_default.png`) for `og:image` and `twitter:image`; I replaced those three tags with `og:title`, `og:description` and `og:type` about this site. The favicon pointed at `/vite.svg`, a file the project never had; I added `public/favicon.svg` and pointed the link at it. |
| Fabricated claims | Read all three language dictionaries line by line against my own record. The claims (Owlpeer and RBK Bank, the periods, 5x faster charts, 40% fewer sync errors, 16% longer sessions, KBTU, Information Systems) are mine and I kept them. Two things were wrong and are now gone: the education card printed my **GPA (3.32)**, which the brief forbids publishing, and the contact text promised "the fastest way to reach me is on Telegram", but the page had no Telegram link, only GitHub and LinkedIn. The GPA block is removed; the sentence now names LinkedIn and GitHub, in all three languages. |
| Exposed secrets | Searched `site/` for key patterns (`sk-`, `AIza`, `ghp_`, `AKIA`, `-----BEGIN PRIVATE KEY`, `xox`), for `.env` files and for `node_modules`/nested `.git`: no match, nothing committed. The only network calls the page makes are the Google Fonts stylesheet and its fonts. No hosting, platform or e-mail credential is in the repository. |
| Unnecessary packages | `@supabase/supabase-js` was a dependency of the starter template and imported nowhere, for a site with no database and no login: removed with `npm uninstall`, which reported "removed 15 packages". The remaining runtime dependencies are `react`, `react-dom` and `lucide-react`. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
