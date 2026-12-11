# 01 — App structure: how progress and each day will look and work

Status: written in Session 1 (2026-12-07) and updated the same day with your answers (`07-decisions.md`). **Decided** marks what you have settled. **Proposal** marks what still awaits your word. A picture of the screens: open `wireframes.html` in this folder.

---

## 1. The one idea the whole app is built around — Decided

**"Your Salah grows."** On Day 1 the learner can already pray: the movements, plus three phrases — *Allahu akbar*, the placeholder *Al-hamdulillah*, and the tasleem. Every station that still holds the placeholder is drawn as an open slot. Each day a slot is filled with its real words.

That gives three things for free:

- **Progress the learner can feel.** Not "you finished 4 of 30 lessons" but "your ruku, your rising and your sujood now have their real words."
- **Your rule that every new phrase says which placeholder it replaces.** The app shows the slot being filled; nobody has to remember to write it.
- **A practice tool that is always exactly at the learner's level.** "Pray" walks through a prayer using the real words where they are learned and the placeholder (marked *for now*) where they are not.

---

## 2. The screens

| Screen | What it is for |
|---|---|
| **Today** (home) | Opens every time. One large card — the *door* of the step the learner is about to start or continue ("Day 3 · Salah · step 2 of 6"). One tap to enter. Under it: the "Your Salah" strip, the next prayer time, and the path. |
| **Path** | Every day of the course in order, as a simple vertical trail. Done days are ticked, the current one is highlighted, later ones are visible and can be previewed. |
| **Day** | One day's lesson, shown one step at a time with **Back / Next** and a progress bar. |
| **Pray** | The prayer as a strip of stations showing which words are learned and which are still the placeholder, and the step-by-step prayer for Fajr / Dhuhr / Asr / Maghrib / Isha. |
| **Library** | Everything, open at any time: the complete Salah with all its final words, wudu, the phrases learned so far, the Foundations lessons, the ayat and hadith seen so far, Qibla, prayer times, Quran memorization. |
| **Glossary** | Reached from the **a ض** button in the header of every screen. |
| **Settings** | Reminder time, prayer-time settings, sign-in, brother or sister figure, text size. |

Bottom bar: **Today · Path · Pray · Library**. The header always carries the logo (tap = Today) and the **a ض** glossary button.

### First opening — Decided, except where marked

1. **The motto.** The name and the hadith «صلوا كما رأيتموني أصلي» show for about a second when the app is opened, before the app itself appears. *My reading: on every launch. To confirm.*
2. **Welcome.** Your congratulations and welcome to the New Muslim (a paragraph or two, still to be written by you), then the Virtue of Salah text.
3. **How Tazakka teaches.** A clear note that the app teaches gradually and leaves pieces out of the early days on purpose, with an example. Your example: wiping over socks is taught as one day, and the traveller's three days come later. To be drafted for your review.
4. **Your figure.** The learner chooses a brother or a sister figure. It can be changed in Settings.
5. **Install.** The "add to your home screen" pop-up, as in IQRA 1447.

---

## 3. Progress: guided, self-paced, nothing hidden — Decided

- **The path is sequential.** Finishing every step of a day (the last *Next*) completes it and opens the next day.
- **The pace is the learner's own.** An app day is not a calendar day. Some will take two app days in one calendar day; some will take one app day over several. Nothing waits for tomorrow, and nothing counts days missed.
- **Each day shows a progress bar**, so the learner knows how much is left. A day is planned to take about 30 minutes.
- **Nothing is hidden.** Every day shows its title and a one-line list of what it holds. Tapping a later day asks: "You are on Day 3. Preview Day 7?" Preview shows the full lesson and plays audio, but does not count as progress. A thin bar offers "Back to my day".
- **The Library is never locked.** The complete Salah is there from the first minute — it is also what the app shows at the very start ("this is where you are heading").
- **What is saved:** the day, the step inside the day (every *Next*), which phrases are marked learned, the figure chosen, and the reminder time. Saved on the device at once; synced to an account if the learner signs in (section 9).
- **Opening the app:** lands on Today, with the door card showing the exact step to resume — one tap and the learner is back in.

---

## 4. Anatomy of a day

A day is an ordered list of **steps**; each step is one screen with *Next*. Every step carries a **tag**. A step may scroll if it must, but the aim is one idea per screen.

**Decided by you:** content is tagged; it is "Pray", not "Pray it"; a day does not open with memorizing; Foundations is its own tag and runs from Day 1; Recap looks only at the day before and never asks about an assignment; there is no "I will do it" button; "New words" is the day's small glossary near the end, not the name for learning Al-Fatihah or the azkar.

**Proposal:** the tag "Salah" and the order below (`07` §2). Both are kept as data in the app, so a change is a small edit.

| Order | Tag | What is in it | Present on |
|---|---|---|---|
| 1 | **Recap** | One screen: what was learned the day before, played through once. No questions. | Day 2 onward |
| 2 | **Ayah** | The Ayah of the day: Quran text (Uthmanic Hafs), your voice, meaning, one or two common words. | Most days |
| 3 | **Foundations** | One lesson of foundational knowledge, usually drawn from the day's ayah or hadith. A diagram where it helps. | Every day |
| 4 | **Salah** | Everything about the prayer that day. Its new words: the station picture, Arabic, transliteration, meaning, play button, **Whole / Learn** tabs, and the slot they fill. Its practical part: wudu, attire, cleanliness, ghusl, serenity, the surah after Al-Fatihah… | Every day |
| 5 | **Pray** | A prayer walked through with what the learner knows *today*. Also always available from the Pray screen. | Every day |
| 6 | **Hadith** | The Hadith of the day: Arabic (Naskh), your voice, meaning, source, common words. | Most days |
| 7 | **New words** | The day's small glossary: the Arabic-origin words met today, each with its meaning and your recording. | Days that introduce words |
| 8 | **Assignment** | Today's deed, your explanation, and **Sources**. | Every day |
| — | Day complete | What was added to your Salah today; a dignified closing line; the next day is open. | Every day |

Rules that go with the table:

- **A tag is a kind of step.** A day can have several steps with the same tag; Day 1 has many Salah steps.
- **A text is taught once** (proposal). When the Foundations lesson rests on an ayah or a hadith, that text is the day's Ayah or Hadith. It comes just before the lesson, and the lesson points back to it instead of quoting it again. When the lesson rests on the hadith, the Hadith and the Ayah swap places.
- **Not every day has both an ayah and a hadith.**
- **Each assignment has its own source where one can be found.** The Hadith of the day serves as the source only as a fallback.
- **Recap could instead sit just before the Salah step**, so the day opens directly on the ayah. Your call.

Day 1 is a special case: it follows the order you gave (`02`, Day 1).

### Content blocks (the technical side)

Each step is made of typed **blocks**, so the same content can be reordered, drafted, published or hidden one block at a time:

`heading` · `text` (bold, italic, underline, lists, glossary terms) · `phrase` (points to the master phrase table) · `station` (figure + caption) · `steps` (numbered list with pictures, e.g. wudu) · `tip` · `card` (closed until tapped, e.g. "Special Circumstances") · `quran` (surah:ayah, text pulled by script) · `hadith` (text + source + grade) · `assignment` · `sources` · `tool` (prayer times, Qibla, reminder, app-store link) · `figure`.

Every block carries a **status**: `kg` (your words, as written) · `hint` (your note of what to write) · `gap` (missing) · `draft` (drafted for your review) · `suggested` (my idea, awaiting your yes) · `published`.

- In the build you review, `kg` blocks show as lesson text, and every `hint`, `gap`, `draft` and `suggested` block shows as a marked card. That is what lets you *see the gaps* in the running app, which is why you wanted the skeleton up early.
- Learners will see only `published` blocks.

---

## 5. Learning a phrase: the Whole tab and the Learn tab — Decided

Your two tabs — a "whole surah" tab and a "learning" tab — following the Ashuddahuma Fatihah idea:

- **Whole** — the whole phrase (or whole surah / whole tashahhud): Arabic, transliteration, meaning, play. As the recording plays, each word turns from soft grey to full ink and stays inked — the Ashuddahuma story style, no highlight box. Word by word, not letter by letter.
- **Learn** — the phrase broken into your drill segments, one rung at a time — a **build-up ladder**:
  - The full phrase stays on screen in soft grey; only the current segment is in ink.
  - Small dots show the rung (3 of 7). Buttons: **Hear it** · **Repeat ×3** · **Next**.
  - **Echo mode:** after each play there is a silent gap of the same length with a quiet "your turn" mark, so the learner says it aloud before the next play.
  - The last rung is the whole phrase. "I've got it" marks the phrase learned (the learner's own word — no test).
  - Short phrases of one or two words skip the ladder.

### Whose voice

- **A whole surah:** al-Minshawi's recitation, as in Ashuddahuma.
- **A single ayah:** your voice, in a slow take and a natural take.
- **The azkar, the Ayah of the day and the Hadith of the day:** your voice.

### Recordings: two takes per phrase, not one per segment

Recording every segment separately would mean about 35 phrases × 6–7 segments, well over 200 takes, plus the glossary. Instead:

1. **Two takes per phrase:** one *teaching take* (slow, each word clear) and one *natural take*.
2. **Mark where each word starts** in the teaching take. The app needs these word timings anyway for the ink highlighting; Ashuddahuma already finds them automatically and lets you correct them by tapping.
3. **Every drill segment is then a slice of the teaching take.** No extra recording. "Al-hamdu", "Al-hamdu lillahi", "rabbil-'alamin" are all cut from the one take, and the words keep the vowels they have in the full phrase, which is what the learner must end up saying.
4. **If a slice sounds clipped,** one button on that rung asks you for a separate recording of just that segment. You record extra only where it matters.

That is roughly 70 takes instead of 200+, and the drill can be reshaped later without re-recording.

### The segment builder (the "new engine" you asked for)

For every phrase longer than two words, the admin page shows the words as chips and proposes a ladder. You adjust it by tapping the first and last word of each rung, drag rungs to reorder, set repeats, save. Three starting patterns, one tap each:

- **Build-up** — your *Al-hamdu › Al-hamdu lillahi › rabbi › 'alamin › rabbil-'alamin › …* pattern.
- **From the end** — last word, last two words, last three… (the learner always finishes on familiar ground; good for long phrases like the tashahhud).
- **Halves, then whole.**

---

## 6. Arabic words: the glossary engine — Decided

- In the content, an Arabic-origin word is wrapped in square brackets, as you already do in the skeleton: `[tahara]`, `[ghusl]`, `[Sirat]`.
- In the app it shows in green. **Tap** opens a small card: the word in Arabic, its meaning, a play button for your recording. (Touch screens have no hover, so tap does both jobs; on a computer, hover shows the meaning and click plays.)
- **The first time** a word appears in the course, its meaning is also written inline after it; after that it shows only on a tap. The app works out "first time" from the order of the days, so moving a lesson never leaves a word unexplained.
- **The day's New words step** gathers the words first met that day into a small glossary near the end of the day.
- **Catching new words later:** a check that runs on every content change lists (a) bracketed words with no glossary entry, (b) entries with no recording, and (c) likely Arabic words that are *not* bracketed. That list feeds the audio intake's pending list, so new words turn up for recording by themselves.
- The **a ض** button opens the full glossary: searchable, alphabetical, each word playable.
- First list of terms captured from the skeleton: `02-content-map.md`, section 5. The full list with meanings comes as a Word file for you to review and record from, as you asked (Session 3).

---

## 7. Your branching decisions in the Stations section — Decided

| Your question | What you decided |
|---|---|
| **Eyes on the place of sujood — but sujood is not introduced yet. Postpone?** | Keep it on Day 1 and use the word *sujood*. Day 1 opens with the whole prayer, so the learner has already seen it. The *why* (focus, khushoo') comes on Day 9 with serenity. |
| **"This is one rakaa", then the second rakaa — walk it quickly or show it in a line?** | First rakaa: one full card per station. Then a card: "That was one rakaa." Then the second rakaa as a **filmstrip** — all the stations small, in one line, lighting up in order, each tappable. The filmstrip is then reused everywhere a rakaa repeats and in Pray. |
| **Third / fourth rakaa: free model, or five buttons for the five prayers?** | **Both, in two places.** The *lesson* teaches the concept with the free model: "2 rakaat — finish here. 3 — stand for one more. 4 — stand for two more," with one picture of the three tracks. The *tool* (Pray) has the five buttons and lays out the exact prayer, preselecting the current prayer by the clock. |
| **Tashahhud: two views side by side** | From behind for the feet (iftirash), from the front side for the hands (right index pointing, left hand open on the thigh). |
| **Tawarruk** | Its own picture, on Day 8. Taught mainly by the picture: "left foot out underneath the right shin, right foot up against toes which are pointing towards Qibla." |
| **Aloud vs. silent — a better word than "in person", and where the advanced detail goes** | Words: **"aloud"** and **"quietly"**. "Quietly" is explained once as *moving your lips so that only you can hear*. Day 1 keeps what you wrote: each prayer's description says whether it is recited aloud or quietly. The detail that this applies only to the Fatihah and surah of the first two rakaat goes on **Day 10**. A one-line reminder on **Day 9** prepares the learner for what he will hear at the masjid. |
| **The takbeer when moving, and the words of the sitting between the two sujood** | The takbeer when moving from one position to the next: Day 1. The words of the sitting between the two sujood: Day 9. |
| **Standing on Days 2–4** | The learner recites the ayat of Al-Fatihah learned so far. |
| **Prayer-time settings — when?** | Agreed in principle; you want the details first. They are in section 11, "Prayer times". |

---

## 8. Encouragement for adults — Decided

No confetti, no bouncing, no streak that "breaks".

- **The filling Salah strip is the reward.** It is real: the learner is closer to praying completely.
- **Quiet craft:** a tick that draws itself, a soft fade, a light vibration on phones.
- **A chime is not a setting.** It is either in the app or not, and if it is in, it is used sparingly. *Which of the two is still open.*
- **Words that carry weight:** the closing line of each day in your voice and wording — a short reminder from an ayah or hadith rather than "Great job!".
- **Milestones, few and meaningful:** "You can now recite all of Al-Fatihah." "Your tashahhud is complete." "Your whole prayer is in its real words." Suggestion: a short recorded message from you at these three or four points.
- **Kind wording after a gap:** "Welcome back. You were on Day 6." Count *days completed*, never days missed.
- **Nothing that presumes the learner's circumstances.** The app does not ask whether an assignment was done.
- **Later, optional:** a private five-prayers checklist for each day. For this audience, establishing the five prayers is the real goal.

---

## 9. Sign-in without a wall

- The app works fully **without signing in**. Progress is saved on the device from the first tap.
- After Day 1 is completed — when the learner has something worth keeping — one calm offer: "Save your progress so it follows you to a new phone." Email link or Google; "Not now" closes it and it does not nag. Always available in Settings.
- Signing in merges device progress into the account; nothing is lost.

---

## 10. Reminders: what a PWA can really do

The reminder is a daily nudge at the time the learner chose. It does not open or close days: the course is self-paced.

- **Android and desktop Chrome/Edge:** push notifications work once the learner allows them. Good.
- **iPhone/iPad:** push works only after the app is added to the Home Screen (iOS 16.4+), and permission must be asked from a tap. Workable, with a short "Add to Home Screen" guide — the install pop-up on first open (as in IQRA 1447) carries it.
- **A web app cannot schedule a notification by itself.** A small server job must send it at each learner's chosen time. On your Firebase setup: Cloud Messaging plus one scheduled function. That needs the **Blaze plan**, which you said you will use — it is on the reminders list for Session 6.
- **Delivery is never guaranteed** (battery savers, cleared permissions). So add a second, dependable route: "Add to my calendar" — a repeating calendar event at the chosen time that opens the app. It works on every phone with no permission.
- The Day 1 assignment button ("set a daily reminder") opens a small sheet: pick a time → turn on notifications *and/or* add to calendar.
- The message names where the learner is: "Day 5 is waiting for you."
- When the app is later wrapped for the stores, reminders become fully reliable local notifications.

---

## 11. Technical plan

### Stack — Decided: the IQRA 1447 stack

| | |
|---|---|
| App | React + TypeScript + Vite, PWA via `vite-plugin-pwa` |
| Hosting | Firebase Hosting: the site `tazakka` in the project `muslimbynature`, at `tazakka.web.app`; the custom domain `tazakka.muslimbynature.org` is postponed by you |
| Accounts | Firebase Auth (optional sign-in; you as admin) |
| Data | Content as JSON files in the repo to start; Firestore for progress sync, publish state and, later, admin edits |
| Reminders | Firebase Cloud Messaging + one scheduled Cloud Function (Blaze plan) |

Why: you already run it; the pieces you want to replicate (audio intake, word timings and tap-to-correct, admin publish switches, the Continue card, the install prompt) exist there or in Ashuddahuma and can be carried over.

### Linking the two sites cleanly

Keep Tazakka a fully separate app: its own repo, Hosting site and domain. On thestraightpath.org's New Muslim Resources page, add a plain card linking to `https://tazakka.muslimbynature.org`. In Tazakka's About page, link back. No iframe or embedding — that would break installation and saved progress.

**The domain.** `muslimbynature.org` is registered at Namecheap. IQRA's notes record how `iqra.muslimbynature.org` was connected: the domain was added to the Firebase Hosting site in the console, a CNAME record for `iqra` was added at Namecheap pointing to that site, and Firebase issued the certificate. Tazakka needs the same with `tazakka` (`docs/review/04-still-open.md`). You do the console and Namecheap steps; I give you the exact values at launch.

### Content: where it lives and how you review it

- **To start (Session 2):** the days, the master phrase table, the glossary, the ayat and the hadith are data files in the repo. Simple, visible, versioned in Git, and enough to put your skeleton on screen.
- **Review in the app and in Word — Decided: both.** The admin page shows a **"Waiting for your review"** list (like the audio pending list) and each draft in its real place in the lesson. You edit the wording, then Publish. Word files of the content, the glossary and the master table are produced for reading away from the screen.
- **Admin page** (a later session): add a new text block as a draft; reorder blocks by dragging; draft / publish / unpublish; headings, body, bold, italic, underline. Pictures, phrases and tools stay with Claude Code sessions, as you suggested. When the admin page arrives, the content store moves to Firestore so publishing is instant, with a script that mirrors it back into the repo for history and for Claude Code sessions.

### Audio intake

Combine the two systems you liked: IQRA's organization (a slot per row of a table, correctly named files written into the right folder) and Ashuddahuma's **pending list** (everything not yet recorded, at a glance). For Tazakka the "table" is the master phrase table plus the glossary; the pending list groups by: phrases — teaching take, phrases — natural take, extra segment takes, glossary words, the Ayah and Hadith of each day, milestone messages. After a phrase is recorded, the next screen is its word timing check and its segment ladder.

### Prayer times — Proposal, in the detail you asked for

To be shown to you again before it is built (Session 6).

- **Where the times come from.** They are calculated on the phone from its location with the open-source `adhan` library. No outside service, nothing sent anywhere, and it works offline.
- **Day 1.** The times simply appear, with a default calculation method chosen from the learner's region (for North America, the ISNA method) and the standard Asr. No settings are mentioned.
- **A later day.** A Salah step, "Why do apps show different times?", explains in plain words that Fajr and Isha depend on which calculation method is used and that Asr has two opinions. Its advice: match your local masjid. It then opens Settings.
- **Settings.** Calculation method; Asr (standard or Hanafi); the rule for far-northern places in summer; a city chosen by hand; and a few minutes' adjustment per prayer to match the masjid's printed timetable.
- **Azan times only.** The lesson explains that Iqama times are set by each masjid.

### Qibla

Direction calculated from location. A compass arrow where the phone has a compass (iPhone asks permission on a tap); otherwise a map line toward Makkah and the plain hint ("in the US, face north-east"). Compasses drift, so the screen says how to calibrate and never claims more precision than it has. Ashuddahuma's prayer and Qibla pages are teaching games for a child, not calculators, so both tools are new builds.

### Fonts

KFGQPC Uthmanic Hafs for Quran (file and licence already in the IQRA repo), Noto Naskh Arabic for azkar and hadith, a clean Latin face for English.

### Quran memorization ("copy Tarteel AI with the small suras") — Decided for now

Tarteel's core is speech recognition that follows the reciter and catches mistakes. The options were: (1) hide-and-reveal practice — words hidden until tapped, then self-check against the audio; (2) record-and-compare; (3) real recognition with an open Quran speech model.

You chose **option 1, hide and reveal**, for now, and want its details before it is built (Session 8). Speech recognition is its own later project, to be raised when everything else is done.

### The name

*Superseded: on 2026-12-08 you renamed the app Tazakka (`07` §12). For the stores you will "likely call it Tazakka 1447: New Muslim Foundations", which is 36 characters against the stores' 30. What follows is the view of Session 1, kept as the record.*

A preliminary view, to be checked properly before any store listing. On the web and inside the app I see no obstacle to **iPray · أصلي**. The stores are stricter: the title field is limited to 30 characters on both, and the App Store does not allow two apps with the same name, so "iPray" alone may not be available there. Your two fallbacks: **"iPray 1447"** fits the limit. **"iPray: Salah and Foundations for the New Muslim"** is about 47 characters — too long for a store title, but right as the full name on the web and as the subtitle and description in the stores. Session 2 makes a first check of the name.
