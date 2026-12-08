# iPray — the app

React + TypeScript + Vite, a PWA (`vite-plugin-pwa`), hash routes. The same stack as IQRA 1447. No Firebase yet.

## Run it

```
cd app
npm install        # once
npm run dev        # http://localhost:5183
```

| Command | What it does |
|---|---|
| `npm run dev` | The app, live, on port 5183 |
| `npm run build` | Type-check, then build into `dist/` |
| `npm run preview` | Serve the build on port 4183 |
| `npm run check-content` | Prove that every line shown as Kareem's is in his plan, letter for letter, and that no paragraph of the plan was dropped |
| `npm run check-pwa` | Prove (in a headless Chrome or Edge) that the build is installable and opens with the server switched off |
| `npm run check-update` | Prove that a deploy reaches the app at once: it builds the app six times, "deploys" one build after another to a local server, and watches the page (about three minutes) |
| `npm run quran` | Fetch the ayat the app shows from the Tanzil Uthmani text and cross-check them against Quran.com |
| `npm run icons` | Rebuild the icons from `../Logo/iPray Logo.png` |

## Where things are

- `src/content/` — **everything a learner reads, as data.** Days (`days/day01.ts`…), the phrase table, the stations and which day fills each part of the prayer (`salah.ts`), the glossary, the first-opening pages, the tag names and their order (`tags.ts`), and the Quran text (`quran.json`, written by script).
- `src/lib/` — reading that data: progress on the device, the glossary engine, the state of the prayer on a given day, the Mushaf-font mapping.
- `src/components/`, `src/pages/` — the screens.
- `scripts/` — the checks and the two fetch/build scripts.

## The rules the content follows

1. **Every block has a status**: `kg` (Kareem's finished words) · `hint` (his note of what to write) · `gap` (missing) · `draft` · `published`. Only `kg` (and later `published`) shows as lesson text. A `hint` or a `gap` shows as a "still to come" card; pictures, recordings and tools show as labelled boxes.
2. **His words are never retyped or changed.** The only changes are the typo fixes he approved and the changes of wording he decided, both listed in `src/content/typoFixes.ts`. `npm run check-content` fails if a single character of a `kg` or `hint` string is not in his plan.
3. **Quran text is never typed.** Add the reference to `scripts/fetch-quran.mjs` and run `npm run quran`. It is stored exactly as downloaded and mapped for the KFGQPC Uthmanic Hafs font at display time only (`src/lib/mushaf.ts`).
4. **Other Arabic** (azkar, hadith) is shown as he typed it, in Noto Naskh Arabic. Where his plan has none, the app shows a "to come" box.
5. **Glossary meanings** are lifted from his own sentences, or the app says "meaning to come".

In text of his, two marks may appear: `[word]` is his own bracket around an Arabic-origin word (shown as a glossary word); `{{ … }}` is put around an instruction to Claude that sits inside a finished paragraph (shown as his note, not as lesson text).

## Updates reaching the phone

IQRA 1447 and Ashuddahuma both had the complaint that a deploy did not show until the page had been refreshed several times. The two fixes are put together here; `src/lib/update.ts` tells the whole story. In short:

1. **Opening or refreshing the app shows what was deployed, at once.** The page is read from the network first, three seconds at most, then the saved copy (`public/sw-page.js`; Ashuddahuma's rule).
2. **An app that is already open finds out.** It asks the server which build it is serving (`version.json`) at launch, every time it comes back to the front, and every 15 minutes (IQRA's rule), and loads again once if the server is ahead.
3. **The learner is never interrupted.** It loads again only at launch, on coming back to the app, or at the next change of screen; never in the middle of a screen, and never while the prayer is on the screen.
4. **The saved copy is replaced in the background** and stays small: code, lesson text, fonts and icons, about 1.5 MB. **Recordings and pictures must never be added to the precache** (`globPatterns` in `vite.config.ts`): an install is all or nothing, and IQRA's real cause was one failed fetch in a 67 MB install. When they arrive they are fetched when used and kept in a runtime cache, under an address that changes when the file does (IQRA's `vite.config.ts` has the pattern).
5. **Settings shows the version** as a date and an hour, with a button that asks the server now.

`npm run check-update` proves all of it, on a server that answers the way Firebase Hosting does when it is told nothing (`max-age=3600` on every file).

**The host's side** is `../firebase.json`. It overrides Hosting's one-hour default, as IQRA's does: `no-cache` for the page, the worker, `sw-page.js` and the manifest; `no-store` for `version.json`; a year for `/assets/**` and `/fonts/**`, whose names change when their content does. The app does not depend on these headers, but a browser tab with no service worker does. To run the update check under these very rules instead of Hosting's default:

```
$env:IPRAY_CACHE = 'firebase'; npm run check-update
```

Do not add a rewrite of every path to `index.html`: the routes are hash routes and need none, and without it a missing file is an honest 404 instead of a page of HTML (which IQRA once kept as a "recording" for a month).

## Firebase

- **Project**: `muslimbynature` ("Muslim By Nature"), created on 2026-12-08 as the home of iPray and of later apps of the family. It is on the free plan and holds nothing but Hosting so far.
- **Sites**: `muslimbynature` is the project's default site (`muslimbynature.web.app`), made with the project; it cannot be changed or deleted. iPray gets its own site. The name `ipray` is reserved by somebody else's project, so the site's name is still to be chosen by Kareem; when it exists, bind it to the deploy target `app`:

  ```
  firebase hosting:sites:create <name> --project muslimbynature
  firebase target:apply hosting app <name>
  ```

- **Deploy** (only on Kareem's go-ahead): `firebase deploy --only hosting:app`. It builds first (`predeploy` in `firebase.json`), so a stale `dist/` can never be deployed.
- Never delete a site: its name can then never be used again, by anyone.

## Fonts

`public/fonts/UthmanicHafs1-Ver09.otf` is KFGQPC's font, **unmodified, as its licence requires**: never subset it or convert it (see `public/fonts/LICENSE.txt`). Noto Naskh Arabic comes from `@fontsource/noto-naskh-arabic` (SIL Open Font License).
