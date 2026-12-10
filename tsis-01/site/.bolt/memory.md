# Project memory

## Product intent & audience

- Personal one-page static website for Yestay Ali, a 3rd-year KBTU bachelor student ("Computer technologies and software").
- Audience per acceptance criteria: classmates, teachers, employers (KBTU-affiliated); trilingual visitors (KK/RU/EN).
- Purpose: showcase education, completed subjects, AI-driven course projects, achievements, plans, contacts. Strictly factual — no invented content allowed.

## Brand personality & voice

- Modest, restrained, professional; short factual descriptions (no embellishment, no marketing tone).

## Visual design & UX direction

- Clean, simple, restrained; good contrast, visible keyboard focus styles, light animations (fade-in on scroll, disabled under prefers-reduced-motion).
- Responsive: cards in grid on desktop, single column on phones; hamburger menu (☰, aria-expanded) below 768px that closes on item click; no horizontal scroll at 360px.
- Text-only design — no images/photos used; no alt-text concerns currently.
- Smooth scrolling; every section reachable in one click from nav.
- Implemented with a `.no-scroll`/scroll-related behavior tied to language switching preserving scroll position (no reload on language change).

## Decisions, constraints & rationale

- Hard stack constraints: plain HTML/CSS/vanilla JS only; no React/Vite/npm/build step/CSS frameworks/external libs/fonts/CDNs.
- Exact file set: `index.html`, `css/styles.css`, `js/translations.js`, `js/main.js`, `README.md`, `AGENTS.md`.
- All texts (including aria-labels, title, meta description) live only in `js/translations.js` via `data-i18n` keys (~83 keys, verified present in all three languages); no hardcoded triplicated text.
- Language switch: default ru, persisted in localStorage key `lang`, updates `<html lang>`, highlights active button, keeps visitor in current section.
- Kazakh texts must use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- Hosting target: static files on InfinityFree `/htdocs` over HTTPS; README documents local run + deployment.
- AGENTS.md encodes scope, conventions (texts only in translations.js, no frameworks/build) and acceptance criteria AC-01..AC-06 + non-functional rules (Lighthouse ≥80, no address/phone/student ID).
- Content facts are fixed and exclusive (KBTU, 13 named subjects, 5 Smart Campus/AI course projects with tech stacks, city informatics olympiad 2nd place, chess first rank, hobbies, Germany master's plan, GitHub + kbtu.kz email). No links on projects; no contact form/phone/address.
- Removed leftover Vite scaffold artifacts (`node_modules`, lock file) to keep the project pure static.

## Open questions & assumptions

- No real photos provided; site is text-only — user may later want an avatar/hero image (would need alt text, no photos of people per constraint).
- Assume InfinityFree remains the hosting target; no custom domain mentioned.