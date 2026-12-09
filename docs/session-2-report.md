# Session 2 — app foundation: report for Kareem

Written overnight, 2026-12-07 to 08. The app's first working version is built and your Days 1–11 are loaded into it exactly as you wrote them. **Nothing is committed, pushed or deployed, no account or project was created, and no content was drafted.**

**Updated on 8 December with your ten replies: section 9.** Sections 1 to 8 are as written overnight, except where a line says otherwise.

## 1. How to run it

```
cd app
npm install
npm run dev
```

Then open <http://localhost:5183>. To see it as a phone, narrow the browser window or use the browser's phone view. (It only runs on this computer for now; opening it on your phone needs the preview address in section 7.)

Three checks you can run yourself, all passing now:

| Command | What it proves |
|---|---|
| `npm run build` | The app compiles and builds |
| `npm run check-content` | Every line shown as yours (317 strings) is in your `.docx` letter for letter, and every paragraph of the plan's Content section is either shown or listed with the reason it is not |
| `npm run check-pwa` | In a real headless Chrome: the app is installable, and with the server switched off it still opens, shows a lesson step, and loads both Arabic fonts |
| `npm run check-update` | Added on 8 December. A deploy reaches the app at once: six builds are "deployed" one after another and the page is watched (section 9, point 1) |

## 2. What to look at first

1. **Open the app.** The motto shows for about a second (the logo, iPray · أصلي, the hadith). Then the first opening: Welcome (a "still to come" card for your welcome paragraphs, then your Virtue of Salah text) → how iPray teaches (still to come, quoting your example) → brother or sister → Today. On a phone the install card follows.
2. **Tap "Begin" on Day 1** and use Next. Your text is the plain lesson text. Every note of yours that is still to be written up is an amber "Still to come" card quoting you exactly, with the page of your plan. Every missing piece is an amber card that names it. Every picture, recording and tool is a striped box saying what belongs there. Blue notes are mine to you and are never lesson text.
3. **Path** (bottom bar): the eleven days, each with a line made only of your own headings and words, and three counts: your words · your notes · still to come.
4. **Pray**: pick a prayer, walk through its stations. Complete Day 1, then Day 2, and watch the row fill.
5. **Library**: the complete Salah; at the bottom, what your plan holds that has no place yet, and the list of the only changes made to your words.
6. **Glossary** (the green "a ض" button, on every screen): 55 words; 23 have a meaning lifted from one of your sentences (shown with the sentence), 32 say "meaning to come".
7. **Settings → "Show what is still to come".** Switch it off to see only what is already there.

## 3. The typo fixes applied

The nine you approved (`02` §6 item 8), and nothing else. The app lists them in the Library.

| Page | Was | Now | Where it shows |
|---|---|---|---|
| p.10 | sit for aujood | sit for sujood | Day 1, Notes about the stations |
| p.10 | the elbow if covered | the elbow is covered | Day 1, Wudu, step 5 |
| p.11 | the the water | the water | Day 1, Wudu (tayammum) |
| p.11 | by the side of road | by the side of the road | Day 1, Where you can pray |
| p.14 | Mailk-i yawm-i-deen | Malik-i yawm-i-deen | Day 3, Al-Fatihah ayah 4 |
| p.14 | wordly life | worldly life | Day 3, Assignment |
| p.16 | Assigment | Assignment | Day 6 heading (the app shows its own tag name) |
| p.16 | the Arabic work for supplication | the Arabic word for supplication | Day 6, Assignment |
| p.18 | Serenity is each station | Serenity in each station | Day 9 |

The tenth item (two items numbered "1." on Day 2) needed no change: the app does not show those numbers.

**Changed on 8 December, after your reply** (section 9, point 5): tayammum "face and hands", and "27 degrees" in both places. **Still your original words:** the words after wudu and the second half of the tashahhud, because each needs you to choose between two Arabic wordings; both are set out in section 9.

## 4. Judgement calls — finished text or a hint?

Where I could not be sure, I kept your line word for word as a "still to come" card. Please rule on these.

**A. Kept as your note, though part of it reads like finished text**

1. **Qibla** (p.8): "Use an app to find the Qibla. If you are in the US, face the NorthEast." — written before the Qibla tool was planned inside iPray.
2. **The sujood tip** (p.14): "Give the tip. Sujood is the closest you will get to Allah. Stay a while. Praise Allah. Ask for your needs. Show the corresponding Hadith… Give its source."
3. **Tashahhud is 2 parts** (p.15): the whole paragraph that begins "Explain that tashahhud is 2 parts."
4. **Azan and Iqama** (p.8): "Each Masjid or person decides when to pray. The local Masjid app, if available, shows Iqama times. Our app only shows Azan times."
5. **Your local Masjid** (p.8): "It's easier to learn. You can belong to a community. The reward is 27 times more…"
6. **Ameen** (p.16), **the imam says the first, you say the second** (p.14), **the exemption** (p.12), **"three sentences, two long and one short"** (p.17).
7. **The lines that name a day's new words** ("Bismillah-i-rahman-i-raheem. Al hamdulellahi rab-il aalamin. Just these 2 ayat of Al Fatihah."): shown as your note above the phrase cards.

**B. Shown as finished text, with the instruction inside it marked as your note**

1. Wudu, step 3: "(Give a tip that sniffing water too hard can burn)." — your own tip follows the list.
2. Day 3 assignment: "(find a better translation to كف أذاك عن الناس)."
3. Day 5: "Explain the meaning." after "Now say سبحان الله 33 times."
4. Day 5 assignment: "(This should ideally be automatic… Find the 2 links below)." — it is automatic: a phone is shown its own store, a computer both. The two links are the ones in your plan.
5. Day 9: "(Remind of what's been covered)." and "Claude, Break it into 4 segments. Explain meaning. Sound recording."

**C. Where things were placed**

1. **Notes about the stations.** Your first paragraph (the sitting takes time; the knee injury) stays in view. The second ("If you can't stand… These concessions allow just about anyone who is conscious to pray.") is behind the Special Circumstances card. Say if the knee injury belongs behind the card too.
2. **Day 1** has 31 steps: the full Salah first; then your order; **one step for each of your fourteen station items**; then the three words of Day 1 (with the takbeer when moving, still to come); notes; exemptions; and "the rest" in the working order of the tags: Ayah, Foundations, Pray, Hadith, New words, Assignment. Pray therefore comes after the Ayah and Foundations cards on Day 1. Say if it should follow the stations directly.
3. **The Special Circumstances card**, closed, shows the opening words of each paragraph inside it (your words, cut at a word), so the learner knows what it holds.
4. **Day 11**: your paragraph about wudu is one block, as you wrote it; its two phrases are also shown as cards.

**D. Things I had to supply for the app to work — please confirm**

1. **The number of rakaa on the five buttons.** Your plan gives Maghrib 3 and Fajr 2. Zuhr, Asr and Ishaa are entered as 4.
2. **Arabic for three phrases is taken from where you typed it on a later page**: الله أكبر (p.18) for "Allahu akbar", الحمد لله (p.17) for "Al hamdulellah", أستغفر الله (p.16) for "Astaghfirullah".
3. **Glossary meanings** are lifted from your sentences. A sentence written for a lesson is not always the line you want in a glossary, so each shows its source sentence. "Salah" has none: the plan never says outright what it means.
4. **Four phrases were added to the glossary** because they stand inside your finished text: yarhamukum-ullah, yahdeekum-ullah wa yuslih-u balakom, bismillah-ir-Rahman-ir-Raheem, and the shahada as you transliterated it. "Subhan Allah" is left out: the plan writes it in Arabic letters only.
5. **The words of the app itself** are mine and are not lesson content, but the learner reads them: "Still to come", "placeholder, for now", "Takes the place of the placeholder in…", "Its real words begin on Day N", "What you say here on Day N", "The words of Day N" (Recap), the lead lines on Path, Pray, Library and Glossary, and "Your figure". The install card's wording is IQRA's with the name changed. Yours to rewrite.
6. **Days have no titles.** The line under each day on the Path is made only of your headings and the words that day teaches.

**E. In your text, left exactly as written — possible slips for you to rule on**

- "5 times everyday" twice (p.7) · "hadith's" (p.7) · "Many Muslims, wear their socks" (p.11) · "sincere for his sake" and "partners with him", lower case for Allah (p.15, p.19).
- The same word spelled in more than one way: Al hamdulellah / Al-hamdulellah · Takbeerat-ul / Takbirat-ul Ihram · Subhan-a-rabi-al-azeem / Subhan-rabi-al-aala · Fatiha / Fatihah / Al Fatihah / Al-Fatihah · Bismillah-i-rahman-i-raheem / bismillah-ir-Rahman-ir-Raheem · Ash-hadu / ashadu.

**F. Open points the build turned up**

1. **A tashahhud that is only partly learned** (Days 4–5 and Day 7): what does the learner say for the rest? Your answer on the standing ("the ayat learned so far") did not cover the sitting. The app shows the sentences learned and says more comes on Day 6. *Answered on 8 December: "The learner says the partly learned tashahhud until they learn the full version." See section 9, point 8.*
2. **Most azkar have no Arabic in the plan**: the words of ruku, of rising (both), of sujood, the tasleem, Ameen, the basmalah before wudu, the words after wudu, the two sneezing replies. They show "Arabic to come". Ashuddahuma's `salah/azkar.json` already holds several of these from sunnah.com, checked by you there; Session 3 can start from it if you agree. *Answered on 8 December: "All azkar should show the Arabic text, the transliteration, the translation." See section 9, point 9.*
3. **Thirteen paragraphs of the Content section are not shown as text**, each for a stated reason (two notes to Claude, two build instructions, the five lines of the Graphics list, and the four ayat you typed on p.20, which are never shown from typed text). `npm run check-content` prints them.

## 5. Quran text and fonts

- The twelve ayat the app shows (Al-Fatihah, Al-Ikhlas, 29:69) were fetched by script from the **Tanzil Uthmani text** and agree character for character with the Quran.com text, apart from the known differences of encoding. Stored exactly as downloaded.
- The four ayat you typed on p.20 were recognised by their letters: 10:9 (its first part), 39:53, Al-'Asr (the whole surah), 29:69.
- Shown in **KFGQPC Uthmanic Hafs** (the unmodified file and licence from IQRA). Four marks are mapped for that font at display time only, as IQRA and Ashuddahuma do: the sukoon, the round zero over a silent letter, the iqlab tanween, and the tatweel under a dagger alif. Please look at Al-Ikhlas ayah 4 and Al-Fatihah ayat 1–4 once and tell me they are right.
- Your azkar and hadith Arabic is shown as typed, in **Noto Naskh Arabic**, without diacritics yet.

## 6. The name — what the quick check found (nothing decided)

- **The app you named** is on Google Play as "iPray: Prayer Times & Qibla" (package `com.guidedways.ipray`) and on the App Store as "iPray: Adhan · Prayer · Qibla", sold by Beehive Innovations Services, in Utilities, at $1.99. It is a prayer-times and Qibla app for Muslims: the same audience as ours. Its App Store number is a very early one, so it has probably been there for many years; I did not confirm the date.
- **Other apps carry the name too**, mostly Christian prayer apps: iPray.me, IPray Daily, iPray with Audio Bible, iPray Online, iPrayr.
- **A United States trademark "IPRAY" is registered** (serial 86863268, registration 5079648, registered 8 November 2016) for mobile application software "for giving, receiving, and managing prayers" and for social networking through mobile apps. A trademark site showed it as live in January 2026; its ten-year renewal falls due between November 2025 and November 2026. **I could not open the official record to confirm its owner or its present status.** Older IPRAY filings are abandoned or cancelled; one named "IPRAY 4U" was filed in 2026 and is pending.
- **The stores**: both limit a title to 30 characters. My understanding is that the App Store will not accept a name another app already holds; I could not open Apple's page tonight to quote it. Every existing app found adds words after "iPray"; whether the bare name is free on either store I could not check.
- **What this means for now**: as a web app at `ipray.muslimbynature.org` nothing stops us technically. Before any store listing, the trademark record should be read properly, and a name with more than the bare word (your "iPray 1447", or "iPray: Salah and Foundations…" shortened to 30 characters) looks the safer course. That is a decision for you, perhaps with advice.

Sources: [App Store listing](https://apps.apple.com/us/app/ipray/id288054534) · [Google Play listing](https://play.google.com/store/apps/details?id=com.guidedways.ipray) · [the IPRAY trademark at Justia](https://trademarks.justia.com/868/63/ipray-86863268.html) · [the same at Markinton](https://markinton.com/trademark/ipray-86863268) · [IPRAY 4U](https://trademarks.justia.com/999/09/ipray-99909272.html)

## 7. Go-aheads I need from you

*As written overnight. Where each stands after your replies of 8 December is in section 9.*

1. **The first commit.** `git init` is done on a branch named `main`; nothing is committed.
2. **A GitHub repository** for it, and the push. Public or private?
3. **A Firebase project for iPray**, with Hosting and a preview address, so you can open the app on your phone. Until then it runs only on this computer.
4. Your rulings on section 4, and on the name.

## 8. Not in this session, by design

Sign-in and sync, reminders, prayer times, the Qibla compass, audio intake and highlighting, the admin page, every picture and recording, any Firebase project. Each has a labelled box where the plan needs it.

Two small notes on the tools: a side session cannot write into the project's `.claude` folder, so there is no `launch.json` yet for starting the app from the Browser pane; and that pane cannot register a service worker, which is why `npm run check-pwa` uses a headless Chrome instead.

## 9. Your replies of 8 December, and what was done

Still true after today: nothing is committed, pushed or deployed, and no GitHub repository or Firebase project exists.

### Point 1. Updates that do not appear after a deploy

**How the two apps fixed it.**

- **IQRA 1447** (its `CLAUDE.md`, "Updates reaching people"): the page reloads when a new service worker takes over; the app asks for a new worker at launch, on coming back to the front and every 15 minutes; the worker file is never taken from the browser's own cache; `firebase.json` overrides Hosting's one hour of caching; the saved copy was cut from 67 MB to 1.6 MB so that an install can finish (that was the real cause); a small `version.json` is checked and the page reloads if the server is ahead; the home page shows the build.
- **Ashuddahuma** (26 November): pages and code are read from the network first, three seconds at most, then the saved copy; on coming back after a minute away it compares the deployed version with its own and reloads once; the home page shows the version as a date.

**What iPray already had** from the overnight build: all of IQRA's list except the `firebase.json` headers.

**What was added on 8 December.**

1. **Ashuddahuma's rule**: the page is read from the network first, three seconds at most, then the saved copy (`app/public/sw-page.js`). This is the piece that makes opening the app after a deploy show the new version on that very load. Without it the old version shows first.
2. On coming back to the app, a newer version is taken at once, and the reload is skipped when the page is already the new build.
3. **A rule of iPray's own, for you to confirm**: the app never reloads in the middle of a screen, and never while the prayer is on the screen. A waiting update is taken at the next change of screen. IQRA reloads 12 seconds after it learns of an update, wherever the learner is; someone may be praying with iPray in front of them.
4. After reloading for an update, the motto is not shown again.
5. Settings shows the version as a date and an hour in the device's own time, with a button "Check for a newer version".
6. **`npm run check-update`** proves it. It builds the app six times, "deploys" one build after another to a local server that caches the way Firebase Hosting does by default, and watches a headless Chrome. All its checks pass: the new build shows on the first load after a deploy; an open app takes it on coming back; nothing moves under the learner's hands; the prayer screen is never pulled away; on a slow connection the saved copy opens after three seconds and the page never loops; with the server off, the newest build opens from the device. With the new rule taken out, the same check fails at "the new build shows on that very load", which is the old complaint. The check also caught two timing faults in my own first version, both fixed and both noted in `app/src/lib/update.ts`: asking the worker to update and reloading the page a moment later could leave the worker's update hanging; and on a slow connection the new worker could take over in the instant before the page began listening for it.

**Still to do when the Firebase project exists**: the cache headers in `firebase.json`. They are written out in `app/README.md`.

**A rule for later sessions**: recordings and pictures must never be added to the saved copy that installs with the app. They are fetched when used.

### Point 2. One Firebase project for all the apps?

**The facts** (Firebase's own pages, read on 8 December):

- One project can hold up to 36 Hosting sites. Each has its own `name.web.app` address and its own custom domains. IQRA's project already works this way: it has three sites.
- Site names are unique across all of Firebase, and **a deleted site's name can never be used again**, "by you or anyone else". So a site cannot be moved from one project to another.
- Since 15 October 2026 a new project has no site until one is created. The first site created becomes the project's default site and can never be changed or deleted. Firebase recommends naming it after the project.
- Projects on the free plan: "usually around 5-10" per account. A deleted project keeps counting for 30 days. More can be requested, and a billing account in good standing raises the limit. This computer's account has five projects now.
- Apps in one project share one list of signed-in users, one default database with its rules, the functions, the plan and the free quotas. Hosting sites stay separate.
- `ipray.web.app` and `muslimbynature.web.app` both answer "Site Not Found" today. Nobody is serving a site there, but that does not prove the names are free. Only trying to create the site tells.

**What that means for your idea.**

- iPray inside a new `muslimbynature` project: yes.
- Moving IQRA and Ashudd into it: I advise against it. `iqra1447.web.app` and `ashudd.web.app` cannot move; they would have to be deleted and would be gone for good. IQRA's sign-ins, database and functions would have to be moved by hand, and every installed copy belongs to an address. Much risk, and nothing gained for a learner.
- `ipray.web.app` and `ipray.muslimbynature.org` would be two addresses of the same site; no redirect is needed. One caution: an installed app and its saved progress belong to one address, so learners should only ever be given `ipray.muslimbynature.org`.

**Recommendation.** Leave IQRA and Ashudd where they are. Create one new project, `muslimbynature`, as the home of iPray and of every later app in the family, each as one more site. In it: the default site `muslimbynature` (as Firebase recommends; later it can carry a home page for all the apps), then the site `ipray`. That makes six projects. If Google refuses a sixth, the choices are a quota request, or a billing account (you plan the Blaze plan for iPray's reminders anyway). Putting iPray inside IQRA's project would cost no project at all, but the two apps would then share users, database rules and quotas, and I advise against it.

**Needed from you**: yes or no to that structure, and the project's ID, which is permanent.

Sources: [several sites in one project](https://firebase.google.com/docs/hosting/multisites) · [the default Hosting site](https://firebase.google.com/docs/hosting/default-site) · [Firebase FAQ, project limits](https://firebase.google.com/support/faq)

### Point 3. "iPray 1447"

- **For the stores it is better than the bare name.** Apple allows one app title per language across all its platforms, so the bare "iPray" is not open to us if another app's record holds it; "iPray 1447" is a different title. It also matches IQRA 1447.
- **It does not settle the trademark question.** "IPRAY" is registered in the United States for prayer app software. A number added to a registered name is usually not enough by itself, because the main word is the same. This matters for a store listing, not for a web app on your own domain. Before listing, the official record should be read, or a trademark attorney asked. I am not one.
- **Short addresses are fine.** `ipray.web.app` and `ipray.muslimbynature.org` need not carry the number.
- **One thing to weigh**: 1447 was the year IQRA 1447 was named in. We are now in 1448. As a family mark it is fine; as a year it is already last year's.
- **In the app**, on your yes: the installed name becomes "iPray 1447"; the short label under the icon stays "iPray"; the logo stays as it is.

Source: [Apple, app name disputes](https://www.apple.com/legal/intellectual-property/dispute-forms/app-store/app-name-dispute.html)

### Point 4. GitHub

Ready, not done yet: a public repository `iPray-1447` under your account (GitHub turns the space into a hyphen; no repository of that name exists). It waits because the name hangs on point 3, and the first commit comes first.

What becomes public with it: the app, your lesson text for Days 1–11, `CLAUDE.md`, `docs/planning/` (your decisions and the planning notes, including the files you have not reviewed yet) and this report. IQRA's public repository is the same kind of thing. The commits will carry your usual address, as IQRA's do; Ashuddahuma's use GitHub's no-reply address. Say if you want that one.

### Point 5. The four wording changes you had already decided

You had. They were held back for Session 3 only because `07-decisions.md` promised to show you each before and after. Two needed no new text and are now made:

| Where | Your plan | Now | Your ruling |
|---|---|---|---|
| Day 1, tayammum (p.11) | …then wipe over your face. That's it. | …then wipe over your face **and hands**. That's it. | "Face and hands." |
| Day 1, your note on the local Masjid (p.8) | The reward is 27 times more for praying in congregation… | The reward is 27 **degrees** more for praying in congregation… | "27 degrees." |
| Day 9, Assignment (p.18) | …is 27 times more than that of praying alone. | …is 27 **degrees** more than that of praying alone. | "27 degrees." |

The other two need you to choose the Arabic.

**The words after wudu** ("Use the wording in Sahih Muslim"). Muslim 234 has two:

1. أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَأَنَّ مُحَمَّدًا عَبْدُ اللهِ وَرَسُولُهُ — [صحيح مسلم (١/ ١٤٤)](https://shamela.ws/book/711/648)
2. أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ — [صحيح مسلم (١/ ١٤٥)](https://shamela.ws/book/711/649)

Note that the first ends "عَبْدُ اللهِ وَرَسُولُهُ", not "عَبْدُهُ وَرَسُولُهُ" as `07` had summarised it.

**The second half of the tashahhud** ("Use the narration in Bukhari"). Ka'b ibn 'Ujra's narration is in al-Bukhari by two routes with two wordings:

1. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ، وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ — [صحيح البخاري (٥/ ٢٣٣٨)](https://shamela.ws/book/735/9616). This is 6357 in `06-source-checks.md`; the edition opened here numbers it 5996. It is your two sentences, with إِنَّكَ حَمِيدٌ مَجِيدٌ after each.
2. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ، وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ — [صحيح البخاري (٣/ ١٢٣٣)](https://shamela.ws/book/735/5304). This is 3370 in `06`; the edition opened here numbers it 3190.

With the first, Day 7 teaches the first sentence with its closing words and Day 8 the second with the same closing words.

The Arabic above was copied from the books as the Shamela library shows them. Please check it against your own copy before it goes into a lesson.

### Point 6. "Kept as your note, though part reads like finished text"

Your plan has two kinds of line: text for the learner to read, and notes about what to write. The app shows the first as lesson text and the second as an amber "still to come" card that quotes you. A few lines are in between. I treated each as a note, to be safe.

For every line that begins "Explain that…" or "Add that…", your decision of 7 December already says what to do: the instruction is turned into lesson wording, keeping your sentences, for your review. Nothing is needed from you for those now.

A ruling is needed on four lines, where the sentences after the instruction could be shown exactly as they are. For each: **as it is**, or **draft it** (I write it up from your sentences for your review).

1. Qibla (p.8): "Use an app to find the Qibla. If you are in the US, face the NorthEast." It was written before iPray was to have its own Qibla tool.
2. Azan and Iqama (p.8): "Each Masjid or person decides when to pray. The local Masjid app, if available, shows Iqama times. Our app only shows Azan times."
3. The local Masjid (p.8): "It's easier to learn. You can belong to a community. The reward is 27 degrees more for praying in congregation vs praying alone."
4. The sujood tip (p.14): "Sujood is the closest you will get to Allah. Stay a while. Praise Allah. Ask for your needs."

### Point 7. "23 glossary meanings are lifted from your sentences; 32 say meaning to come"

The glossary has 55 Arabic-origin words. A tap on a green word shows its meaning. I was not to write meanings myself, so a word has one only where a sentence of yours says what it means. I copied those words out of your sentence, unchanged.

- Example with a meaning: your sentence "Your intention (Niyyah in Arabic)" gives **Niyyah**: "intention".
- Example where the copied words read oddly as a glossary line: "Masjid literally means a place for sujood." gives **Masjid**: "literally means a place for sujood".
- Example without: your text uses **Salah**, **Fajr**, **Qibla** and **Rukoo** but never says what they mean, so the app shows "meaning to come".

The 32 without a meaning: Salah · Quran · Hadith · Fajr · Zuhr · Asr · Maghrib · Ishaa · rakaa · Azan · Iqama · Qibla · Takbeerat-ul Ihram · Rukoo · Sujood · tashahhud · Tasleem · tayammum · shahada · Fatihah · ayah · zikr · Astaghfirullah · imam · tahara · Ameen · Murattal · in shaa Allah · azkar · tawbah · bismillah-ir-Rahman-ir-Raheem · the shahada as you transliterated it.

**Needed from you**: who writes the 32. Either you, or I draft one short line for each in a table and you edit it. And a glance at the 23, since a sentence written for a lesson is not always the line you want in a glossary.

### Point 8. The partly learned tashahhud

Your ruling: "The learner says the partly learned tashahhud until they learn the full version."

In the app, a station now holds one thing to say. Until any of its words are learned, that is the placeholder, once. From the day its first words are learned, it is those words and nothing else. So from Day 4 the final tashahhud shows the sentence learned so far and no placeholder beside it; under the second part it says "Its words begin on Day 7." Before today that station showed the placeholder twice on Days 1 to 3 and a placeholder for the second part on Days 4 to 6.

### Point 9. All azkar show the Arabic, the transliteration and the translation

Every card already has the three lines, and shows "to come" where your plan does not give one. `npm run check-content` now lists what each still lacks. Today 3 of 34 are complete (Allahu akbar, Al hamdulellah, bismillah).

- **Arabic missing** for 10: the tasleem, the words of rukoo, of rising (both), of sujood, Ameen, the two replies to a sneeze, the basmalah before wudu, the words after wudu.
- **Transliteration missing** for 14: the seven sentences of the tashahhud, سبحان الله, the long zikr of Day 9, the last ayah of Al-Fatihah and the four of Al-Ikhlas.
- **Translation missing** for 29: all but the three complete ones and the two replies to a sneeze.

I have taken the rule to cover the ayat as well. Say if it does not.

**Needed from you**: a go-ahead to prepare the full table for your review: the Arabic copied from a source you name or accept, with its reference; the transliteration in your style; the translation. That is the first piece of Session 3.

## 10. Your second reply of 8 December, and what was done

| Your reply | What was done |
|---|---|
| "Agree to create a firebase project called muslimbynature and house ipray inside it." You had tried the name and been told it was taken. | The project **`muslimbynature`** ("Muslim By Nature") exists: the name was free from the command line. Firebase made its default site with it, `muslimbynature.web.app`, which can never be changed or deleted. **`ipray.web.app` cannot be had**: that name is reserved by someone else's project. iPray's own site needs another name from you. `firebase.json` and `.firebaserc` are written. Nothing is deployed. |
| "Agree with ipray-1447 for the github repo." "Commit, and push to github after you create the repo." | The public repository `iPray-1447` was created on your account, and the first commit pushed to it. Typed in small letters, the address works too. |
| After wudu: "I choose A, the shorter one." | Recorded: Sahih Muslim 234, the wording that ends "عَبْدُ اللهِ وَرَسُولُهُ". |
| Second half of the tashahhud: "I choose B." | Recorded: al-Bukhari 3370, with "عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ" in both halves. It is the wording Ashuddahuma already uses. |
| The Qibla line: "doesn't apply. We will build the Qibla compass in shaa Allah." | The line is out of the lesson. The box for the compass stays. |
| Azan and Iqama, the local Masjid, the sujood tip: "draft it." | Drafted for your review: [review/03-three-lines.md](review/03-three-lines.md). Each keeps your sentences and adds as little as it can. |
| Glossary: "You draft. I review." | Drafted for your review: [review/02-glossary.md](review/02-glossary.md). 32 short meanings of mine, and the 23 taken from your sentences for a second look. |
| "Azkar and ayat. Go ahead and create the table for my review. Give me choices for the Arabic sources." | Made for your review: [review/01-ayat-and-azkar.md](review/01-ayat-and-azkar.md). 35 lines, each with Arabic, transliteration and translation. The Arabic of the azkar is cut by script from the hadith as printed at sunnah.com, the way Ashuddahuma does it; 13 of the lines come from the six hadiths you checked there. The document ends with your three choices for the source, the 12 words whose spelling the script changed, and the questions the table raised. |

**The drafts are not in the app.** They are in `docs/review/` only, and enter the app after your review.

Questions the table raised, for you:

1. The basmalah before wudu: your plan has the whole basmalah; the hadith that names the words at wudu (al-Nasa'i 78) has "bismillah". Which do you want taught?
2. Your Day 11 sentence "(This is the shahada you said when you accepted Islam)": with the wording you chose for after wudu it is no longer exact. A reworded draft is in the document.
3. Days 7 and 8: in the wording you chose for the tashahhud, "Innaka Hameed-un Majeed" comes after each of the two long sentences. I suggest Day 7 teaches the first long sentence with it, and Day 8 the second.
4. The sitting between the two sujood: "Rabb-i-ghfir lee", the words Ashuddahuma uses, is offered for Day 9.
5. Eleven places where your plan spells one sound in two ways, to settle the transliteration.
6. For the ayat: my plain wording, corrected by you, or a published translation you name.
| Updates: "Never in the middle of a screen." | As built. The update check was run again under the cache rules of `firebase.json` and passes. |

Not answered yet: whether the app itself is to be called "iPray 1447". It still says "iPray".

## 11. Your third reply of 8 December, and what was done

**The app is renamed. What you reviewed is in the app. The app is on the web at ipray1447.web.app. Nothing made since the first commit is committed.**

| Your reply | What was done |
|---|---|
| 1. "I no longer want iPray. I like Tazakka… See if you can change the name of the app, find tazakka.web.app. You would also clone the repo into a newly created one called Tazakka. Once all set up, I might delete iPray1447. If you don't find the name available, stop and ask me." | **The name was available.** `tazakka.web.app` is yours: a site in the `muslimbynature` project; nothing is deployed to it yet. The app says Tazakka everywhere: its title, the name under its icon, every screen, the saved settings. The repository **`Tazakka`** exists on your account, public like the first, with the whole history; it is now the main one. `iPray-1447` is untouched. The logo has no lettering, so it stays. The folder on your computer, your plan's file and the logo's file keep their names. |
| 2. "the motto would be the ayat from Al Aala 14 through 17… You would display the ayat, and the translation." | The four ayat are the motto, from the Tanzil text, checked against Quran.com, in the Mushaf font, one ayah to a line. The name in Arabic letters beside "Tazakka" is the last word of ayah 14, read from the same text. **The translation is drafted and waits for you**: [review/04-still-open.md](review/04-still-open.md), point 1. Until you approve it, the app on the web shows the ayat alone. |
| 3. "How did you find muslimbynature.web.app when I got a not available message? What should I do differently next time?" | See below the table. |
| 4. "Ok to use sunnah.com as a source." | The Arabic cut from sunnah.com is what the app now shows for every zikr. |
| 5. Before wudu: "bismillah, as in the hadith." The Day 11 sentence: "the reworded draft is fine." Days 7 and 8: "agree." The sitting: "agree." The ayat: "I prefer a published translation but don't want to go through written copyright approvals… If not, your words, I will revise." | All four are made. For the translations, what the pages say is in [review/04-still-open.md](review/04-still-open.md), point 2. In short: none of the three you named is free of asking, with one exception (The Clear Quran, for a 501(c)(3) organization). The ayat keep the wording you reviewed until you choose. |
| 6. "Yes, deploy ipray1447 to a new site called ipray1447.web.app." | Done as you wrote it. The site `ipray1447` was created and the app is there: <https://ipray1447.web.app>. It is the renamed app, with everything you approved. **I did not deploy to tazakka.web.app**: you named the other address, so that one waits for your word. |
| 7 to 20. The table of ayat and azkar, with your changes. | **The table is in the app**: 35 lines, each with its Arabic, its transliteration and its translation. Your 20 changes are listed, each with your words, in [review/01-ayat-and-azkar.md](review/01-ayat-and-azkar.md). The same spellings were brought into your own lesson sentences, and nothing else in them was touched. |
| 11. Ameen: "Show it after Fatiha, not as an ayah. Mention it is Sunnah to say Ameen after the Surah ends. Make it clear it's not an ayah when you design this." | Its card stands apart from the seven ayat: a dashed edge, the label "after the Surah · not an ayah", the plain Arabic face instead of the Mushaf face, no ayah number. Under it is your own sentence of p.16, without its first two words: "Saying Ameen after the Surah ends is a Sunnah (practice of the prophet) but Ameen is not an ayah of the Surah." The same sentence is the lesson text of that step on Day 5. |
| 21 to 25. The glossary, with four edits. | **The glossary is in the app**: 55 words, all with a meaning. Your four edits are made. Masjid now reads "Mosque in English; literally means a place for sujood": say if you want it worded another way. [review/02-glossary.md](review/02-glossary.md) |
| 26. The three notes: "agree." | **They are in the app**, in the place of your notes: Azan and Iqama and the local Masjid on Day 1, the sujood tip with its hadith on Day 3. [review/03-three-lines.md](review/03-three-lines.md) |

### Point 3. How the name was found, and what to do next time

- **What I did.** One command, from this computer: `firebase projects:create muslimbynature --display-name "Muslim By Nature"`. It answered that the project was created. A project's ID is one name across all of Google's cloud, so the ID really was free that day.
- **Why the console told you otherwise: I do not know.** I was not there to see the message. One thing that is known: the console writes its own ID under the name you type, often with letters and numbers added, and you have to open that line to type your own. A message seen there may be about the ID the console proposed, or about the display name, and not about the plain ID.
- **Next time, either of these gives a plain yes or no:**
  1. Ask me. Creating a project or a site is one command.
  2. In the console: type the name, then press the small pencil on the line under it that shows the project ID, and type the ID you want there.
- **A site name is a separate thing from a project.** `tazakka.web.app` and `ipray1447.web.app` are sites inside the one project `muslimbynature`. A site is asked for with `firebase hosting:sites:create <name> --project muslimbynature`, and the only way to know whether a name is free is to ask for it.

Source: [Firebase, understand Firebase projects](https://firebase.google.com/docs/projects/learn-more)

### What changed in how the app is built

- **Nothing that is not yours word for word is shown without the day you approved it.** A paragraph written up from a note of yours keeps the note beside it. The check (`npm run check-content`) fails on a piece that has neither your plan nor your approval behind it, and on a line of the table that lacks its Arabic, its transliteration or its translation.
- **A draft is shown only on the computer the app is built on**, marked as a draft. No copy of the app on the web shows one. Today there is one draft: the translation of the motto.
- **Every change to your words is in one list** (`app/src/content/typoFixes.ts`, also shown at the end of the Library): the nine typo fixes, five changes of wording you decided, the twelve spellings you settled.
- **The checks pass**: the content check, the build, the install check (13 points), and the update check (25 points), run after the rename.

### What waits for you

1. **Your "commit".** Everything made since the first commit is on this computer only: the rename, the motto, what you approved, the review documents, the tool that cuts the Arabic. The repository Tazakka holds the first commit.
2. **Your go to deploy to tazakka.web.app**, if that is to be the app's address.
3. **[review/04-still-open.md](review/04-still-open.md)**: the translation of the motto · which translation for the ayat · five small points.
4. **Whether ipray1447.web.app and the repository iPray-1447 are to go.** Only on your word: a deleted site's name can never be used again by anyone.


## 12. Your fourth reply of 8 December, and what was done

**The app is at tazakka.web.app. Everything is committed and pushed to the repository Tazakka.**

| Your reply | What was done |
|---|---|
| 1. "Can we change the name of the coding environment here in Claude, the local folder into Tazakka as well?" | See the note under the table. |
| 2. "Deploying into ipray1447.web.app must have been a slip from me. Push to the repo tazakka and deploy into tazakka.web.app as an app under muslimbynature." | Committed and pushed to <https://github.com/KareemGenena/Tazakka>. The app is deployed to <https://tazakka.web.app>, a site of the project Muslim By Nature, and was checked there. Nothing deploys to ipray1447.web.app any more; it still shows the older copy. |
| 3. "Where can I find ipray1447.web.app in firebase?" | It is a site, not an app, so it is not on the project's first page. It is inside the project Muslim By Nature, under Hosting, beside tazakka: <https://console.firebase.google.com/project/muslimbynature/hosting/sites>. |
| 4. "I changed my mind about Al-hamdulellah. Write with a hyphen and make it a general rule for ال التعريف." | Done everywhere. I took the rule to be the form your plan already has in "Ihdina-s-sirat-al-mustaqeem": the article joined by a hyphen to the word before it and to its own word. So: Al-hamdulellah · Al-hamdulellahi rabb-il-aalamin · Rabbana wa laka-l-hamd · lahu-l-mulk-u wa lahu-l-hamd · Al-Fatihah · Al-Aala · and two terms of your own, Takbeerat-ul-Ihram and Yawm-ul-Qiyama. "Assalamu" is left in one word. [review/04-still-open.md](review/04-still-open.md), point 1. |
| 5. "Yes, tazakka.muslimbynature.org" | Recorded. The two steps are yours, as for IQRA: [review/04-still-open.md](review/04-still-open.md), point 3. |
| 6. "I will likely call it Tazakka 1447: New Muslim Foundations. Does that change anything we do now?" | No. One thing for that day: both stores stop a name at 30 characters, and this one has 36. [review/04-still-open.md](review/04-still-open.md), point 5. |
| 7. "Use the reviewed wording not Clear Quran… it should be ok for me to review your translations." | Recorded as the rule: the translation of every ayah is drafted for you and shown to you before the app shows it. |
| 8. "Your motto's translation is approved." | It is in the app, under the four ayat, on the motto screen and in Settings. |
| 9. "Keep the two words yawm--- and wa-iyyaka." | Kept: yawm-id-deen, wa-iyyaka. |
| 10. "Sitting rabb-i--- can stay once." | It stays once. |

### Point 1. The folder on your computer

**It is not renamed yet.** I tried, and Windows refused: "The process cannot access the file because it is being used by another process." A folder cannot be renamed while a program sits inside it, and each Claude session opened on this project is such a program: this one, and the one that started it ("iPray app infrastructure setup"). Nothing was changed by the attempt.

It can be done in either of two ways:

1. **I do it, over two short turns.** On your word I stop the other session on this project, and I ask the app to move this session to the folder above. You will see one prompt to approve. When you send your next message I rename the folder, move this session into it, and copy this project's memory to its new place. This conversation carries on.
2. **You do it.** Quit the Claude app. In File Explorer, rename `C:\Claude Projects\Muslim By Nature\iPray` to `Tazakka`. Open Claude and start a new session on that folder. It starts from `CLAUDE.md`, which has all of this; this conversation stays in the list as history.

Either way, the name the Claude app shows for the project is the folder's name, so it becomes Tazakka with it. Nothing in the code needs the folder's name.

The two sessions were given new titles on 8 December, so that the list says Tazakka now.


## 13. Your fifth reply of 8 December, and what was done

| Your reply | What was done |
|---|---|
| 1. "Keep the two terms." | Kept: Takbeerat-ul-Ihram, Yawm-ul-Qiyama. |
| 2. "Revert to As-salamu alikom per the rule." | Done in the three lines that have it (the Tasleem and two sentences of the tashahhud) and in your Day 1 note. "alikom" stays as it is. |
| 3. "Delete the site pray1447.web.app." | The site `ipray1447` is deleted. The project now holds `tazakka` and its default site. |
| 4. "Fine for the motto for now. I can change later." | Left as it is: until tapped the first time, then about two seconds. |
| 5. "I will close Claude, rename the folder, start a new session. What should I tell you in the new session? Start session three?" | Yes. Say: **"The folder is renamed. Start Session 3."** `CLAUDE.md` now opens its handover with what the new session must tidy first. The project's memory is copied to where the renamed folder looks for it. The steps are in [review/04-still-open.md](review/04-still-open.md), point 1. |

Three facts at the top of `CLAUDE.md` were brought up to date for the new session: the name, where the name is from, and the app's address. No rule in it was touched.

**Not committed and not deployed**: this reply's changes. The repository and tazakka.web.app hold everything up to your fourth reply (`5c79542`).


## 14. Your sixth reply of 8 December: the folder

| Your reply | What was done |
|---|---|
| 1. "I quit claude and tried to rename but still getting a message that the folder or a file is open in Claude. You do it." | **The project is now in `C:\Claude Projects\Muslim By Nature\Tazakka`.** See below. |
| 2. "I will postpone the tazakka.muslimbynature.org for now." | Recorded. The app stays at tazakka.web.app. |
| 3. "We can start session 3 in a new session when you have renamed the folder." | Start a new session on the folder `Tazakka` and say: **"The folder is renamed. Start Session 3."** |

**Why you could not rename it, and what I did instead.** Closing the window does not end the Claude app: its sessions kept running behind it, and two of them sat in the folder. Windows will not rename a folder that a running program sits in. I could not make them let go from inside one of them either: the app also keeps a watch on the hidden `.git` folder, which holds the history.

So I made the folder `Tazakka` beside the old one and moved everything into it. The history is the one piece that could not be moved; I copied it, compared all 240 of its files with the originals, and had git check the copy. Then I ran the app's checks from the new folder: the content check, the build and the install check all pass, and git is in step with GitHub.

**What is left of the old folder.** `iPray` is still there and looks empty. It holds the old hidden copy of the history and a note saying where the project went. Delete it when Windows lets you: after the two old sessions are archived, or after a restart. Nothing in it is needed.

This session moves into `Tazakka` by itself when this reply ends. The other old session ("Tazakka app infrastructure setup") still points at the old folder and should not be used again.

**The record of the move** (this section, the handover in `CLAUDE.md`, two lines of the README, the page of what still waits) was committed and pushed on your word: "Commit and push the record of the move." It changes nothing in the app.

