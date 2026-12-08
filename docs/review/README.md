# For Kareem's review

You reviewed the first three documents on 8 December 2026. Your changes are made, and what you approved is **in the app**. The documents are now a reading copy of it, with a list of every change your review made. The fourth is the one that waits for you.

| Document | What it holds | Where it stands |
|---|---|---|
| [01-ayat-and-azkar.md](01-ayat-and-azkar.md) | The table of 35 ayat and azkar of Days 1 to 11: Arabic, transliteration, translation, and where the Arabic is from. Then the 22 changes your review made, each with your words, and the motto with its translation. | Approved, in the app |
| [02-glossary.md](02-glossary.md) | The 55 words of the glossary and their meanings, and your edits. | Approved, in the app |
| [03-three-lines.md](03-three-lines.md) | Azan and Iqama, the local Masjid, the sujood tip: as they now read in the app. | Approved, in the app |
| [04-still-open.md](04-still-open.md) | Three spellings after your rule for the article. How long the motto stays. The two steps for tazakka.muslimbynature.org. The site ipray1447.web.app. The name in the stores. | **Waits for you** |

## How to answer

Give the number of a point and your answer, or the number of a line and what to change. Nothing that is a draft shows in the app on the web: a draft shows only on the computer the app is built on, marked as a draft.

## How these documents are made

They are written by a script, `npm run review` (in `app/`), from the app's content. Do not edit them by hand: tell Claude what to change, and the change is made in the content or in `drafts.json`, then the documents are written again.

- What you approved lives in `app/src/content/` (the table in `phrases.ts`, the glossary in `glossary.ts`, the notes in the days). Every piece that is not yours word for word carries the day you approved it.
- `drafts.json` holds what the app does not: where each line is said, what each line was when you reviewed it, your words for each change, and what is still open.
- The Arabic of the azkar is never typed. `python tools/make-azkar.py` copies each hadith as printed at sunnah.com into `docs/sources/azkar.json` and cuts the phrases out of it into `app/src/content/azkar.json`. You approved this source and its twelve respelled words on 8 December.
- The Arabic of the ayat is the Tanzil text, fetched by `npm run quran` and checked against Quran.com.
