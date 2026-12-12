# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yestay Ali
**Group:** practice time 18:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan |
| Assistant (tool) | Bolt.new built-in assistant |
| Exact model (with its version, or `not displayed`) | not displayed (Bolt Agent, Standard mode) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS, vanilla JavaScript; no CSS framework, no build step |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, https://yestay-ali.free.nf |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | My teacher, classmates and potential employers |
| User goals | To find out who I am; to see my achievements; to read the site in the language that is convenient for them; to contact me |
| Scope | One-page personal website with sections: about me, education (KBTU, major, high school), completed subjects, achievements and hobbies, projects, future plans, contacts and a privacy statement; in Kazakh, Russian and English; desktop and mobile |
| Constraints | Free tools only: Bolt.new free plan, InfinityFree hosting and free subdomain; plain HTML, CSS and JavaScript without a build step; deadline 11 December 2026, 23:59 |
| Risks | Bolt.new's free plan may run out; in that case I will continue writing the code by hand. I may not finish the site before the deadline. The Kazakh translation may contain mistakes, because I will use a translator. |
| Exclusions | No paid features; no phone number, home address or student ID; no analytics, cookies or advertising; no blog or comments; no grades, documents or certificates as files; no login; no database; no contact form (contact only through links) |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site lets the visitor switch the language of the whole site |
| FR-02 | The site shows my completed subjects |
| FR-03 | The site lets the visitor go to each section through the navigation menu |
| FR-04 | The site shows my contacts as links that open |
| FR-05 | The site gives short information about me |
| FR-06 | The site shows my education |
| FR-07 | The site shows my future plans |
| FR-08 | The site shows my achievements and hobbies |
| FR-09 | The site shows my projects |
| FR-10 | The site shows a short privacy statement |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Security | The site opens only over HTTPS |
| NFR-02 | Performance | Lighthouse Performance score is 80 or higher |
| NFR-03 | Usability | Every section can be reached in one click from the menu |
| NFR-04 | Privacy | The site shows no home address, phone number or student ID |
| NFR-05 | Maintainability | All texts in the three languages are kept in one file |
| NFR-06 | Responsiveness | On a phone screen 360 px wide, the site has no horizontal scrolling |
| NFR-07 | Accessibility | Every image has an alt text |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an employer, I want to switch the language, so that I understand the text |
| US-02 | As a classmate, I want to see the achievements and hobbies, so that I get to know the person |
| US-03 | As a teacher, I want to see the completed subjects, so that I understand what the student has learned |
| US-04 | As an employer, I want to learn about the education, so that I understand what the student can do |
| US-05 | As a user, I want to see all sections of the site, so that I know what is on the site |
| US-06 | As an employer, I want to contact the student, so that I can get more information |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The visitor has opened the site | They click the language switch | The text on the whole site is shown in the chosen language, and the visitor stays in the same section |
| AC-02 | US-02 | A classmate has opened the site | They click "Achievements and hobbies" in the navigation | The page scrolls to that section and they see my achievements and hobbies |
| AC-03 | US-03 | A teacher has opened the site | They click "Completed subjects" in the navigation | The page scrolls to that section and they see the list of completed subjects with descriptions |
| AC-04 | US-04 | An employer has opened the site | They click "Education" in the navigation | The page scrolls to that section and they see KBTU, my major and my high school |
| AC-05 | US-05 | A user has opened the site | They scroll to the navigation | They see all sections of the site |
| AC-06 | US-06 | An employer has opened the site | They click "Contacts" in the navigation | The page scrolls to that section, they see my contact links, and a link opens when clicked |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Sections: about me, education, completed subjects, achievements and hobbies, projects, future plans | FR-02, FR-05, FR-06, FR-07, FR-08, FR-09, US-02, US-03, US-04 | must | 1 | planned |
| Navigation menu to every section | FR-03, NFR-03, US-05 | must | 1 | planned |
| Contact links and privacy statement | FR-04, FR-10, US-06 | must | 1 | planned |
| Language switch kk / ru / en | FR-01, US-01 | must | 1 | planned |
| Responsive layout for a 360 px phone | NFR-06 | must | 1 | planned |
| All texts in three languages in one file | FR-01, NFR-05 | must | 2 | planned |
| Alt text on every image, Lighthouse check | NFR-02, NFR-07 | must | 2 | planned |
| Deploy to InfinityFree over HTTPS | NFR-01 | must | 2 | planned |
| Check that no phone, address or student ID is published | NFR-04 | must | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | adb503a | | First version of sections 1–3: baseline, 10 FR, 7 NFR, 6 user stories with acceptance criteria, backlog in two iterations, content inventory, personal details, privacy risks and contact method |
| CP2 Design | 2026-12-11 |53d54f7 | | Section 4: sitemap, desktop and mobile wireframes, use-case and component diagrams in PlantUML, architecture with the language switch, two design decisions |
| CP3 Prototype | 2026-12-11 | b830f2b | | First version from Bolt.new committed unchanged (bd28dff), clean-up of the generated code, Copilot fixes for the menu and the header, a hero block, project tags, an education timeline, a back-to-top button; a space-to-ground background was tried and reverted; more texts about me |
| CP4 Quality | 2026-12-11 | 71e926a | | Translation review (name order, Kazakh fix), a 404 page, 15 executed tests with a failed T-03 fixed and re-tested as T-14, Lighthouse and W3C checks, security review, an agentic code review with 4 accepted / 1 corrected / 1 rejected suggestions, AI evidence with eight exchanges |
| CP5 Launch | 2026-12-11 | c83bc37 | | Deployed the six site files to InfinityFree at https://yestay-ali.free.nf; deployed-site tests T-12 (failed on favicon.ico 404), T-13 and the re-test T-16 after the favicon fix (f9da98c); Lighthouse on the deployed site 100/100/100/100; launch record and deployed checks in section 9; five evidence screenshots; release tag tsis-01-release |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| About me section (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Education section: KBTU, major, technical gymnasium (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Completed subjects (13 subject names) | yes | yes | yes | Subject names from my KBTU curriculum; text written by me | Subject names only; the curriculum document is not published |
| Achievements and hobbies (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Projects: 5 course projects (text, no links) | yes | yes | yes | My course work in the AI-Driven Software Engineering course; owner: me | My own content; described as course projects made with an AI assistant |
| Future plans (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Contacts: GitHub profile link and university e-mail | yes | yes | yes | My GitHub account and my KBTU email; owner: me | My own accounts |
| Privacy statement (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Translations into Kazakh and Russian | yes | yes | n/a | Machine translation, reviewed by me | My own content |
| Past work experience (clothing resale in high school, a short logistics job) | public | Shows my real experience; no employer names or income figures |
| Family details (my uncle's IT company, our family move) | public | Explains my plans and hobbies; no names or addresses |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| My name | public | Needed so visitors know whose site it is |
| KBTU, major and year of study | public | Required content of the site |
| Type of my previous school (technical gymnasium) | public | Required content; the exact school name is not needed |
| My previous school (Secondary Technical Gymnasium) | public | Required content of the site |
| Hobbies and achievements | public | Required content |
| Completed subjects (names only) | public | Required content |
| Plan to study for a master's degree in Germany | public | Required content; no university is named because I have not chosen one |
| GitHub profile and university e-mail | public | A professional contact |
| My photo | omitted | I do not want to publish it |
| Student ID | omitted | Forbidden by the brief |
| Phone number and home address | omitted | Forbidden by the brief |
| Grades and documents | omitted | Forbidden by the brief |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | My GitHub profile link leads to the public se-practice repository, where a file contains my student ID | I kept the GitHub link for now, added no links to the projects, and recorded this risk; I can remove the link later |
| Copyright | Images or texts from other people could be used without permission | The site has no photos and no images from other people; all texts are my own |
| False claims | The AI could invent an award or a project; my projects could look like I wrote all the code alone | I list only my real achievements; projects are described as course projects made with an AI assistant; no university in Germany is named |
| Bias in generated text | Machine translation or AI text could be wrong or one-sided, especially in Kazakh | I review every translation myself before publishing |
| Account security | Passwords for InfinityFree or GitHub could end up in the repository | No passwords or keys are committed |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
Contact is only through links: my GitHub profile (YestayyAli) and my university e-mail a_yestay@kbtu.kz. There is no contact form, so the site stores no visitor data. The university e-mail is a professional address, so no personal phone number or private e-mail is published.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
index.html (one page, default language: Russian)
├── Header: name, menu (☰ on a phone), language switch KK | RU | EN
├── Hero: my name and a one-line subtitle
├── #about        About me
├── #education    Education
├── #subjects     Completed subjects
├── #projects     Projects
├── #achievements Achievements and hobbies
├── #plans        Future plans
├── #contacts     Contacts
└── Footer: privacy statement
    + a back-to-top button at the bottom right
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.puml |
| Mobile | wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | use-case.puml |
| Structure | component | components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | One page index.html with eight parts: header, seven sections and a footer; styles in css/styles.css; all texts in js/translations.js; behaviour in js/main.js |
| Navigation | A menu in the header with links to the sections (#about, #education …); a click scrolls to the section; on a phone the menu opens with the ☰ button |
| Language switching | Buttons KK, RU and EN; every text element has a data-i18n key; js/main.js takes the text for the chosen language from js/translations.js, sets <html lang> and the page title, without reloading, so the visitor stays in the same section; Russian by default |
| Storage | No database and no server code; texts are in a JavaScript file; only the chosen language is saved in the browser's localStorage, so the same language opens on the next visit |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One long page with sections | Several separate pages | The menu simply scrolls to a section, but the page becomes long |
| 2 | Plain HTML, CSS and JavaScript | React | No build step and no npm, and every line of code is easy to read and explain, but if the site grows, the code will be harder to keep in order |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** bd28dff

The exact initial prompt:

```text
Build my personal website. Follow these requirements exactly.

STACK AND FILES (hard constraints)
- Plain HTML, CSS and vanilla JavaScript only. No React, no Vite, no npm, no package.json, no build step, no CSS framework, no external libraries, fonts or CDNs.
- Create exactly these files:
  index.html - one page, semantic HTML (header, nav, main, section, footer), <meta charset="UTF-8">, viewport meta, <title> and <meta name="description">
  css/styles.css - all styles
  js/translations.js - ALL texts of the site in Kazakh (kk), Russian (ru) and English (en) in one object
  js/main.js - language switch and mobile menu
  README.md - what the site is, how to run it (open index.html or any static server), how to deploy (upload the files to /htdocs on InfinityFree)
  AGENTS.md - instructions for an AI agent: scope, commands, conventions (texts only in js/translations.js, no frameworks, no build), and the acceptance criteria below
- It will be hosted as static files on InfinityFree over HTTPS.

PAGE STRUCTURE (one long page, in this order)
Header: my name "Yestay Ali", a navigation menu to every section, and a language switch KK | RU | EN.
1. #about - About me
2. #education - Education
3. #subjects - Completed subjects
4. #projects - Projects
5. #achievements - Achievements and hobbies
6. #plans - Future plans
7. #contacts - Contacts
Footer: a short privacy statement.

LANGUAGE SWITCH
- Every visible text, every navigation label, every button, every aria-label, the <title> and the meta description come from js/translations.js through data-i18n keys. No text is hard-coded three times.
- Clicking KK, RU or EN replaces the texts without reloading the page, so the visitor stays in the same section.
- Set <html lang> to kk, ru or en. The active language button is highlighted.
- Default language: Russian. Save the chosen language in localStorage under the key "lang" and use it on the next visit.
- Kazakh texts must use correct Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).

NAVIGATION AND LAYOUT
- Every menu item scrolls to its section in one click (smooth scrolling).
- On screens narrower than 768 px the menu is hidden behind a hamburger button (☰) with aria-expanded; the button opens and closes the menu, and the menu closes after a click on an item.
- On a 360 px wide phone there is no horizontal scrolling. Subject and project cards are a grid on desktop and one column on a phone.
- Clean, simple, restrained design with good contrast and visible focus styles for keyboard users. Light animations are welcome.
- Every image, if any, has an alt text. Do not use photos of people.

CONTENT (use ONLY these facts; do not invent anything: no awards, projects, skills, numbers or universities that are not listed here; no placeholder text such as Lorem ipsum or John Doe)
About me: Yestay Ali, a 3rd-year student at KBTU (Kazakh-British Technical University) in the bachelor program "Computer technologies and software". Write a short, modest 2-3 sentence introduction from these facts only.
Education: KBTU, bachelor program "Computer technologies and software", 3rd year (5th semester). Previous school: Secondary Technical Gymnasium.
Completed subjects (names exactly as below, each with a neutral one-line description of what the subject covers; no grades):
Programming Principles 1; Programming Principles 2; Calculus 1; Calculus 2; Linear Algebra for Engineers; Information and Communication Technology; Discrete Structures; Statistics; Databases; Algorithms and Data Structures; Web Development; Operating Systems and System Programming; Object-Oriented Programming and Design.
Projects (course projects in the AI-Driven Software Engineering course at KBTU; add one sentence to the section: "Course projects made with an AI assistant; I reviewed, tested and fixed the code." No links):
1. Smart Campus: room catalog and filter - a room availability checker with a catalog of 4+ rooms filtered by capacity and equipment, split into modules, with 10+ automated tests. React, TypeScript, Vite, Vitest.
2. Smart Campus: risk review and refactor - an audit of the project: finding risks, checking an AI reviewer's findings, fixing two real problems, an AGENTS.md instruction file. React, TypeScript, Vitest.
3. Smart Campus: "Explain availability" - a button that explains the checker's decision in one sentence through an adapter to a (mock) language model with a fallback text; an AI agent code review. React, TypeScript, Vitest.
4. Smart Campus: code vs low-code - the same feature built twice, in code and in Google Sheets, checked with 8 shared tests, compared by effort and security. React, TypeScript, Google Sheets.
5. Late Submission Calculator - a calculator of the final score with a late-submission penalty, built in code and in Google Sheets, with an AI review and two fixes. HTML, JavaScript, Google Sheets.
Achievements: 2nd place in a city olympiad in informatics; first category (sports rank) in chess.
Hobbies: horse riding, golf, computer games.
Future plans: I plan to apply for a master's degree in Germany. Do not name any university.
Contacts: GitHub https://github.com/YestayyAli and university e-mail a_yestay@kbtu.kz (mailto link). No contact form, no phone number, no address.
Privacy statement: the site collects no personal data and uses no cookies, analytics or advertising; only the chosen language is saved in the browser's localStorage; no phone number, home address or student ID is published.

ACCEPTANCE CRITERIA
AC-01: Given the visitor has opened the site, when they click the language switch, then the text on the whole site is shown in the chosen language and the visitor stays in the same section.
AC-02: Given a classmate has opened the site, when they click "Achievements and hobbies" in the navigation, then the page scrolls to that section and they see the achievements and hobbies.
AC-03: Given a teacher has opened the site, when they click "Completed subjects", then the page scrolls there and they see the list of completed subjects with descriptions.
AC-04: Given an employer has opened the site, when they click "Education", then the page scrolls there and they see KBTU, the major and the previous school.
AC-05: Given a user has opened the site, when they look at the navigation, then they see all sections of the site.
AC-06: Given an employer has opened the site, when they click "Contacts", then the page scrolls there, they see the contact links, and a link opens when clicked.
Non-functional: HTTPS only; Lighthouse Performance 80 or higher; every section reachable in one click from the menu; no address, phone number or student ID; all texts in one file (js/translations.js); no horizontal scrolling at 360 px; every image has an alt text.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Read js/main.js and index.html: every function and every data-i18n key is used; none found |
| Placeholder text | grep for lorem, todo, john doe, example.com in index.html, css and js: none found |
| Fabricated claims | Read every text in js/translations.js against my facts from section 3: none found |
| Exposed secrets | grep for api key, token, password, secret in index.html, css and js: none found |
| Unnecessary packages | Removed package-lock.json and .gitignore left from the Vite template, the .bolt folder and .gitkeep; the site has no packages |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu link: About me | navigation | Мен туралы | Обо мне | About me |
| Menu link: Contacts | navigation | Байланыстар | Контакты | Contacts |
| Hamburger button label (aria-label) | button | Мәзірді ашу | Открыть меню | Open menu |
| Back-to-top button label (aria-label) | button | Жоғарыға қайту | Вернуться наверх | Back to top |
| 404 error heading | validation | Бет табылмады | Страница не найдена | Page not found |
| 404 error message | validation | Бұл бет жоқ немесе оның мекенжайы өзгертілген. | Такой страницы не существует или она была перемещена. | This page does not exist or may have been moved. |
| 404 link back home | validation | Басты бетке оралу | Вернуться на главную | Back to the home page |
| Page title (<title>) | metadata | Естай Али - жеке сайт | Естай Али - персональный сайт | Yestay Ali - personal website |
| Meta description | metadata | Естай Алидің жеке сайты - KBTU студенты: білім, өтілген пәндер, оқу жобалары, жетістіктер және байланыстар. | Персональный сайт Естая Али - студента KBTU: образование, предметы, учебные проекты, достижения и контакты. | Personal website of Yestay Ali, a KBTU student: education, completed subjects, course projects, achievements and contacts. |
| Hero subtitle | content | KBTU-да 3-курс студенті · Компьютерлік технологиялар және бағдарламалық қамтамасыз ету | Студент 3-го курса KBTU · Компьютерные технологии и программное обеспечение | 3rd-year student at KBTU · Computer technologies and software |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | I read every Kazakh and Russian text on the site myself. Bolt.new made the first translations and Claude Opus 5.5 translated my new texts about me. I found that the order of my name differed between the languages and changed it to surname + first name everywhere; in Kazakh I replaced "ағам" with "жездем". |
| How the switch keeps the visitor on the same page | The site is one page; js/main.js replaces the texts by data-i18n keys without reloading, so the scroll position and the section stay the same; the 404 page uses the same switch |
| `lang` attribute per language | js/main.js sets <html lang="kk">, <html lang="ru"> or <html lang="en"> on every switch; Russian by default; checked in DevTools → Elements |
| UTF-8 and Kazakh letters checked on the deployed site | Checked on https://yestay-ali.free.nf after the upload: with KK selected all Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, і) are shown correctly, no question marks or broken symbols; index.html has <meta charset="UTF-8">; screenshot evidence/lang-kk.png |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-04, T-14 (T-03 failed before the sticky-header fix) | PASS |
| AC-02 | FR-03, FR-08 | T-01 | PASS |
| AC-03 | FR-02, FR-03 | T-01 | PASS |
| AC-04 | FR-03, FR-06 | T-01 | PASS |
| AC-05 | FR-03, NFR-03 | T-01, T-02 | PASS |
| AC-06 | FR-04 | T-02, T-06 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | On desktop, click each of the 7 menu items | Every click scrolls to its section; education (KBTU, major, school), subjects with descriptions, achievements and hobbies are shown | Every item scrolled to the right section with its content | PASS | Chrome 158, Windows, local server in Codespaces, desktop |
| T-02 | navigation (mobile) | DevTools device mode 360 px, open the ☰ menu, click "Contacts" | The menu opens, the page scrolls to Contacts, the menu closes | As expected | PASS | Chrome 158, DevTools device mode 360 px |
| T-03 | language switching | Scroll to "Projects", click KK, then RU, then EN | All texts change to the chosen language and the visitor stays in "Projects" | The texts changed, but the header scrolled away, so I had to scroll to the top to change the language and back down to "Projects" | FAIL | Chrome 158, Windows, desktop |
| T-04 | language switching | Choose KK, reload the page, look at the <html> tag in DevTools → Elements | After the reload the site stays in Kazakh; <html lang="kk"> | Stayed in Kazakh; lang="kk" | PASS | Chrome 158, Windows, desktop |
| T-05 | responsive layout | DevTools device mode 360 px, scroll the whole page | No horizontal scrolling, cards in one column, no cut text | As expected | PASS | Chrome 158, DevTools device mode 360 px |
| T-06 | links | In Contacts, click the GitHub link and the e-mail link | GitHub opens github.com/YestayyAli; the e-mail link opens a mail program with a_yestay@kbtu.kz | As expected | PASS | Chrome 158, Windows, desktop |
| T-07 | forms | DevTools Console: document.forms.length | 0 - the site has no forms and collects no visitor data; contact is only through links | 0 | PASS | Chrome 158, Windows, desktop |
| T-08 | accessibility | Click at the top of the page and press Tab repeatedly | Focus moves through the menu, the language buttons and the links, with a visible focus outline | As expected | PASS | Chrome 158, Windows, desktop |
| T-09 | accessibility | DevTools → Lighthouse, mobile, Performance, Accessibility, Best Practices, SEO | Accessibility 90 or higher, Performance 80 or higher (NFR-02), no image without alt | Performance 91, Accessibility 100, Best Practices 96, SEO 60 | PASS | Chrome 158 Lighthouse, mobile, local server in Codespaces |
| T-10 | browser compatibility | Open the site in Microsoft Edge: menu, KK/RU/EN, back-to-top button | Everything works as in Chrome | As expected | PASS | Microsoft Edge, Windows, desktop |
| T-11 | error handling | Open /404.html, switch KK/RU/EN, click the link back home, look at the Console | "Page not found" in three languages, the link leads home, no console errors | As expected | PASS | Chrome 158, Windows, local server in Codespaces |
| T-12 | deployed-site | Open https://yestay-ali.free.nf; check the lock icon; type http://yestay-ali.free.nf; switch KK/RU/EN; DevTools Network (Disable cache) and Console after Ctrl+Shift+R | Lock icon and "Connection is secure"; http:// changes to https://; all texts change; every file loads with status 200; no console errors | HTTPS and the redirect worked, the languages switched and index, styles.css, translations.js and main.js loaded with 200, but favicon.ico returned 404 and showed a red error in the Console | FAIL | Chrome 158, Windows, deployed site on InfinityFree |
| T-13 | deployed-site | Open https://yestay-ali.free.nf/abc | The custom 404 page with the site header, the language switch and a link back home | The custom "Page not found" page opened with the header, KK/RU/EN and the link home | PASS | Chrome 158, Windows, deployed site on InfinityFree |
| T-14 | language switching (re-test of T-03) | After the sticky-header fix: scroll to "Projects", click KK, RU, EN | The header stays visible; texts change; the visitor stays in "Projects" | As expected | PASS | Chrome 158, Windows, desktop |
| T-15 | error handling (no JavaScript) | DevTools → Disable JavaScript, reload the page, scroll it; then enable JavaScript again | All sections are visible with the Russian default text; the language switch cannot work without JavaScript | All sections were visible in Russian; the language buttons did nothing | PASS | Chrome 158, Windows, JavaScript disabled in DevTools |
| T-16 | deployed-site (re-test of T-12) | After adding <link rel="icon" href="data:,"> to index.html and 404.html (commit f9da98c) and uploading them again: DevTools Network with Disable cache, Ctrl+Shift+R, then device mode 360 px, open ☰ and click a menu item | Only 4 requests, all 200; no console errors; at 360 px no horizontal scrolling and the menu works | 4 requests, all 200, no favicon.ico request and no console errors; at 360 px the menu opened and scrolled to the section | PASS | Chrome 158, Windows, deployed site on InfinityFree, desktop and device mode 360 px |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse (Chrome 158 DevTools, mobile) | Performance, accessibility, best practices and SEO of the local page | Performance 91, Accessibility 100, Best Practices 96, SEO 60; the only SEO issue is "Page is blocked from indexing" by the Codespaces header x-robots-tag: noindex, nofollow |
| W3C Nu HTML Checker (vnu 26.12.10), text input | The HTML of index.html | First run: 0 errors, 21 warnings "Empty heading" (the h3 elements got their text only from JavaScript); after the refactoring (default Russian text in the HTML): 0 errors, 0 warnings |
| W3C Nu HTML Checker (vnu 26.12.10), text input | The HTML of 404.html | 0 errors, 0 warnings |
| Lighthouse (Chrome 158 DevTools, mobile) | The deployed site https://yestay-ali.free.nf | Performance 100, Accessibility 100, Best Practices 100, SEO 100; Lighthouse warned that InfinityFree redirected ?i=1 to ?i=2 (the host's anti-bot check) |

```text
Lighthouse, Chrome 158, mobile, https://opulent-zebra-vgq7p9gr577cpxjv-8001.app.github.dev/, 2026-12-11 11:58
Performance: 91
Accessibility: 100
Best Practices: 96
SEO: 60
SEO issue: Page is blocked from indexing - x-robots-tag: noindex, nofollow (added by GitHub Codespaces)

W3C Nu HTML Checker, vnu 26.12.10, index.html (first run)
Errors: 0
Warnings: 21, all "Empty heading." (h3 with data-i18n, e.g. line 69 education.university, line 93 subjects.s1.name ... line 197 achievements.hobbiesTitle)

W3C Nu HTML Checker, vnu 26.12.10, 404.html
Document checking completed. No errors or warnings to show.

W3C Nu HTML Checker, vnu 26.12.10, index.html (second run, after the refactoring)
Document checking completed. No errors or warnings to show.
Lighthouse, Chrome 158, mobile, https://yestay-ali.free.nf/?i=2, 2026-12-11 15:09
Performance: 100
Accessibility: 100
Best Practices: 100
SEO: 100
Warning: The page may not be loading as expected because your test URL (https://yestay-ali.free.nf/?i=1) was redirected to https://yestay-ali.free.nf/?i=2.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Classmate, on his own phone in Safari | Opened https://yestay-ali.free.nf without hints from me, used the ☰ navigation menu, noticed the language switch in the opened menu and switched the whole site to English, then looked for my hobbies, achievements and contacts | He found the hobbies, the achievements and the contacts; in Contacts he noticed the GitHub link and my university e-mail; he found nothing broken or unclear | Nothing needed to be corrected |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | handled | InfinityFree shared SSL on yestay-ali.free.nf; .htaccess redirects http:// to https:// (commit ba80bf9); checked on the deployed site in T-12 |
| Input validation | not applicable | The site has no forms and no input fields (T-07); the only stored value is the language code in localStorage, and main.js accepts only kk, ru or en |
| Secret handling | handled | No passwords, API keys or tokens in the repository or on the site; the InfinityFree and GitHub passwords are not written anywhere in the project |
| Authentication (`none`, or the threat model) | none | Public static site with no login, no accounts and no database |
| Graceful failure | handled | A custom 404 page in three languages (T-11, T-13); all sections stay visible without JavaScript, in Russian (T-15); js/main.js checks every element for null; localStorage is wrapped in try/catch |
| Backup of source files | handled | All source files are in the GitHub repository YestayyAli/se-practice, branch tsis-01; the hosting holds only a copy |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The first Bolt.new prompt contained my FR and NFR, the acceptance criteria AC-01 to AC-06 and all facts about me (section 5.1); every Copilot prompt named the requirement or the failed test it was about |
| Repository map | The first prompt listed the exact files to create (index.html, css/styles.css, js/translations.js, js/main.js, README.md, AGENTS.md); site/AGENTS.md describes the structure for every later AI session |
| Constraints | Plain HTML, CSS and JavaScript, no frameworks, no build step, no external libraries or CDNs, free InfinityFree hosting, all texts in one file, Russian by default, no invented facts |
| Relevant files | In each Copilot prompt I named the only files it was allowed to change (for example "only tsis-01/site/css/styles.css") and the files it must not touch |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
You are a read-only code reviewer. Do not create, change or delete any files. Review my personal website in tsis-01/site (index.html, 404.html, .htaccess, css/styles.css, js/main.js, js/translations.js, AGENTS.md) against:
1. My requirements in tsis-01/report.md sections 2.2 and 2.3 (FR-01 to FR-10, NFR-01 to NFR-07, acceptance criteria AC-01 to AC-06): is anything missing or wrong?
2. Security: HTTPS-only links, no secrets, no personal data that should not be public (no phone, address or student ID), safe use of localStorage, no unsafe innerHTML.
3. Accessibility: semantic HTML, headings, focus styles, aria attributes, contrast, the lang attribute, keyboard use of the menu and the language switch.
4. Maintainability: duplicated code or texts, unused CSS or JS, clarity of js/main.js, consistency of the keys in js/translations.js across kk, ru and en.
Give a numbered list of concrete suggestions. For each: the file and line, the problem, the suggested change, and how sure you are.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | .htaccess has no redirect from http to https, which conflicts with NFR-01 | accepted | NFR-01 says the site opens only over HTTPS | Redirect added to site/.htaccess in commit ba80bf9; to be checked on the deployed site (http:// → https://) |
| 2 | Add back "2nd place in a city olympiad in informatics" and remove the new achievements | rejected | The reviewer used the old first prompt in section 5.1 as the requirement; I removed the olympiad myself and the new achievements are my real facts (section 3) | site/js/translations.js keeps my current achievements; the facts are listed in section 3 |
| 3 | Remove the Russian fallback text from index.html, because texts are duplicated in HTML and in translations.js | corrected | Removing it would bring back the 21 "Empty heading" warnings and an empty page without JavaScript; instead I documented the rule that both places must change together | Rule added to site/AGENTS.md in commit ba80bf9; W3C second run: 0 errors, 0 warnings (section 7.3) |
| 4 | Sections start with opacity: 0, so without JavaScript the page looks empty | accepted | A visitor without JavaScript must still see the content | Sections are hidden only under the .js class added by js/main.js (commit ba80bf9); test T-15 PASS |
| 5 | overflow-x: clip hides overflow instead of fixing it | accepted | The 360 px layout must fit without clipping (NFR-06) | overflow-x: clip removed in commit ba80bf9; T-05 re-run at 360 px: no horizontal scrolling |
| 6 | In section 7.1, AC-01 points to the failed test T-03 | accepted | The passing evidence for AC-01 is T-04 and the re-test T-14 | Section 7.1, row AC-01 changed to "T-04, T-14" |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://yestay-ali.free.nf |
| Final commit | f9da98c |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: free subdomain only, shared SSL only (custom SSL is not supported for free subdomains), an anti-bot check that adds ?i=1 or ?i=2 to the address on the first visit, files uploaded by hand through the File Manager, no automatic deploy from GitHub |
| Known limitations | Without JavaScript the site is shown only in Russian and the language buttons do nothing (T-15); the site has no favicon; the Kazakh texts were checked only by me, not by a native editor |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | KK, RU and EN switch all texts; the choice stays after reload; Kazakh letters shown correctly (T-12, evidence/lang-kk.png, lang-ru.png, lang-en.png) |
| Every navigation path | PASS | All 7 menu items on desktop and the ☰ menu at 360 px scroll to their sections; /abc opens the custom 404 page and its link leads home (T-13, T-16) |
| Every asset (images, fonts, styles) | PASS | index, styles.css, translations.js and main.js load with status 200, no console errors after the favicon fix (T-16); the site has no image or font files |
| Every form | PASS | The site has no forms (T-07); contact is only through links |
| Mobile layout | PASS | At 360 px no horizontal scrolling, the ☰ menu works (T-16, evidence/launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The checker run is clean |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
My first prompt was the creation of a "skeleton". I strictly forbade React, npm and libraries: only HTML, CSS and plain JavaScript, exactly six files, one long page with seven sections, all texts in one file, translations.js, and Russian by default. Making things up was strictly forbidden, so the assistant used only the content I gave it. Later I changed the site: in the achievements I removed one and added four, I removed computer games from the hobbies, and I extended the plans and the "About me" section.

When I switched the language to Russian or Kazakh, the navigation text moved, and so did the language buttons. In Russian and Kazakh the menu labels were longer than in English, and the menu broke on the desktop. I asked Copilot to stretch the header to the full width of the screen to solve this problem. But after the changes the header stopped following me down when I scrolled. I noticed this in test T-03. Then there was the null error on the 404 page. At first I did not notice it, but later I opened the console to make sure that everything worked, and I saw a TypeError there. On the first try Copilot did not add the null checks, and the console showed "TypeError … addEventListener" (main.js:87). I found it in the console, sent Copilot the exact text of the error, and on the second try it fixed the problem.

I ran tests T-01 to T-16. In T-03 I found that the header did not follow me down. In T-12 I checked the site on the hosting and found a favicon 404 error. I also ran a test with a classmate on his phone, and everything went well. I ran Lighthouse twice. In Codespaces the SEO score was 60 and the other scores were above 90, because Codespaces blocks the page from being indexed. On the real site the scores were as expected: 100/100/100/100.

I also changed the background with Copilot. First I explained that I wanted a background going from space down to the ground. Copilot made it, but it looked crooked, so I kept working on it. I asked for six changes: white blocks with the text and the background only on the sides, muted near the text, more clouds, a bigger city and higher mountains. But even after these changes I did not like the result, and my name "Yestay Ali" was dark on the dark space. Then I understood that the background would take much more time, and I reverted everything to the start.

The hardest part for me was running all the tests. While running T-01 to T-16 I found two errors, and fixing them took me quite a lot of time. Checking the Kazakh translation of all the texts was hard too. Nobody was next to me who could help, so I had to check the translation myself.

I think the site still has too little information. It is also too "boring", because it has no background and no extra animation. If I had more time, I would add more content to the site.

I learned to write better prompts. After the failures with the background, I began to understand better what information to give the AI. I also learned more about usability.
