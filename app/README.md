# Tazakka — the app

React + TypeScript + Vite, a PWA (`vite-plugin-pwa`), hash routes. The same stack as IQRA 1447. Firebase is used for Hosting only.

The app was called iPray until 2026-12-08, when Kareem renamed it Tazakka, from Al-Aala 87:14. The folder on his computer, his plan's file name and the logo's file name still say iPray; nothing in the app does.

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
| `npm run azkar` | Cut the Arabic of every zikr out of its hadith as printed at sunnah.com (`../tools/make-azkar.py`, Python; add `-- --fetch` to copy a hadith the source file does not hold yet). Writes `src/content/azkar.json`, the Arabic the app shows. Kareem approved this source on 2026-12-08 |
| `npm run review` | Write the documents Kareem reads, in `../docs/review/`: a reading copy of what he approved, every change his review made, and what still waits for him (`../docs/review/drafts.json` holds the record of his review) |
| `npm run icons` | Rebuild the icons from `../Logo/iPray Logo.png` |

## Where things are

- `src/content/` — **everything a learner reads, as data.** Days (`days/day01.ts`…), the table of ayat and azkar (`phrases.ts`), the stations and which day fills each part of the prayer (`salah.ts`), the glossary, the first-opening pages and the motto (`firstRun.ts`), the tag names and their order (`tags.ts`), every change made to his words (`typoFixes.ts`), the Quran text (`quran.json`) and the Arabic of the azkar (`azkar.json`), both written by script.
- `src/lib/` — reading that data: progress on the device, the glossary engine, the state of the prayer on a given day, the Mushaf-font mapping.
- `src/components/`, `src/pages/` — the screens.
- `scripts/` — the checks and the two fetch/build scripts.

## The rules the content follows

1. **Every block has a status**: `kg` (Kareem's finished words) · `hint` (his note of what to write) · `gap` (missing) · `draft` · `published` (reviewed and approved by him; it carries the day). Only `kg` and `published` show as lesson text. A `hint` or a `gap` shows as a "still to come" card; pictures, recordings and tools show as labelled boxes. **A `draft` is never shown by a built app**: only by `npm run dev`, marked as a draft.
2. **His words are never retyped or changed.** The only changes are the ones he decided, all listed in `src/content/typoFixes.ts`: the typo fixes, the changes of wording, and the spellings of the transliterations he settled on 2026-12-08. `npm run check-content` fails if a single character of a `kg` or `hint` string is not in his plan after exactly those changes.
3. **Nothing that is not his word for word is shown without his approval.** A paragraph written up from a note of his keeps that note beside it (`from`) and the day he approved it (`approved`); so does a glossary line drafted for him. The check fails on a piece that has neither his plan nor his approval behind it.
4. **Quran text is never typed.** Add the reference to `scripts/fetch-quran.mjs` and run `npm run quran`. It is stored exactly as downloaded and mapped for the KFGQPC Uthmanic Hafs font at display time only (`src/lib/mushaf.ts`). The app's name in Arabic letters is read from it too (the last word of 87:14).
5. **Other Arabic** (azkar, hadith) is never typed either. `npm run azkar` cuts each phrase out of its hadith as printed at sunnah.com, into `src/content/azkar.json`; the app shows it in Noto Naskh Arabic, by the id of the line. What he typed in his plan, without marks, stays in his own sentences and notes.
6. **Every line of the table shows three things**: the Arabic, the transliteration, the translation (his rule of 2026-12-08). The check fails if a line lacks one.
7. **الرحمن الرحيم is "the All-Merciful, the Bestower of mercy"**, everywhere in the app (his rule of 2026-12-08).
8. **The definite article is written with a hyphen**, to the word before it and to its own word: "Al-hamdulellah", "laka-l-hamd", "Takbeerat-ul-Ihram", "Al-Fatihah" (his general rule of 2026-12-08 for ال التعريف). The one word left as it was is "Assalamu", which he has been asked about.
9. **The translation of an ayah is drafted for him and reviewed by him** before the app shows it: he chose that over a published translation (2026-12-08).
10. **Glossary meanings** are lifted from his own sentences, or were drafted for him and approved by him.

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
$env:TAZAKKA_CACHE = 'firebase'; npm run check-update
```

Do not add a rewrite of every path to `index.html`: the routes are hash routes and need none, and without it a missing file is an honest 404 instead of a page of HTML (which IQRA once kept as a "recording" for a month).

## Firebase

- **Project**: `muslimbynature` ("Muslim By Nature"), created on 2026-12-08 as the home of this app and of later apps of the family. It is on the free plan and holds nothing but Hosting so far.
- **Sites** (three, all made on 2026-12-08):
  - `tazakka` → **`tazakka.web.app`: the app's home.** The deploy target `app` is bound to it in `.firebaserc`. First deployed on 2026-12-08, at his word.
  - `ipray1447` → `ipray1447.web.app`: holds an older copy of the app, deployed on 2026-12-08 before he said that address "must have been a slip". Nothing deploys to it any more. Whether it is deleted is his decision.
  - `muslimbynature` → `muslimbynature.web.app`: the project's default site, made with the project; it cannot be changed or deleted, and holds nothing.
- **In the console** a site is not listed among the project's apps. It is under Hosting: <https://console.firebase.google.com/project/muslimbynature/hosting/sites>.
- **Deploy** (only on Kareem's go-ahead): `firebase deploy --only hosting:app`. It builds first (`predeploy` in `firebase.json`), so a stale `dist/` can never be deployed.
- **The custom address** is to be `tazakka.muslimbynature.org` ("Yes, tazakka.muslimbynature.org"). It is connected by him, as `iqra.muslimbynature.org` was: "Add custom domain" on the site `tazakka` in the console, then the record the console shows (for IQRA, a CNAME) at Namecheap. Learners are given that address only: an installed app and its saved progress belong to one address.
- A site that is deleted gives up its name for good: nobody can use it again. That is why `ipray1447` is deleted only on his word.
- The name `ipray` is reserved by somebody else's project.

## Fonts

`public/fonts/UthmanicHafs1-Ver09.otf` is KFGQPC's font, **unmodified, as its licence requires**: never subset it or convert it (see `public/fonts/LICENSE.txt`). Noto Naskh Arabic comes from `@fontsource/noto-naskh-arabic` (SIL Open Font License).
