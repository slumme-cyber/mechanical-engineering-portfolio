# Sam Lum — Mechanical Engineering Portfolio

A static site built with plain HTML, CSS and JavaScript. There are no frameworks and nothing to install.

- `content.mjs`: all text, projects, experience and references. Edit this file.
- `node build.mjs`: regenerates `index.html` and `work/*.html` from the content.
- `node serve.mjs`: runs a local preview at http://localhost:4321.
- `css/site.css`, `js/site.js`: styles and interactions.
- `assets/`: images and the résumé PDF.

Vercel runs `node build.mjs --dist` and serves `dist/`, following `vercel.json`, which also redirects the old Next.js routes.

The previous Next.js version of the site is in the git history (last commit `7c87dbe`).
