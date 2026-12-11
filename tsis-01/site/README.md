# Personal website — source

One-page portfolio of Zhanibek Batyrbekov (iOS developer), in Kazakh, Russian and English.
The released source of the TSIS #01 website. The site was generated in Bolt.new (free plan) and
then cleaned up and committed here.

## What it is

- A single page with six blocks: hero, about, work experience, skills, education, contact.
- Three language dictionaries (`kk`, `ru`, `en`) in `src/data.ts`; the language switch is in the header
  and changes `document.documentElement.lang`, the page title and the meta description without
  leaving the page.
- Stack: Vite 7 + React 18 + TypeScript, Tailwind CSS 3, `lucide-react` icons, Inter from Google Fonts.
- No backend, no database, no authentication, no cookies, no analytics.

## How to run it

```bash
cd site/project
npm install
npm run dev        # http://127.0.0.1:5173
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # static files in dist/
npm run preview    # serve the build locally
```

## How to deploy it

InfinityFree serves static files, so upload the **built** output, not the source:

```bash
cd site/project
npm run build
# upload everything inside dist/ (index.html + assets/) to htdocs/ with the File Manager or FTP
```

Then issue the free SSL certificate in the InfinityFree control panel and open the
`https://` address. The build uses absolute paths (`/assets/...`), so the site must be uploaded to
the domain root, not to a subfolder.

## Structure

```text
site/project/
├── index.html                 # static shell: lang, charset, title, description, favicon
├── public/favicon.svg         # the ZB favicon the shell links to
├── src/main.tsx               # mounts the app
├── src/App.tsx                # header, language switch, the six sections
├── src/data.ts                # profile facts + the three translation dictionaries
├── src/hooks.ts               # useReveal (IntersectionObserver), useScrolled
├── src/index.css              # Tailwind entry, smooth scrolling, base colours
├── src/assets/                # portrait used in the hero
└── .bolt/                     # Bolt.new project settings and its memory file
```

## Licences of reused parts

| Part | Licence |
| --- | --- |
| Vite, React, TypeScript | MIT |
| Tailwind CSS | MIT |
| lucide-react (icons) | ISC |
| Inter (font, served by Google Fonts) | SIL Open Font License 1.1 |
| Source code of this site | MIT, © Zhanibek Batyrbekov |
| Portrait photograph | own work, no other person in it |
