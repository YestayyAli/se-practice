# AGENTS.md — instructions for AI agents

## Scope

This repository is a static personal website for Yestay Ali (3rd-year KBTU student, bachelor program "Computer technologies and software"). It is hosted as plain static files (e.g. on InfinityFree over HTTPS). Do not turn it into an app or add a backend.

## Commands

There is no build step, no package manager and no test runner.

- Run locally: open `index.html` in a browser, or serve the folder with any static server (e.g. `python3 -m http.server 8080`).
- Verify changes: open the page, exercise the language switch (KK/RU/EN), the mobile menu below 768 px, and anchor navigation.

## Conventions (hard rules)

- Plain HTML, CSS and vanilla JavaScript only. No React or any framework, no npm, no `package.json`, no build step, no CSS framework, no external libraries, fonts or CDNs.
- Keep the file set exactly: `index.html`, `404.html`, `.htaccess`, `css/styles.css`, `js/translations.js`, `js/main.js`, `README.md`, `AGENTS.md`.
- `js/translations.js` is the source of all texts. `index.html` and `404.html` also contain the Russian text as a fallback for no-JavaScript; when a Russian text changes, update it in both places.
- Translated visible texts — headings, paragraphs, navigation labels, buttons, aria-labels, the `<title>` and the meta description — come from `js/translations.js` via `data-i18n` / `data-i18n-aria` keys. Never hard-code the same text in three languages in the HTML, and never add user-facing text outside `js/translations.js`.
- Kazakh texts must use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- Default language: Russian. The chosen language is stored in localStorage under the key `lang`.
- Content facts are fixed (KBTU, the listed subjects, the five Smart Campus course projects and the Late Submission Calculator, city olympiad 2nd place in informatics, chess first category, hobbies, master's plans in Germany, GitHub and university e-mail). Do not invent awards, projects, skills, universities or numbers, and do not add placeholder text.
- No contact form, phone number, home address or student ID anywhere.
- Every image (if one is ever added) must have an alt text; do not use photos of people.
- Keep the design restrained: good contrast, visible focus styles for keyboard users, no horizontal scrolling at 360 px width, grid layouts that collapse to one column on phones.

## Acceptance criteria

- AC-01: Clicking the language switch shows the whole site in the chosen language and the visitor stays in the same section (no page reload).
- AC-02: Clicking "Achievements and hobbies" in the navigation scrolls to that section, which lists the achievements and hobbies.
- AC-03: Clicking "Completed subjects" scrolls there and shows all 13 subjects with one-line descriptions.
- AC-04: Clicking "Education" scrolls there and shows KBTU, the major and the previous school.
- AC-05: The navigation shows all sections of the site, each reachable in one click.
- AC-06: Clicking "Contacts" scrolls there and shows the GitHub link and the university e-mail, both clickable.

Non-functional: HTTPS only; Lighthouse Performance 80+; all texts in one file (`js/translations.js`); no horizontal scrolling at 360 px; every image has an alt text.
