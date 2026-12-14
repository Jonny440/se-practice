# Project memory

## Product intent & audience

- Personal portfolio website for Zhanibek Batyrbekov (Jonny440 on GitHub), a senior iOS developer (4+ yrs) targeting recruiters/hiring managers.
- Sections: Hero, About, Work Experience (timeline), Skills (iOS / Tools & Other groups), Education, Contact.
- Data on file: roles at Owlpeer (iOS dev, Jun 2025–Mar 2026) and RBK Bank (intern, Oct 2024–Feb 2025); KBTU, Informational Systems, GPA 3.32; based in Almaty, Kazakhstan; English C1.
- Multilingual support: EN / RU / KK via three dictionaries and header language-switch buttons, applied to all text sections.
- Phone number deliberately removed everywhere (profile data and contact section) per user request — do not reintroduce it.

## Brand personality & voice

- Professional, technically credible, achievement-driven; concise metric-heavy bullet copy (e.g., 5× chart rendering speedup, 40% fewer sync errors, 16% session increase).
- All copy maintained in three languages (EN/RU/KK); translations must stay consistent across sections.

## Visual design & UX direction

- Dark, modern single-page layout (Vite + React + Tailwind).
- Scroll-reveal section animations; fully responsive.
- Stat cards near hero highlighting standout results (experience years, team size range, key metrics).
- Portrait photo in hero with removed background, framed by a subtle mint halo matching the dark theme.

## Decisions, constraints & rationale

- Single-page structure; contact section relies on GitHub, email/LinkedIn — no phone contact.
- Language switching implemented via three translation dictionaries; header buttons drive locale across nav, hero, about, experience, skills, education, contact, footer.
- LinkedIn footer button now wired to real profile in all three locales: `https://www.linkedin.com/in/zhanibek-batyrbekov-37810a327/`; labels unified as "LinkedIn" (EN/RU/KK).
- Background removal done with system image tooling (image-processing library not installed in project — avoid relying on it).
- Build and type check pass after LinkedIn fix and phone-number cleanup.

## Open questions & assumptions

- Email address still needed to complete contact links (LinkedIn now resolved).
- User-provided translations may be preferable to auto-translations for RU/KK — verify wording with user.
- Optional additions user may want: color tweaks, wording changes, default language preference.