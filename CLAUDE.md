# iPray (أصلي) — project context

A PWA that teaches adult New Muslims how to pray, a little each day, plus the foundations of the faith. Its core idea: the learner prays from Day 1 using an easy placeholder ("Al-hamdulillah") in each station, and the real words replace the placeholders day by day. Name from the hadith «صلوا كما رأيتموني أصلي».

- Planned home: `ipray.muslimbynature.org`, linked from the New Muslim Resources page of thestraightpath.org.
- Author and owner of all content: Kareem. This folder is what gets pushed to GitHub.
- This file is loaded at the start of every session. Keep the "Where we are" section at the bottom current — it is the handover note.
- **His decisions are in `docs/planning/07-decisions.md`.** It overrides anything older in `docs/planning/` that disagrees with it.

## Working with Kareem

- **Never add content on your own initiative.** Kareem said: "I DO NOT want an entirely AI written educational app… the content has to be mine." Draft only when he asks. A brief title or hint in his plan ("5 Salah. Brief description of each") *is* a request to draft that piece — for his review.
- **A finished block of his words is never changed.** If it reads like a finished paragraph, use it exactly. If unsure whether something is finished text or a hint, ask. The one exception he approved: the typos listed in `docs/planning/02-content-map.md` §6 item 8.
- **Nothing goes live unreviewed.** Every draft, suggestion, source and translation is shown to him first.
- **Consult a lot.** Bring options with a recommendation; ask when instructions are missing.
- **Content accuracy outranks design.** The interface can be modest; the religious content must be right.
- **Work in series by default.** He has found many parallel agents waste time and allowance. Use agents only where they clearly add value and are timely.
- Commit, push and deploy only on his go-ahead (the rule in his other projects).
- When he says "remind me", add it to the reminders under "Where we are" and raise it when its time comes.

## How the course works (his decisions of 2026-12-07)

- **Self-paced.** An app day is not a calendar day. Nothing waits for tomorrow, and there are no streaks. Each day shows a progress bar. A day takes about 30 minutes. Thirty days is the target, not a promise.
- **Foundations runs from Day 1**, not after the Salah days. It teaches foundational knowledge: aqeeda for now, with the pillars of Islam and of iman early. There are no tags called Fiqh, Seerah or Akhlaq; the Ayah and the Hadith of the day carry those subjects.
- **A day does not open with memorizing.** It opens with Foundations, and the Ayah of the day may come first as well.
- **Tags**: Recap · Ayah · Foundations · Salah · Pray · Hadith · New words · Assignment. The names "Salah" and the order are a proposal awaiting his confirmation, so keep them as data. Already decided: it is "Pray", never "Pray it"; "New words" is the day's small glossary near the end of the day, never the name for learning Al-Fatihah or the azkar; Recap covers only the day before.
- **Never ask the learner about their own circumstances, and never check on an assignment.** No "Did you call your parents?", no "I will do it" button. The learner may have no living parents, or nothing to give.
- **Teaching is gradual on purpose.** Pieces are left out of the early days, and the app says so at the start. His example: wiping over socks is taught as one day; the traveller's three days come when travel is taught. Do not complete a ruling earlier than he placed it.
- **At most one ayah and one hadith a day**, and a day may have only one: "We don't need to just fill the blanks."
- **A text is taught once** (proposal awaiting confirmation): when a Foundations lesson rests on an ayah or hadith, that text is the day's Ayah or Hadith, and Foundations points back to it.
- **Concessions** (tayammum, wiping over socks and the hijab, illness) sit behind a card named "Special Circumstances", never "Good to know".
- **Two picture sets**, brother and sister, chosen by the learner at the start. The man is the man of the logo, with a beard.
- **Voices**: al-Minshawi for a whole surah; Kareem for single ayat (a slow take and a natural take), the azkar, and the Ayah and Hadith of the day.

## Content rules

- App language is English. Arabic appears only for Islamic texts.
- **Quran text**: KFGQPC Uthmanic Hafs font. Copy it from a verified source by script (Tanzil / Quran.com), never type it by hand, never alter it. Use the IQRA skills (`quranic-word-tables-v3`, `iqra-workbook-v4`) and the Mushaf-font notes in the IQRA and Ashuddahuma `CLAUDE.md` files.
- **Azkar and hadith**: a Naskh font (Noto Naskh Arabic or similar) with Modern Standard diacritics (round sukoon). Copy from a verified source; he checks it.
- **Transliteration**: one style everywhere — his, as in the examples in his plan (for instance "Muhammad-ar-Rasool-ullah", written as it is pronounced).
- **Sources** (in each day's assignment): the ayah or hadith the assignment comes from. Most relevant wins, as long as it is not weak — a relevant hasan hadith beats a less relevant sahih one. Where a grading is disputed, show him both sides and he decides.
- **Ayah of the day / Hadith of the day**: chosen to teach an essential concept *and* common Arabic vocabulary, ordered with what has already been taught. Propose; he edits every choice.
- **Every new phrase** gets its meaning explained, and the lesson says clearly which placeholder it replaces.
- **Arabic-origin words** (Fajr, Jama'a, Iqama…): shown in green, tappable for meaning and his recorded pronunciation; the meaning is written inline the first time the word appears and shows on a tap after that; all of them live in a glossary reachable from every screen (icon: the letters a and ض).
- **Graphics**: for adults. Islamic style, no facial features, simple, clean, minimalist. Made with Recraft on the paid plan only. Follow the Ashuddahuma concepts and the posture corrections recorded in that project's `CLAUDE.md` ("Pictures of wudu and the prayer…").
- **Encouragement** must not make an adult feel treated like a child. He confirmed the approach in `docs/planning/01-app-structure.md` §8: no confetti, no streaks, quiet craft, words that carry weight, few milestones. A chime is never a setting the learner turns on; whether there is one at all is still open, and if there is, it is used sparingly.

## Where things are

- `docs/planning/` — the plan. Start with `00-start-here.md`. His decisions: `07-decisions.md`. References already verified against the sources: `06-source-checks.md`.
- `Logo/iPray Logo.png` — the app logo.
- Outside this repo:
  - `..\iPray Initial Plan and Content Skeleton\` — Kareem's original plan and content skeleton (docx + pdf). The source of his wording. Take text from the .docx: the PDF's text layer scrambles the Arabic.
  - `D:\إسلام\دعوة\New Muslim Mentoring and Resources\KG Samsung Notes Curriculum\` — his mentoring-session notes (a list of topics to cover).
- Sister projects to port ideas from (same author, same Firebase house stack):
  - `C:\Claude Projects\Arabic App\1447 H` — IQRA 1447 (React + TypeScript + Vite PWA; audio intake, word/letter timing, admin publish, Continue card, install prompt). Its `CLAUDE.md` records how `iqra.muslimbynature.org` was connected (Firebase Hosting custom domain, a CNAME at Namecheap).
  - `C:\Claude Projects\Ashudd1447\Ashuddahuma` — word-by-word "ink filling in" highlighting, Fatihah whole/ayah tabs, Record page with pending list, Recraft notes in `docs/recraft-images.md`, the source of al-Minshawi's recitation in `docs/sounds-plan.md`.
  - `C:\Claude Projects\The Straight Path` — the site that will link here.

## Where we are

- **Session 1 (2026-12-07): planning.** Read the plan and the 12 notes files; wrote `docs/planning/`.
- **Same day: Kareem answered the planning questions** after reading `00`, `01` and `02`. The answers are in `07-decisions.md`, and `00`–`05` were brought into line. He has not yet reviewed `03`, `04`, `05` or `06`. The few points still open are in `07` §10.
- **Session 2 — app foundation (2026-12-07/08): built, checked, not committed.** The report for Kareem, with every judgement call and the name check, is `docs/session-2-report.md`.
  - **The app** is in `app/` (React + TypeScript + Vite + `vite-plugin-pwa`, hash routes, no Firebase): `cd app; npm install; npm run dev` → `http://localhost:5183`. See `app/README.md`. From the Browser pane: `.claude/launch.json` has `ipray-dev` (port 5183) and `ipray-preview` (port 4183).
  - **Screens**: the motto for a second on every launch (to confirm) → first opening (welcome gap + Virtue of Salah · the gradual-teaching note, still to come · brother or sister · the install card, ported from IQRA) → Today (the door to the exact step left) · Path · Day (Back / Next, a progress bar, the place saved by day and step, later days previewed) · Pray (the row of stations, five prayer buttons) · Library (the complete Salah) · Glossary ("a ض" on every screen) · Settings.
  - **Content is data** in `app/src/content/`: typed blocks, each with a status (`kg` · `hint` · `gap` · `draft` · `published`). Only `kg` shows as lesson text; a `hint` or a `gap` shows as a "still to come" card; pictures, recordings and tools are labelled boxes. Tag names and order are in `tags.ts`. Days 1–11 are loaded exactly as written. **Nothing was drafted.** The only changes to his words are listed in `typoFixes.ts`: the nine approved typo fixes, and two changes of wording he had decided, made on 2026-12-08 (tayammum "face and hands"; "27 degrees" in two places). The words after wudu and the second half of the tashahhud keep his original words until he chooses between the two Arabic wordings set out in the report, §9 point 5.
  - **Run these after any change to content**: `npm run check-content` (every `kg` and `hint` string is in his `.docx` letter for letter; no paragraph of its Content section is unaccounted for; it also lists what each ayah and zikr still lacks) · `npm run build` · `npm run check-pwa` (installable; opens with the server off). The Browser pane cannot register a service worker, so `check-pwa` drives a headless Chrome or Edge.
  - **Updates reaching the phone** (his first point on 2026-12-08: IQRA and Ashuddahuma both kept showing the old version after a deploy). `app/src/lib/update.ts` tells all of it. The page is read from the network first, three seconds at most, then the saved copy (`public/sw-page.js`, Ashuddahuma's rule). The app asks the server for its build at launch, on coming back to the front and every 15 minutes (IQRA's rule). It loads again only at launch, on coming back or at the next change of screen, never while the prayer is on the screen. Settings shows the version as a date and an hour. **Run `npm run check-update` after any change to that file, to `sw-page.js` or to the service-worker settings in `vite.config.ts`** (it deploys six builds in a row to a local server and watches the page; about three minutes). **Never add recordings or pictures to the precache.** When the Firebase project exists, `firebase.json` needs the cache headers written out in `app/README.md`.
  - **Quran text**: `npm run quran` fetches the ayat listed in `scripts/fetch-quran.mjs` from the Tanzil Uthmani text and cross-checks Quran.com; `quran.json` holds them verbatim; `src/lib/mushaf.ts` maps four marks for the KFGQPC font at display time only.
- **2026-12-08: Kareem replied to the report with ten points.** The record, with the facts looked up for him, is `docs/session-2-report.md` §9. His new decisions are below; they are **not yet in `07-decisions.md`** and should be added there at the next planning pass.
  - A tashahhud that is only partly learned: "The learner says the partly learned tashahhud until they learn the full version." In the app a station now holds one thing to say: the placeholder, once, until its first words are learned; from then on those words and nothing else.
  - "All azkar should show the Arabic text, the transliteration, the translation." Taken to cover the ayat too (to confirm). Today 3 of 34 are complete.
  - The name: he is weighing "iPray 1447" everywhere, with short addresses. Asked as a question; **not confirmed, though asked twice**. The app still says "iPray".
- **2026-12-08, later: his second reply** (the record is `docs/session-2-report.md` §10). Also to be added to `07-decisions.md`.
  - **GitHub**: "Commit, and push to github after you create the repo." The repository is public, `iPray-1447`, on his account; the first commit and the push were made that day.
  - **Firebase**: "Agree to create a firebase project called muslimbynature and house ipray inside it." The project **`muslimbynature`** ("Muslim By Nature") exists, on the free plan, with its default site `muslimbynature.web.app` (made with the project; it can never be changed or deleted). IQRA 1447 and Ashudd stay in their own projects: a site cannot be moved between projects, and a deleted site's name can never be used again. **The site name `ipray` is reserved by someone else's project**, so iPray's own site still needs a name from him (suggested: `ipray1447`, like `iqra1447.web.app`). `firebase.json` and `.firebaserc` are written (`app/README.md`, "Firebase"). **Nothing is deployed; a deploy needs his go.**
  - **After wudu**: wording A of Sahih Muslim 234, the shorter one (it ends "عبد الله ورسوله").
  - **The second half of the tashahhud**: wording B, al-Bukhari 3370 ("على إبراهيم وعلى آل إبراهيم" in both halves). It is the wording Ashuddahuma uses.
  - **The Qibla line of his plan "doesn't apply. We will build the Qibla compass in shaa Allah."** It is out of the lesson. The lines on Azan and Iqama, on the local Masjid and the sujood tip: "draft it", for his review.
  - **Glossary**: "You draft. I review."
  - **Ayat and azkar**: "Go ahead and create the table for my review. Give me choices for the Arabic sources."
  - **Updates**: "Never in the middle of a screen." As built.
  - **Waiting on Kareem**: a name for iPray's site and his go to deploy · the name "iPray 1447" for the app itself · his review of the drafts made for him.
- **Reminders for Kareem** (he asked for each):
  - Review `03`, `04`, `05` and `06`.
  - Write the welcome and congratulations paragraphs for the New Muslim (before Day 1). They are his to write.
  - When reminders are built (Session 6): move the Firebase project to the Blaze plan for the scheduled function.
  - Before prayer-time settings are built (Session 6): show him the details.
  - Before Quran memorization is built (Session 8): show him the details of hide and reveal.
  - When everything else is done: speech recognition for Quran memorization.
- **Next:** Session 3 — content, first pass (see the roadmap in `00-start-here.md`).
