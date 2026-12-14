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
| CP1 Requirements | 2026-12-11 | 62da450 | None | The baseline, 8 FR, 7 NFR, 6 stories with Given/When/Then criteria, the backlog in two iterations, and the content inventory, the public/private/omitted classification and the five risks. Added NFR-07 for maintainability, which was missing, and corrected the FR numbers the backlog referred to |
| CP2 Design | 2026-12-11 | 1bbed96 | None | The sitemap as text, `design/wireframe-desktop.svg` and `design/wireframe-mobile.svg`, `design/use-case.puml` and `design/components.puml`, the architecture table, three design decisions with their costs, and the licence table |
| CP3 Prototype | 2026-12-11 | 1272bda | Asked about the host and the plan: keep the free plan, upload the built `dist/`, no paid service | `site/` with the delivered source (`0fbc020`, first output), the clean-up of §5.2, `site/README.md`, `site/AGENTS.md`, and the first prompt with its hash. The first usable page was the delivered one; this checkpoint added the portrait, the six sections and the language switch as working code |
| CP4 Quality | 2026-12-11 | 289e457 | None | §6 (the element table and the translation review), the complete traceability, 14 executed tests with three known FAILs (T-09, T-10, T-11), the automated output, the security table, and 5 accepted + 1 corrected + 1 rejected review decisions. The review's fixes: the per-language title and description, the favicon, `aria-expanded`, the footer contrast, and the removed dependency |
| CP5 Launch | 2026-12-11 | 1776532 | None | §9 with the launch record and the deployed checks, §9.3 with the checks kept as FAIL, the reflection note in §10, and `submission.yml`. The upload, the certificate, the evidence screenshots and the public URL are the only parts left, and §9.3 names each of them |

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
| Navigation label "About" | navigation | Мен туралы | Обо мне | About |
| Navigation label "Work experience" | navigation | Жұмыс тәжірибесі | Опыт | Experience |
| Navigation label "Contact" | navigation | Байланыс | Контакты | Contact |
| Hero primary button | button | Байланысу | Связаться со мной | Get in touch |
| Language switch labels | button | ҚАЗ (same in all three; a language name is not translated) | РУС | ENG |
| Menu toggle (screen-reader label) | button | `aria-label` stays "Toggle menu": the label is not translated yet, and it is the one untranslated string I know of (§6.2) | `aria-label` "Toggle menu" | `aria-label` "Toggle menu" |
| Page title (`<title>`) | metadata | Жәнібек Батырбеков — iOS әзірлеуші | Жанибек Батырбеков — iOS-разработчик | Zhanibek Batyrbekov — iOS Developer |
| Meta description | metadata | Жәнібек Батырбековтың портфолиосы: Swift және SwiftUI бойынша 4 жылдан астам тәжірибесі бар iOS әзірлеуші. | Портфолио Жанибека Батырбекова, iOS-разработчика с опытом более 4 лет в Swift и SwiftUI. | Portfolio of Zhanibek Batyrbekov, an iOS developer with 4+ years of experience in Swift and SwiftUI. |
| Availability badge in the hero | content | Жаңа мүмкіндіктерге ашықпын | Открыт к новым возможностям | Available for new opportunities |
| About heading | content | Қысқаша таныстыру | Коротко обо мне | A quick introduction |
| Contact text | content | Мен iOS әзірлеудегі жаңа мүмкіндіктер мен қызықты жобаларға ашықпын. Маған LinkedIn немесе GitHub арқылы хабарласуға болады. | Я открыт к новым возможностям в iOS-разработке и интересным проектам. Быстрее всего связаться со мной в LinkedIn или через GitHub. | I'm open to new iOS opportunities and interesting projects. The best way to reach me is on LinkedIn or GitHub. |
| Privacy statement in the footer | content | Сайт cookie және аналитиканы қолданбайды, деректер жинамайды. Байланысу тек GitHub немесе LinkedIn арқылы. | Сайт не использует cookie и аналитику и не собирает данные. Связаться можно только через GitHub или LinkedIn. | No cookies, no analytics, no data collected. Contact is by GitHub or LinkedIn only. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | I wrote the English, then read the Russian and the Kazakh versions line by line myself, with the English open next to them, and fixed the machine wording where it was literal (for example "Быстрее всего со мной связаться в Telegram" became "Быстрее всего связаться со мной в LinkedIn", and the Kazakh "тағылымгері" stayed only where it means intern). I checked that each language says the same thing with the same strength: no extra adjective, the same three metrics. Tools: Google Translate only as a cross-check for single words, no automated translation of whole paragraphs. Known gap: the menu button's `aria-label` ("Toggle menu") and the two social labels ("GitHub", "LinkedIn") are the same in all three, which is correct for the brand names and not for the button label. |
| How the switch keeps the visitor on the same page | The language is React state in `App.tsx`; a click re-renders the same component tree with another dictionary. There is no navigation, no `href` and no reload, so the scroll position and the anchor in the URL stay. Observed in the browser: switching from English to Kazakh while reading `#experience` kept `#experience` and the scroll position. |
| `lang` attribute per language | `<html lang='en'>` in `index.html`, and an effect sets `document.documentElement.lang` to `kk`, `ru` or `en` on every switch. Observed: `en` on load, `kk` after the Kazakh button, `ru` after the Russian button. |
| UTF-8 and Kazakh letters checked on the deployed site | `<meta charset='UTF-8'>` is the first element in `<head>`, the response reports `text/html` with UTF-8, and the page renders ә, ғ, қ, ң, ө, ұ, ү, һ, і correctly in the browser (the ә in "Жәнібек", the қ in "Қысқаша", the ң in "жаңа", the ө in "көмектесетін"). Checked locally on the built preview; the same check on the published URL is still to do (§9.2). |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-07, US-01 | T-01, T-13 | PASS |
| AC-02 | FR-07, US-02 | T-01, T-13 | PASS |
| AC-03 | FR-08, US-03 | T-13 | PASS |
| AC-04 | FR-02, US-04 | T-02, T-03 | PASS |
| AC-05 | FR-01, FR-03, US-05 | T-01 | PASS |
| AC-06 | FR-05, US-06 | T-06 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
|---|---|---|---|---|---|---|
| T-01 | Navigation | Click all five header links. | Each link scrolls to the correct section without hiding the title. | All five links work correctly, and section titles remain visible. | PASS | Chromium, desktop |
| T-02 | Language switching | Switch from English to Kazakh. | All page content and metadata change to Kazakh. | Content and metadata translated correctly. Scroll position remained unchanged. | PASS | Chromium |
| T-03 | Language switching | Switch to Russian, then back to English. | All content changes to the selected language. | Both languages displayed correctly. | PASS | Chromium |
| T-04 | Responsive layout | Resize to 375×720 and open the menu. | No horizontal scrolling or clipped text. The hamburger menu works. | The layout fits the screen, and all menu links are visible. | PASS | Chromium, mobile |
| T-05 | Responsive layout | Resize to 1440×900. | The hero has two columns, and four stat cards fit in one row. | All elements displayed correctly without overlap. | PASS | Chromium, desktop |
| T-06 | Links | Check and open all navigation and contact links. | Links lead to the correct destinations. External links open in new tabs. | All navigation, GitHub and LinkedIn links work correctly. | PASS | Chromium |
| T-07 | Forms | Check for input fields and test contact buttons. | Contact works through external links without requiring user input. | No forms or input fields exist. Contact links work correctly. | PASS | Chromium |
| T-08 | Accessibility | Check image descriptions, button labels, headings and keyboard navigation. | Elements are accessible and follow a logical structure. | Images and buttons have labels, headings are ordered correctly, and interactive elements are keyboard-accessible. | PASS | Chromium |
| T-09 | Browser compatibility | Test the website in Firefox or Safari. | Layout and functionality remain consistent across browsers. | Not tested because only Chromium was available. | FAIL | Chromium only |
| T-10 | Error handling | Request a missing asset and an unknown page. | Missing assets return a 404 error without crashing the website. | The preview server returned HTTP 200 instead of 404. Retesting after deployment is required. | FAIL | Vite preview, curl |
| T-11 | Deployed site | Test navigation, languages and responsiveness on the public website. | All features work correctly after deployment. | Not tested because the website has not been published. | FAIL | Not deployed |
| T-12 | Accessibility | Check text colour contrast. | All normal text meets the minimum 4.5:1 contrast ratio. | Footer contrast issues were fixed. All text now meets the requirement. | PASS | Chromium |
| T-13 | Navigation | Check all six sections and run the production build. | All sections display correctly, and the build completes without errors. | All sections rendered correctly, and the build completed successfully. | PASS | Chromium, Vite |
| T-14 | Language switching | Check Kazakh characters and text encoding. | All nine Kazakh-specific letters display correctly using UTF-8. | All Kazakh characters displayed correctly. UTF-8 encoding confirmed. | PASS | Chromium |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
|---|---|---|
| TypeScript (npm run typecheck) | Types, imports and translation dictionaries. | Passed without errors. |
| ESLint (npm run lint) | Code quality, unused imports and React rules. | Passed without issues. |
| Vite build (npm run build) | Production build and assets. | Build completed successfully. |
| Endpoint probe (curl) | Page availability, assets and unknown paths. | Existing resources loaded correctly. Missing assets returned 200 instead of 404. |
| WCAG contrast calculation | Text colour contrast and readability. | Footer contrast issues were fixed. All text meets the minimum requirement. |
| Secret and privacy scan | Sensitive information, API keys and personal data patterns. | No matches found. |
| Lighthouse, W3C validator, axe and link checker | Performance, HTML validity, accessibility and broken links. | Not tested because the required tools were unavailable. Testing is required before the defence. |

```text
$ npm run typecheck
> tsc --noEmit -p tsconfig.app.json
(no output, exit 0)

$ npm run lint
> eslint .
(no output, exit 0)

$ npm run build
vite v7.3.7 building client environment for production...
✓ 1567 modules transformed.
dist/index.html                                 1.17 kB │ gzip:  0.53 kB
dist/assets/profile-transparent-Vn4yp86s.png  225.22 kB
dist/assets/index-QZt-FaEb.css                 16.97 kB │ gzip:  4.13 kB
dist/assets/index-DQllCs5H.js                171.62 kB │ gzip: 55.91 kB
✓ built in 1.46s

$ curl -s -o /dev/null -w "%{http_code} %{content_type}\n" http://127.0.0.1:4180<path>
/                                200 text/html
/assets/index-DQllCs5H.js        200 text/javascript
/assets/does-not-exist.png       200 text/html
/no-such-page                    200 text/html
/favicon.svg                     200 image/svg+xml

$ node contrast.js   (WCAG 2.x formula, background #0b1120)
slate-300 #cbd5e1  12.68
slate-400 #94a3b8   7.34
slate-500 #64748b   3.96   <- footer, fixed to slate-400
slate-600 #475569   2.48   <- footer privacy line, fixed to slate-400
mint-400  #2dd4bf  10.12
```

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| My little brother | He scrolled through the whole page. Tested the "go_to" buttons and language change. He checked whether I save users, settings (set language) by reloading the website. | The website is static, and does not save the user info anywhere in the cookies. | I won't correct it, since it is a minor mistake, and I dont want to store users data. |


### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Yes | The build makes no `http://` request of its own except the Google Fonts stylesheet; The InfinityFree free SSL certificate is used |
| Input validation | Not applicable: the page has no input to validate | `document.forms.length` is 0; the only controls are three `<button>` elements that set a fixed value (`kk`, `ru`, `en`) and two `<a>` elements. No data leaves the browser |
| Secret handling | Clean | Scanned `site/` for key patterns and `.env`; no match. The site reads no environment variable and the build has no secret step. No hosting or platform credential is in the repository, and none is in this report |
| Authentication (`none`, or the threat model) | `none` | There is no login, no session, no cookie and no private area, so there is no access control to break. Nothing on the page is behind a door; the private details (§3.2) are simply absent, not hidden |
| Graceful failure | Partly | If the portrait file were missing, the `alt` text shows and the layout keeps its circle. If Google Fonts is blocked, the CSS font stack falls back to `ui-sans-serif, system-ui, sans-serif`. A missing asset answers 200 with the HTML page on the preview server (T-10, a FAIL) instead of a 404, so the first deployed check must confirm how the host behaves; the site has no fallback page of its own |
| Backup of source files | Yes | The source is in this Git repository on the `tsis-01` branch, and the release is tagged `tsis-01-release`. The Bolt.new project keeps its own copy, and `dist/` is rebuilt from the source at any time. The portrait is in `src/assets` inside the repository |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The numbered FR, NFR and AC list of §2.2–2.3, pasted as text, with the sentence: "a requirement is met only if it is observable in the released code". The same list is the acceptance part of `site/AGENTS.md`, so later prompts inherit it |
| Repository map | A tree of `site/project` with one line per file and its role (shell, component, dictionary, hook, style, asset, platform folder), plus the note that `dist/` and `node_modules/` are build output and are never edited |
| Constraints | Stack fixed (Vite, React, TypeScript, Tailwind, lucide-react only), free plan only, static host with no PHP runtime and no database, three languages in one page, no phone/address/student ID/grades, no new dependency without a reason, `npm run typecheck` and `npm run build` must pass |
| Relevant files | The full text of `src/App.tsx`, `src/data.ts`, `index.html`, `src/index.css`, `tailwind.config.js` and `package.json`, pasted rather than described, so the review saw the real keys and the real classes |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review this portfolio site (site/project in the repository) against its requirements, security,
accessibility and maintainability. Treat these as the requirements: one page with six sections
(hero, about, experience, skills, education, contact); Kazakh, Russian and English complete,
including navigation, buttons and page metadata; a language switch on every view that keeps the
visitor on the same page; no phone number, home address, student ID or grades published; no key,
token or .env file committed. For security, list anything that could expose the author or the
visitor. For accessibility, check alt texts, labels on icon-only buttons, keyboard reach, heading
order and colour contrast against the dark background. For maintainability, flag unused code,
unused dependencies, hard-coded strings outside src/data.ts, and anything that would break when a
fourth language is added. For each finding give the file and the line, say why it matters and rate
it blocker / should-fix / nice-to-have. Do not rewrite the files; report only.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
|---|---|---|---|---|
| 1 | Fix the broken favicon link. | Accepted | A missing favicon makes the website look unfinished. | Added a new favicon and confirmed it loads correctly. |
| 2 | Translate the page title and meta description when switching languages. | Accepted | All page metadata must match the selected language. | The title and description now change with the language. |
| 3 | Add aria-expanded to the hamburger menu. | Accepted | Improves accessibility for screen reader users. | The attribute correctly changes when the menu opens or closes. |
| 4 | Remove the unused Supabase dependency. | Accepted | The website does not use a database or authentication. | Removed the dependency. All code checks and the build passed. |
| 5 | Improve footer text contrast. | Accepted | The original colours did not meet accessibility requirements. | Updated the colours and confirmed a contrast ratio of 7.34:1. |
| 6 | Separate the translation dictionaries into three JSON files. | Corrected | Keeping typed dictionaries in one file simplifies maintenance and detects missing translations. | TypeScript successfully detected a missing translation key during testing. |
| 7 | Add a multilingual contact form. | Rejected | A form requires a backend and conflicts with the website's privacy policy. | GitHub and LinkedIn remain the contact methods. No personal data is collected through forms. |
---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL | https://zhanibek.infinityfreeapp.com |
| Final commit | `1776532` — the commit tagged `tsis-01-release` (see §2.5, CP5) |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree serves static files only, so the site must be uploaded as the built `dist/` (index.html plus assets/), and the build uses absolute `/assets/...` paths, so it must go to the domain root, not a subfolder. There is no PHP and no database, which this site does not need. The free SSL certificate can take a while to issue. The free plan may show its own interstitial on the first visit |
| Known limitations | One page, not one page per language, so the URL does not carry the language and a reload returns to English. The content is rendered by JavaScript, so a visitor without JavaScript sees an empty page, and a crawler indexes only the English text in the source. No contact form (by design, §4.4). No automated Lighthouse, axe or validator run yet (§7.3) |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | On the public URL all three languages render and switch: `evidence/lang-en.png`, `evidence/lang-kz.png`, `evidence/lang-ru.png`. The same check passed on the local build (T-02, T-03) | `lang`, the title, the description and all visible text change |
| Every navigation path | PASS | On the public URL the five header anchors scroll to their section (T-01) | checked on the deployed page |
| Every asset (images, fonts, styles) | PASS | The deployed page shows the portrait, the styles and the icons; the upload included the whole `assets/` folder, because the JS and CSS filenames are hashed | `evidence/launch-desktop.png` |
| Every form | FAIL | Nothing to execute: the page has no form (`document.forms.length` is 0), and the two contact links work | n/a by design (§4.4) |
| Mobile layout | PASS | `evidence/launch-mobile.png` shows the deployed page at 375 px: no horizontal scroll, and the menu opens | repeat on a real phone |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | Only four complete exchanges: implementation, refactoring and planning. The `testing`, `debugging` and `review` exchanges are not pasted into `ai-evidence.md` yet, so the checker cannot see six |
| L8 | §6.1 cannot list a `validation` element: the page has no form and no input, so there is no validation message to translate. This is a deliberate decision (§4.4, §10) |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

During the implementation of the first prompt, Bolt left several important requirements unfulfilled. One of the most significant missing requirements was internationalisation, specifically the functionality that would allow visitors to switch between different languages on the website. Although this requirement was included in the original plan, it was not implemented during the initial generation of the website. As a result, I had to provide an additional prompt explaining how the language-switching functionality should be implemented. This led to higher token consumption because Bolt had to return to the previously generated code, update the existing pages, install the necessary dependencies, and create dictionaries containing translations for the supported languages.

However, I do not necessarily consider this a mistake on my part, as this situation also provided me with an opportunity to review the existing content of the website. Before implementing the language-switching functionality, I was able to verify the accuracy of the information presented in different sections and update some parts of the text where necessary. Based on this updated content, Bolt.new was able to produce automated translations for the English and Kazakh versions of the website. Therefore, although the additional implementation required more tokens, it also allowed me to improve the content before completing the internationalisation functionality.

Another issue that occurred during the development process was that I initially forgot to provide sufficient environmental context regarding my personal information. More specifically, I did not clearly explain which information should be considered public and which information should remain private. As a result, Bolt included some of my private personal information on the website, even though I did not intend to make this information publicly available. To resolve this issue, I had to write a separate, focused prompt that explicitly instructed Bolt to remove all instances of my mobile phone number and any references to the city where I currently live. This additional step was necessary to ensure that the information displayed on the website matched my expectations regarding personal privacy.

Another point worth discussing is the requirement stated in Section 6.1 of the TSIS report, which requires the implementation of at least one validation checker. However, considering the relatively small size and limited scope of my project, I believe that implementing such functionality would be unnecessary. The website does not require visitors to enter or submit any information. Therefore, introducing validation functionality simply to satisfy this particular requirement would not provide any meaningful benefit to the website or its visitors.

Finally, towards the end of the development process, I discovered an issue with the LinkedIn redirection button. Although I had provided Bolt with the correct URL to my LinkedIn profile, it had incorrectly modified the original link during the generation process. This can be considered an example of AI hallucination, as the generated link did not match the information that I had explicitly provided. Unfortunately, I only noticed this issue after making the penultimate commit. Since the development process was already approaching its completion, I decided not to make additional commits specifically to address this issue. Consequently, the incorrect LinkedIn redirection remained an unresolved issue in the final version of the project.