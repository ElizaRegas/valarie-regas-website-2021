# valarieregas site

A static, single-page site served by GitHub Pages straight from this branch. There is no build step: edit the files and push.

- `index.html`: all content and metadata
- `assets/css/main.css`: styles; brand colours and fonts are the variables at the top
- `assets/js/main.js`: menu behaviour and the contact form (EmailJS)
- `assets/img/`: responsive WebP photos and icons

Preview locally with `python3 -m http.server`, then open http://localhost:8000.

**Do not run `npm run deploy` from `master`.** That branch is an empty Create React App starter, and deploying it replaces everything here.
