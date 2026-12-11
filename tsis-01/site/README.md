# Personal website — Yestay Ali

A one-page personal website for Yestay Ali, a 3rd-year KBTU student (bachelor program "Computer technologies and software"). It presents his education, completed subjects, course projects, achievements and hobbies, future plans and contacts.

The site is available in three languages — Kazakh (KK), Russian (RU, default) and English (EN). All texts live in `js/translations.js`; the chosen language is remembered in the browser's `localStorage` under the key `lang`.

## Visual design

The page background follows a space-to-ground journey: CSS gradients blend the hero, sky, mountain, city, street and soil sections together. Stars and clouds are CSS-only; the mountain range, skyline and street lights are inline decorative SVG in `index.html`. The star twinkle respects the visitor's reduced-motion preference. Content remains on white cards for contrast.

## Stack

Plain HTML, CSS and vanilla JavaScript. No frameworks, no libraries, no fonts or scripts from CDNs, no build step, no `package.json`.

## Files

```
index.html          the single page
css/styles.css      all styles
js/translations.js  every text of the site in kk / ru / en
js/main.js          language switch and mobile menu
README.md           this file
AGENTS.md           instructions for AI agents
```

## Run locally

Option 1 — just open the file: double-click `index.html` (or drag it into a browser).

Option 2 — any static server, e.g.:

```
python3 -m http.server 8080
```

then open `http://localhost:8080`.

## Deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the hosting account's File Manager (or connect with an FTP client).
2. Open the `htdocs` folder and remove its default placeholder files.
3. Upload `index.html`, the `css` folder and the `js` folder so the structure inside `htdocs` is:

```
htdocs/
  index.html
  css/styles.css
  js/translations.js
  js/main.js
```

4. Open your free subdomain/domain — the site should load over HTTPS (InfinityFree serves HTTPS automatically; make sure links use `https://`).

## Notes

- The site collects no personal data, uses no cookies, analytics or advertising. Only the chosen interface language is saved in the browser's localStorage.
- No contact form, phone number or address is published; contacts are a GitHub link and a university e-mail.
