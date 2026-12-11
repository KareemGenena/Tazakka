# Tazakka — planning: start here

This page says what the plan is, where each part is written, what you decided, what is still open, and what the sessions are.

**The name.** Until 2026-12-08 the app was called iPray. That day you renamed it Tazakka (تزكى), from Al-Aala 87:14 (`07` §12). These files were written before the rename: where they say iPray they mean Tazakka, and the address is `tazakka.muslimbynature.org` (postponed by you; the app is at `tazakka.web.app` meanwhile). Where the old name is part of the record (the name check, the wireframes of Session 1), it is left as it was.

**Where things stand (2026-12-08, evening).** Session 1 wrote the plan; you answered its questions (`07` §1–§11). Session 2 built the app foundation and, with your replies of 8 December, the table of ayat and azkar, the glossary and three of your notes (`07` §12). Session 3, content, has started. You have not yet reviewed `03`, `04`, `05` or `06`.

## What Session 1 did

Read your whole plan and content skeleton (20 pages) and all twelve mentoring-notes files (1–10, 12, 13). Looked at how IQRA 1447 and Ashuddahuma are built so iPray can reuse what you already have. Wrote the plan. Then had it checked by independent reviewers against your plan, your notes and the hadith sources, and corrected what they found.

**No content has been drafted and no picture made.** Your Logo folder is untouched.

| File | What it holds |
|---|---|
| `07-decisions.md` | **Your answers of 2026-12-07.** It overrides the other files wherever they differ. Its section 10 lists what is still open. |
| `01-app-structure.md` | How progress works, what each screen and each day looks like, the technical plan |
| `wireframes.html` | A picture of the four main screens (structure only, not the final design) |
| `02-content-map.md` | Your Days 1–11 placed part by part; which day fills which part of the prayer; the phrase list; the glossary words; your rulings on the small checks |
| `03-mentoring-topics.md` | Every title in your notes with a suggested outline, and where it could fall now that Foundations runs from Day 1 |
| `04-graphics-plan.md` | The Recraft plan: the look, the list of pictures, the posture checklist, the method, the budget for two sets |
| `05-requirements.md` | Every instruction in your plan, one line each, with where it is handled |
| `06-source-checks.md` | The hadith and ayah references verified in Session 1, with numbers and gradings |
| `../../CLAUDE.md` | The project rules every session loads — first among them, no content without your review |

## The plan in brief, as it now stands

1. **The app is built around "Your Salah grows".** Every station starts as a placeholder slot and fills with its real words day by day. That is the progress display, the practice tool, and your "say where each phrase replaces the placeholder" rule, all in one. *Agreed.*
2. **A guided path with nothing hidden, at the learner's own pace.** A day opens when the one before it is completed; any later day can be previewed; the complete Salah is always in the Library. An app day is not a calendar day, and each day shows a progress bar. *Your decision.*
3. **One day = a run of tagged steps with Back / Next:** Recap · Ayah · Foundations · Salah · Pray · Hadith · New words · Assignment. The app opens on a home screen whose main card is the door to the exact step to resume. *The door is agreed. The tag names and their order are my proposal after your comments (`07` §2).*
4. **Thirty days is the target.** Days 1–11 carry your Salah skeleton. Foundations runs from Day 1 and takes its topics from your mentoring notes, with the pillars of Islam and of iman first. *Your decision; a first placement is in `03`.*
5. **Each phrase is recorded twice, not seven times.** A slow teaching take and a natural take, in your voice; drill segments are cut from the teaching take. A whole surah is played in al-Minshawi's recitation. *Agreed.*
6. **The lesson teaches the idea; the tool removes the guessing.** The lesson explains 2, 3 and 4 rakaat with the free model; Pray has the five prayer buttons. *Agreed.*
7. **"Aloud" and "quietly".** Which prayers are which stays on Day 1. The detail that it applies only to the Fatihah and surah of the first two rakaat goes on Day 10, with a one-line reminder on Day 9. *Agreed.*
8. **Day 1 in your order**, with tayammum, wiping over socks, wiping over the hijab and the concessions for illness behind cards named "Special Circumstances". *Your decision.*
9. **The IQRA 1447 stack** (React, TypeScript, Vite, Firebase) as the site `tazakka` of the Firebase project `muslimbynature`, at tazakka.web.app now and tazakka.muslimbynature.org later, linked from The Straight Path by a plain card. *Agreed.*
10. **Review inside the app and in Word files.** Drafts appear in a "waiting for your review" list and in their real place in the lesson; you edit and publish. *Agreed: both.*
11. **Graphics: the man of your logo, with a beard, in the same tile, in every station** — after a three-way style trial. Two sets, brother and sister; the learner chooses at the start. *Your decision. Two sets need more credits than you have today: see `04` §4.*

## Your answers, question by question

The full record, in your words, is `07-decisions.md`. This is the index.

| Q | Subject | Your answer |
|---|---|---|
| 1 | Length | Thirty as the target; the final length is to be seen. Foundations from Day 1, not after Day 11. |
| 2 | Day 1 | One Day 1. Extras behind "Special Circumstances". Wudu before the stations. Attire on Day 1. Your order is in `07` §3. |
| 3 | Minutes | About 30 a day. (Day 6's three sentences were not answered; they stay together for now.) |
| 4 | Pace | Self-paced. No link to calendar days. A progress bar for each day. |
| 5 | Steps, the door, the hadith as source | Yes to all three; but each assignment gets its own source where possible. |
| 6 | The stations | All as recommended, and the word *sujood* may be used on Day 1. Prayer-time settings: agreed, with the details to be shown to you first. |
| 7 | Aloud and quietly | As recommended. |
| 8 | The two gaps | The takbeer when moving: Day 1. Words for the sitting between the two sujood: Day 9. |
| 9 | Standing on Days 2–4 | The ayat learned so far. |
| 10 | Tawarruk | Day 8, mainly by the picture. Your description is in `07` §4. |
| 11 | Sister set | Make both sets; the learner chooses at the start. |
| 12 | Recordings | Yes: two takes per phrase. |
| 13 | Voices | Al-Minshawi for a whole surah. You for single ayat (slow and natural) and for the Ayah and Hadith of the day. |
| 14 | Transliteration | One style: yours, from the plan's examples. |
| 15 | Typos; "Explain that…" lines | Yes to both. |
| 16 | p.20 | At most one ayah and one hadith a day. Only Day 2 is assigned. I propose the rest; you edit. |
| 17 | Missing topics | There is no file 11. Jumu'ah, fasting, the five pillars and the meaning of the shahada are all wanted. |
| 18 | The small checks | Your ruling on each is in `02` §6. |
| 19 | Stack and domain | Yes. The domain is at Namecheap. |
| 20 | Review | Both: in the app and in Word. |
| 21 | Questions from the notes | Skip "Seerah 1–3". «تحقق» is a note to yourself. Nothing follows "Stopped here". Never mind the PDF. |
| 22 | The figure | With a beard. Style trial first. |
| 23 | Glossary | Yes: the meaning inline the first time, on a tap afterwards. |

## Still open

Small points your answers leave. None holds up the build. Details are in `07` §10.

1. The tag names and their order, and where Recap sits.
2. The chime: in or out.
3. 39:53: assigned to Day 1, as p.20 reads, or a candidate.
4. Day 6's three tashahhud sentences: keep them together?
5. Where the notes titles that are not aqeeda go (`03` §1).
6. The source of the returned-goods story.

Answered on 2026-12-08 (`07` §12): the motto splash, and the two narrations (after wudu, and the second half of the tashahhud).

## Reminders you asked for

- Review `03`, `04`, `05` and `06`.
- Write the welcome and congratulations paragraphs for the New Muslim.
- Session 6: the Firebase Blaze plan for reminders, and the prayer-time settings in detail before they are built.
- Session 8: hide-and-reveal memorization in detail before it is built.
- After everything else: speech recognition for Quran memorization.

## Checked in Session 1

Four independent reviewers went through the finished documents. Their findings were applied; the references are in `06-source-checks.md`.

- **Against your plan** — no instruction of yours was lost. Corrected: I had moved the whole aloud/quiet topic off Day 1 when you asked for only one detail to move; attire is on Day 1 as p.12 says; several of your "Explain that…" lines had been tagged as finished text.
- **Against your notes** — every title in the twelve files is placed. Corrected: two Arabic lines misquoted by a word; six of your points on the Prophet's characteristics ﷺ that I had dropped; a few sub-points under Hajj and notes 6 and 9.
- **Against the hadith sources** (Shamela) — every reference used in these documents was confirmed. The results that mattered, and what you decided:
  1. **The second half of the tashahhud**, as written on Days 7–8, matches no single narration in Bukhari or Muslim. *You chose the narration in Bukhari.*
  2. **Two hadith in your notes have disputed gradings.** "Whoever holds fast to istighfar…": *you accept it.* "Tie it and rely on Allah": still to be shown to you before it is used.
  3. **Tayammum** includes wiping the hands: *accepted.* The words after wudu: *the wording of Sahih Muslim.* The reply to a sneezer: *you keep* yarhamukum.
- **Not checked yet:** the narrations about the Prophet's characteristics ﷺ, the remaining hadith in the notes, and the Sources for each assignment. That is Session 3 work.

## The sessions ahead

Each ends with something you can open and judge. The order after Session 2 is flexible — say which matters most to you.

| # | Session | What happens | What you get |
|---|---|---|---|
| **2** | **App foundation** — done (`docs/session-2-report.md`) | Project set up. The app shell: first opening, Today, Path, Day with Back / Next and a progress bar, Pray, Library, Glossary, the install pop-up, progress saved on the device. Your skeleton for Days 1–11 loaded **exactly as you wrote it**, with a visible "still to come" card wherever there is a hint or a gap. Labelled boxes where pictures and audio will go. A check of the name. | The app running on this computer. It reaches your phone at a preview address once you give the go-ahead to deploy. |
| **3** | **Content, first pass** | With you: the order of the Foundations lessons, and the ayah and hadith proposed for each day. The master table of every ayah and zikr (exact Arabic from verified sources, transliteration, meaning, suggested segments). The glossary list with meanings. Drafts of your hint items for Days 1–5, including the note on gradual teaching. The wording changes that follow your rulings, each shown before and after. Sources for each assignment, with text and grading. | Word files for review, as you asked; everything marked draft until you approve it. |
| **4** | **Audio** | The intake page with its pending list; word timings with tap-to-correct; the Whole and Learn tabs; the segment builder; glossary playback; al-Minshawi's recitation for the whole surah. | You can record, and hear the drill work on real phrases. |
| **5** | **Graphics** | Style trial → your choice → the stations, wudu, attire and Qibla pictures, in a brother set and a sister set, each checked against the posture list and approved by you. | The pictures, in the app. |
| **6** | **Tools and accounts** | Prayer times and their settings (details shown to you first); the Qibla compass; reminders (push plus calendar, on the Blaze plan); optional sign-in and progress sync. | The practical tools working on a phone. |
| **7** | **Admin and review** | The admin page: the review list, add a text block, drag to reorder, draft / publish / unpublish, simple formatting, Word export. Content second pass: Days 6–11. | You can add, edit and publish text without a Claude session. |
| **8** | **Later days and Quran** | The days after Day 11 drafted topic by topic from your notes, with you. Quran memorization for the short surahs, by hide and reveal (details shown to you first). | The rest of the course, in review. |
| **9** | **Launch** | Testing on phones, offline use, speed, accessibility; the domain; the card on The Straight Path; the plan for the app stores. | Tazakka live at tazakka.muslimbynature.org, in shaa Allah. |
| later | Speech recognition | Following the learner's recitation, as Tarteel does. Its own project, after everything else. | — |
