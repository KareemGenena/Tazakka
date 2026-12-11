# Tazakka (تزكى) — project context

A PWA that teaches adult New Muslims how to pray, a little each day, plus the foundations of the faith. Its core idea: the learner prays from Day 1 using an easy placeholder ("Al-hamdulellah") in each station, and the real words replace the placeholders day by day. The name is from Al-Aala 87:14, «قد أفلح من تزكى»; the motto is ayat 14 to 17. Until 2026-12-08 the app was called iPray, and older files still say so.

- Home: `tazakka.web.app` now; `tazakka.muslimbynature.org` once he has connected it. Linked from the New Muslim Resources page of thestraightpath.org.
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
- **The Ayah of the day and the Hadith of the day**: at most one of each a day ("We don't need to just fill the blanks"). **Every day has an Ayah of the day**, the days that teach Quran in the Salah step included: it "is meant to teach a meaning related to different things including Islamic manners" (2026-12-10).
- **Foundations has texts of its own** (2026-12-10): it "can use an ayah or hadith or both". A text the lesson rests on stays inside Foundations and is never used up as the day's Ayah or Hadith ("Anas's hadith about the 10 years belongs inside the foundations. Same for the ayah").
- **A text is taught once** (confirmed 2026-12-10): no ayah or hadith is taught on two days or in two places; a later mention points back to it.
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

**Session 3 is under way** (started on the evening of 2026-12-08). Its record, with what waits for his answer, is **`docs/session-3-report.md`**. Read it before anything else.

- **The move is finished.** The project lives in `C:\Claude Projects\Muslim By Nature\Tazakka`; the old folder `iPray` was deleted after a restart. A session on this project is started with "This computer" and the folder `Tazakka`, the Worktree box unticked. In the Code sidebar a section named **Tazakka** holds the sessions of this project: the folder heading had gone back to "iPray" because the first session's folder no longer exists. File new Tazakka sessions into that section if he asks.
- **The old name** is gone from `.claude/launch.json` (servers `tazakka-dev`, `tazakka-preview`) and from what looks ahead in `docs/planning/`; `00` says at its top that iPray in those files means Tazakka. His plan is still read from `..\iPray Initial Plan and Content Skeleton\`; that folder and `Logo/iPray Logo.png` keep their names. The git remote `ipray-1447` can go when he deletes that repository.
- **Git.** On his word of 2026-12-10 ("Make these edits then commit, push, deploy"), Session 3's work up to his decisions of that day was committed, pushed and deployed to tazakka.web.app. Anything after that waits for a new go.
- **The texts of each day, as they stand** (`07` §13, the report §4–§6): each day's Foundations step names the texts it rests on; what he chose is placed (39:53 on Day 1 and 10:9 on Day 3 from Tanzil; the hadith of Days 4, 5, 9, 10 by reference); every freed slot holds a proposal (`ayahProposed`, `hadithProposed` in `app/src/content/days/common.ts`). A proposed ayah is a Quran block with `proposed` set: framed as a proposal, shown only in the "still to come" view, counted as a gap by `check-content`. When he chooses, turn it into `ayahChosen` / `hadithChosen`, or replace it.
- **His mentoring notes** (`D:\…\KG Samsung Notes Curriculum\`) are handwritten pages with no text layer: render a page with PyMuPDF and read the picture. Check there before calling a text "his": Session 1's `03` sometimes names a reference beside his title that his page does not have (the hadith of Jibril under notes 1; 71:10 under notes 6).
- The dev server: `cd app; npm run dev`, port 5183.

**The state of things**

- **The name**: Tazakka (تزكى). "I no longer want iPray. I like Tazakka from the ayat in Surah Al Aala قد أفلح من تزكى." The motto is Al-Aala 87:14–17 with its translation, which he approved. It stays until tapped the first time the app is opened, then about two seconds ("Fine for the motto for now. I can change later").
- **GitHub**: `Tazakka`, public, on his account, is `origin`. The old `iPray-1447` (remote `ipray-1447`) holds the first commit only; he "might delete" it.
- **Firebase**: project `muslimbynature` (free plan, Hosting only). **The app is at `tazakka.web.app`** (site `tazakka`; the deploy target `app` is bound to it): `firebase deploy --only hosting:app`, only on his go. `muslimbynature.web.app` is the project's default site and holds nothing. The site `ipray1447` was made by a slip of his and deleted on his word the same day. The name `ipray` is reserved by someone else's project. In the console a site is under Hosting, not among the project's apps.
- **The custom address is to be `tazakka.muslimbynature.org`, and he has postponed it** ("I will postpone the tazakka.muslimbynature.org for now"). Connecting it is his: "Add custom domain" on the site in the console, then the record at Namecheap (`docs/review/04-still-open.md`). When it works, learners are given that address only.
- **The name in the stores**, when the app is wrapped: he will "likely call it Tazakka 1447: New Muslim Foundations", because another app is called Tazakka. Nothing changes now. Both stores stop a name at 30 characters; that one has 36.

**How it got here**

- **Session 1 (2026-12-07): planning.** Read the plan and the 12 notes files; wrote `docs/planning/`. The same day he answered the planning questions after reading `00`, `01` and `02`; the answers are in `07-decisions.md`. He has not yet reviewed `03`, `04`, `05` or `06`. The few points still open are in `07` §10.
- **Session 2 — app foundation (2026-12-07/08)**, then his five replies of 2026-12-08, which went well into Session 3's content. The record of each reply, with the facts looked up for him, is `docs/session-2-report.md` §9 to §13.
  - **The app** is in `app/` (React + TypeScript + Vite + `vite-plugin-pwa`, hash routes). See `app/README.md`.
  - **Screens**: the motto → first opening (welcome gap + Virtue of Salah · the gradual-teaching note, still to come · brother or sister · the install card, ported from IQRA) → Today (the door to the exact step left) · Path · Day (Back / Next, a progress bar, the place saved by day and step, later days previewed) · Pray (the row of stations, five prayer buttons) · Library (the complete Salah) · Glossary ("a ض" on every screen) · Settings.
  - **Content is data** in `app/src/content/`: typed blocks, each with a status (`kg` · `hint` · `gap` · `draft` · `published`). `kg` (his words) and `published` (reviewed and approved by him; it carries the day) show as lesson text; a `hint` or a `gap` shows as a "still to come" card; pictures, recordings and tools are labelled boxes. **A `draft` is shown by `npm run dev` only, marked as a draft, never by a built app.** Tag names and order are in `tags.ts`. Days 1–11 are loaded as written. Every change to his words is listed in `typoFixes.ts`: the nine typo fixes, five changes of wording he decided, and the fifteen spellings he settled.
  - **Run these after any change to content**: `npm run check-content` (every `kg` and `hint` string is in his `.docx` letter for letter after exactly the changes he decided; every piece that is not his word for word carries the day he approved it; no paragraph of the plan's Content section is unaccounted for; every line of the table has its Arabic, its transliteration and its translation) · `npm run build` · `npm run check-pwa` (installable; opens with the server off) · `npm run review` (writes `docs/review/` again). The Browser pane cannot register a service worker, so `check-pwa` drives a headless Chrome or Edge.
  - **Updates reaching the phone** (IQRA and Ashuddahuma both kept showing the old version after a deploy). `app/src/lib/update.ts` tells all of it. The page is read from the network first, three seconds at most, then the saved copy (`public/sw-page.js`). The app asks the server for its build at launch, on coming back to the front and every 15 minutes. It loads again only at launch, on coming back or at the next change of screen, never while the prayer is on the screen ("Never in the middle of a screen"). Settings shows the version as a date and an hour. **Run `npm run check-update` after any change to that file, to `sw-page.js` or to the service-worker settings in `vite.config.ts`** (about three minutes). **Never add recordings or pictures to the precache.** `firebase.json` carries the cache headers; they were checked on the live site.
  - **Quran text**: `npm run quran` fetches the ayat listed in `scripts/fetch-quran.mjs` from the Tanzil Uthmani text and cross-checks Quran.com; `quran.json` holds them verbatim; `src/lib/mushaf.ts` maps four marks for the KFGQPC font at display time only. The app's name in Arabic letters is read from it (the last word of 87:14), never typed.
  - **The Arabic of the azkar is never typed.** `python tools/make-azkar.py` (Ashuddahuma's method, the same code) cuts each phrase out of its hadith as printed at sunnah.com: `docs/sources/azkar.json` keeps the hadiths whole, `app/src/content/azkar.json` holds the phrases, and the app shows them by the id of the line.

**His decisions of 2026-12-08** (recorded in full in `07-decisions.md` §12)

- **A tashahhud that is only partly learned**: "The learner says the partly learned tashahhud until they learn the full version." A station holds one thing to say: the placeholder, once, until its first words are learned; from then on those words and nothing else.
- **"All azkar should show the Arabic text, the transliteration, the translation."** Done for all 35 lines of Days 1–11, the ayat included. He reviewed the table and approved it with changes.
- **The source of the azkar's Arabic**: "Ok to use sunnah.com as a source." He also agreed to the twelve words the script respells.
- **The translations of the ayat are Claude's wording, reviewed by him**, not a published translation: "Use the reviewed wording not Clear Quran. This app will only have a few Surahs of the Quran so it should be ok for me to review your translations." Every new ayah's translation is drafted and shown to him first.
- **الرحمن الرحيم is "the All-Merciful, the Bestower of mercy"**: "Make it a universal rule in our app." (The wording of the Bridges translation.)
- **Transliteration, one style.**
  - **The definite article is written with a hyphen, as a general rule** ("Write with a hyphen and make it a general rule for ال التعريف"): joined by a hyphen to the word before it and to its own word, as his plan already wrote "Ihdina-s-sirat-al-mustaqeem". So "Al-hamdulellah", "rabb-il-aalamin", "laka-l-hamd", "Al-Fatihah", "Al-Aala", "As-salamu alikom" ("Revert to As-salamu alikom per the rule"), and two terms of his own, "Takbeerat-ul-Ihram" and "Yawm-ul-Qiyama" ("Keep the two terms").
  - "wa" for "and" · "Ash-hadu" · doubled letters for a shadda ("rabbana, rabbi"; also "yawm-id-deen" and "wa-iyyaka": "Keep the two words") · "Takbeerat-" · the basmalah in its Day 11 form ("Bismillah-ir-Rahman-ir-Raheem") · the words of sujood "matching the zikr of rukoo" ("Subhan-a-rabbi-al-aala") · "balakum".
  - Kept as written: "alikom" ("too popular to change… the odd one out"), "alayka" and "alayna", "lellah", and the long "a" ("not a big deal").
- **The Qibla line of his plan "doesn't apply. We will build the Qibla compass in shaa Allah."**
- **After wudu**: the shorter wording of Sahih Muslim 234 (it ends "عبد الله ورسوله"), and his Day 11 sentence reworded as he approved. **Before wudu**: "bismillah, as in the hadith" (al-Nasa'i 78), not the whole basmalah.
- **The second half of the tashahhud**: al-Bukhari 3370 ("على إبراهيم وعلى آل إبراهيم" in both halves), the wording Ashuddahuma uses. Its short closing sentence comes after each long one: Day 7 teaches the first long sentence and the short one, Day 8 the second.
- **The sitting between the two sujood**: "Rabb-i-ghfir lee", on Day 9, shown once ("can stay once"), though the hadith says it twice.
- **Ameen**: "Show it after Fatiha, not as an ayah. Mention it is Sunnah to say Ameen after the Surah ends. Make it clear it's not an ayah when you design this." Its card stands apart, labelled, with his own sentence of p.16 under it.
- **The glossary** (55 words) and **the three notes written up** (Azan and Iqama, the local Masjid, the sujood tip): reviewed and approved, the glossary with four edits of his.
- **Everything he approved is in the app.** `docs/review/` is a reading copy of it (written by `npm run review`; never edit it by hand): `01` the table, the changes his review made and the motto, `02` the glossary, `03` the three notes, `04` what waits for him. `docs/review/drafts.json` is the record of his review. There is no draft in the app now.

**Waiting on Kareem**: **his answers to the five questions of `docs/session-3-report.md` §6** (Days 6, 7 and 11 as read under his rule of 2026-12-10; the proposals of §5; the character titles and the order of Foundations for Days 12–28) · whether the repository `iPray-1447` is deleted · `tazakka.muslimbynature.org`, which he has postponed · later, whether a Firebase web app is registered for Tazakka (it would show among the project's apps; sign-in will need it anyway).

**Reminders for Kareem** (he asked for each):

- Review `03`, `04`, `05` and `06`.
- Write the welcome and congratulations paragraphs for the New Muslim (before Day 1). They are his to write.
- When reminders are built (Session 6): move the Firebase project to the Blaze plan for the scheduled function.
- Before prayer-time settings are built (Session 6): show him the details.
- Before Quran memorization is built (Session 8): show him the details of hide and reveal.
- When everything else is done: speech recognition for Quran memorization.

**Now: Session 3 — content, first pass** (the roadmap is in `docs/planning/00-start-here.md`). Done already: the table of ayat and azkar, the glossary, the changes of wording that follow his rulings, three of his notes written up. Still to do, each as a draft for his review, nothing entering the app before he approves it:

- **With him: the order of the Foundations lessons, and the ayah and the hadith of each day.** Days 1–11: his choices of 2026-12-10 are placed, and the freed slots hold proposals (`docs/session-3-report.md` §5, five questions in §6). When he answers: pull the Arabic of each chosen hadith by script (sunnah.com, as `tools/make-azkar.py` does), draft the translation of every chosen text for his review, then place them. Days 12–28 come in Session 8.
- **His notes that are still "still to come" cards** (`npm run check-content` counts them by day: 11 on Day 1, then 1 to 4 a day): the five Salah, aloud and quietly, the number of rakaa, the caption of each station, the takbeer between positions, the exemption, the ayat of Al-Fatihah and the meaning of "ayah", the two parts of the tashahhud and its sentences, the line that says where new words take a placeholder's place, the gradual-teaching note of the first opening.
- **Sources for each assignment**: the ayah or hadith it comes from, with its text and grading (`06-source-checks.md` has what Session 1 verified).
- **The segments of each ayah and zikr** for the recordings, as his plan asks (Session 4 builds the audio; the list of segments is content).
