# AGENTS.md — instructions for an AI assistant working on this site

## Scope

This repository holds the released source of one personal website: a single page about
Zhanibek Batyrbekov, an iOS developer. It shows the biography, work experience, skills, education
and contact links, in Kazakh, Russian and English.

In scope: the six sections of the one page, the three translations, the language switch, the
responsive layout, the scroll animations.

Out of scope, and not to be added without an explicit request: a backend, a database, a login or
any form that submits data (there is no server to receive it), analytics, cookies, a payment step,
an admin page, extra pages, a second page per language.

## Commands

```bash
cd site/project
npm install        # install dependencies
npm run dev        # dev server on http://127.0.0.1:5173
npm run typecheck  # tsc --noEmit -p tsconfig.app.json
npm run lint       # eslint .
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

A change is not finished until `npm run typecheck` and `npm run build` both pass.

## Conventions

- TypeScript everywhere, React function components, no class components.
- Content lives in `src/data.ts`, never inside `App.tsx`: every visible string exists in all three
  dictionaries (`kk`, `ru`, `en`) with the same keys.
- Never hard-code text in JSX. Add the key to all three dictionaries in the same edit.
- Styling with Tailwind utility classes only; no inline colour values, no new CSS framework.
- Colours come from the `night` and `mint` palettes in `tailwind.config.js`.
- Icons come from `lucide-react`; do not add another icon library.
- Use the `@/` path alias for imports from `src/`, not `../../`.
- Accessibility: every image has an `alt`, every icon-only button has an `aria-label`, headings stay
  in order, colour contrast at least 4.5:1 for body text.
- Privacy: no phone number, home address, student ID, grades or documents. Do not reintroduce them;
  the contact method is GitHub and LinkedIn only.

## Acceptance criteria

Definition of done for any change:

- AC-04 — switching language updates every visible string, `html[lang]`, the title and the meta
  description, and the visitor stays on the same page.
- AC-05 — every header link scrolls to its section and the section is not hidden under the fixed
  header (`scroll-margin-top`).
- NFR-01 — 360 px, 768 px and 1920 px wide screens show no horizontal scroll and no overlap.
- NFR-03 — keyboard focus reaches every link and button, images have `alt`, contrast at least 4.5:1.
- NFR-05 — no key, token, password or `.env` file is committed, and the site works over HTTPS.
- The build is smaller than it was, or the change explains why it is larger.
