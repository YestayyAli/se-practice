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
| Exact model (with its version, or `not displayed`) | (посмотрим в Bolt.new на CP3) |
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
| About me section (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Education section: KBTU, major, technical gymnasium (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Completed subjects (13 subject names) | yes | yes | yes | Subject names from my KBTU curriculum; text written by me | Subject names only; the curriculum document is not published |
| Achievements and hobbies (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Projects: 5 course projects (text, no links) | yes | yes | yes | My course work in the AI-Driven Software Engineering course; owner: me | My own content; described as course projects made with an AI assistant |
| Future plans (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Contacts: GitHub profile link and university e-mail | yes | yes | yes | My GitHub account and my KBTU email; owner: me | My own accounts |
| Privacy statement (text) | yes | yes | yes | Written by me; owner: me | My own content |
| Translations into Kazakh and Russian | yes | yes | n/a | Machine translation, reviewed by me | My own content |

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
├── #about        About me
├── #education    Education
├── #subjects     Completed subjects
├── #projects     Projects
├── #achievements Achievements and hobbies
├── #plans        Future plans
├── #contacts     Contacts
└── Footer: privacy statement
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
