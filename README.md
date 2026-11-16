# Thangaraj T — AI/ML Engineer Portfolio

Static portfolio built with HTML, CSS and vanilla JavaScript. No build step; works on GitHub Pages as-is.

Live site: https://tmthangaraj1980-aiml.github.io/AI-ML-Portfolio/

## Structure

```
index.html          page content (hero, summary, hackathons, skills, experience, education, contact)
styles.css          all styling
script.js           CONFIG, the project list, filters, navigation
assets/             profile photo and project cover images
presentations/      project PPTX decks and demo videos
.nojekyll           tells GitHub Pages to serve the files untouched
```

## Updating projects and links

Open `script.js`.

- `CONFIG` holds the email, GitHub and LinkedIn links, plus three empty SkillSarathi AI slots
  (`skillSarathiDemo`, `skillSarathiRepo`, `skillSarathiLinkedInPost`). Paste the real URLs in to make
  those buttons appear.
- Each entry in `projects` has `repo`, `demo`, `ppt` and `video`. An empty value hides that button
  (an empty `repo` shows "View GitHub Profile" instead), so a card never shows a link that is not real.
- `status` is the badge text; `state` (`done`, `wip`, `info`, `concept`) only sets its colour.

## Run locally

Open `index.html` in a browser, or use VS Code Live Server.

## Deploy

Upload every file and folder in this directory to the root of the `AI-ML-Portfolio` repository,
including `assets/`, `presentations/` and `.nojekyll`.

## Contact

Email: tmthangaraj1980@gmail.com · Phone / WhatsApp: +91 99520 45978
