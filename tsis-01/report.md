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
| Vibe-coding platform and plan (`free` and its name) | free Bolt.new |
| Assistant (tool) | Bolt.new |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML/CSS/JS |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree |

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
| Create the landing page structure and biography section | US-01, FR-01 | must | 1 | Planned |
| Implement education and professional experience section | US-02, FR-02 | must | 1 | Planned |
| Implement skills section | US-03, FR-03 | must | 1 | Planned |
| Implement topbar navigation and smooth scrolling | US-05, FR-04, FR-06 | must | 1 | Planned |
| Implement contact section | US-06, FR-08 | must | 1 | Planned |
| Ensure privacy and security | NFR-04, NFR-05 | must | 1 | Planned |
| Organize and document source code | NFR-07 | should | 1 | Planned |
| Implement multilingual functionality | US-04, FR-05 | must | 2 | Planned |
| Implement responsive design | NFR-01 | must | 2 | Planned |
| Improve usability and accessibility | NFR-02, NFR-03 | must | 2 | Planned |
| Add scroll animations | FR-07 | should | 2 | Planned |
| Optimize website performance | NFR-06 | should | 2 | Planned |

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
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | | |
| Copyright | | |
| False claims | | |
| Bias in generated text | | |
| Account security | | |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
(paste here)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | |
| Mobile | |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | |
| Structure | component or class | |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | |
| Navigation | |
| Language switching | |
| Storage | |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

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
