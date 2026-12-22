# Asad Riaz · Portfolio

React and Vite portfolio with a centered, pointer-controlled video. On touch devices the muted introduction plays once. Visitors can switch roles by clicking the character. The floating character can be dismissed until the visitor returns to the hero. Reduced motion uses a still pose. Optional background music starts only on request.

The desktop section player lets visitors select a section with the previous and next buttons, then jump there using the orange arrow. Menu shows direct links. Both sound controls share the same audio.

The provided clip was cropped to 1000 × 1000, muted and encoded at 24 fps with short keyframe intervals in `public/hero.webm`. The matching still is `public/hero-poster.webp`. The pose timing and eye coordinates in `src/Portrait.jsx` are specific to this clip. The clip has no full right turn, so the forward pose uses eye tracking on the right.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

## Build

- `npm run build` generates the static site in `dist/` for hosting at a domain root.
- `npm run preview` serves the production build locally.
- `npm run standalone` also generates `Asad-Riaz.html`, a self-contained preview that can be opened directly without a server.

## Netlify

Import `asadriaz99/Portfolio` from GitHub with `main` as the production branch. Leave the base directory at the repository root. The included `netlify.toml` selects Node.js 22, runs `npm run build` and publishes `dist`. No server, environment secrets or Netlify plugins are required. The contact link opens the visitor's mail app.

To check a release locally, use `npm ci`, `npm run build` and `npm run preview`. Verify the hero, the role switch, the résumé download and the section links.

## Edit

Edit projects, timeline entries and email in `src/content.js`. Work and About are in `src/Showcase.jsx`. The scroll-traced timeline is in `src/Journey.jsx`. The introduction and contact components are in `src/main.jsx`.

`src/Studio.jsx` contains the interactive Urdu alphabet illustration and local poster maker. The animation illustrates the alphabet recognized by the team project. It does not process camera images. Poster titles stay in the browser, and visitors can save a PNG directly to their device.

The résumé in `public/Asad-Riaz.pdf` is the public, email-only version. Keep the website and résumé in sync when changing projects or experience. Rebuild after replacing any file.
