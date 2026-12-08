/**
 * The only changes made to Kareem's words. Three kinds, all his decisions:
 *
 *  1. TYPO_FIXES — the typo fixes he approved on 2026-12-07 ("Fix all of
 *     them", 07-decisions §5; the list is 02-content-map §6 item 8).
 *  2. WORDING_CHANGES — changes of wording that follow from his rulings:
 *     tayammum ("Face and hands.") and "27 degrees", made on 2026-12-08; and,
 *     from his reply of that day to the table of ayat and azkar, the words
 *     before and after wudu on Day 11.
 *  3. SPELLING_RULINGS — the spellings of the transliterations, which he
 *     settled on 2026-12-08 ("One style everywhere"). His plan spelled some
 *     sounds in two ways; each ruling below brings one spelling of the plan
 *     into line.
 *
 * The check script applies exactly these to the text of his plan before
 * comparing, and fails if one of them is not found there the stated number
 * of times.
 */
export interface TypoFix {
  from: string;
  to: string;
  page: string;
  /** Where the corrected text is shown in the app. */
  where: string;
  /** How many times `from` stands in his plan. One, unless stated. */
  count?: number;
}

export const TYPO_FIXES: TypoFix[] = [
  { from: 'sit for aujood', to: 'sit for sujood', page: 'p.10', where: 'Day 1, Notes about the stations' },
  { from: 'the elbow if covered', to: 'the elbow is covered', page: 'p.10', where: 'Day 1, Wudu, step 5' },
  { from: 'the the water', to: 'the water', page: 'p.11', where: 'Day 1, Wudu (tayammum)' },
  { from: 'by the side of road', to: 'by the side of the road', page: 'p.11', where: 'Day 1, Where you can pray' },
  { from: 'Mailk-i yawm-i-deen', to: 'Malik-i yawm-i-deen', page: 'p.14', where: 'Day 3, Al-Fatihah ayah 4' },
  { from: 'wordly life', to: 'worldly life', page: 'p.14', where: 'Day 3, Assignment' },
  { from: 'Assigment', to: 'Assignment', page: 'p.16', where: 'Day 6, the heading (the app shows its own tag name)' },
  {
    from: 'the Arabic work for supplication',
    to: 'the Arabic word for supplication',
    page: 'p.16',
    where: 'Day 6, Assignment',
  },
  { from: 'Serenity is each station', to: 'Serenity in each station', page: 'p.18', where: 'Day 9' },
];

/**
 * The tenth item on his list is not a change of words: two items are both
 * numbered "1." on Day 2 (p.13). The app does not show those numbers.
 */
export const TYPO_NOTE = 'Two items numbered “1.” on Day 2 (p.13): the app does not show those numbers, so there was nothing to change.';

export interface WordingChange extends TypoFix {
  /** His ruling, in his words. */
  ruling: string;
  /** The day the change was made. */
  made: string;
}

/**
 * Each changes as little as his ruling asks. The first three: two words
 * added to one sentence, and one word replaced in two sentences. The last
 * two: the words said before and after wudu.
 */
export const WORDING_CHANGES: WordingChange[] = [
  {
    from: 'then wipe over your face. That',
    to: 'then wipe over your face and hands. That',
    page: 'p.11',
    where: 'Day 1, Special Circumstances (tayammum)',
    ruling: 'Face and hands.',
    made: '2026-12-08',
  },
  {
    from: 'The reward is 27 times more for praying in congregation',
    to: 'The reward is 27 degrees more for praying in congregation',
    page: 'p.8',
    where: 'Day 1, the local Masjid',
    ruling: '“27 degrees.”',
    made: '2026-12-08',
  },
  {
    from: 'is 27 times more than that of praying alone',
    to: 'is 27 degrees more than that of praying alone',
    page: 'p.18',
    where: 'Day 9, Assignment',
    ruling: '“27 degrees.”',
    made: '2026-12-08',
  },
  {
    from: 'Before you make wudu, say bismillah-ir-Rahman-ir-Raheem.',
    to: 'Before you make wudu, say bismillah.',
    page: 'p.19',
    where: 'Day 11, the words of wudu',
    ruling: '“bismillah, as in the hadith” (al-Nasa’i 78)',
    made: '2026-12-08',
  },
  {
    from: 'When you are done say Ash-hadu alla ilaha illa-Allah, w ashadu anna Muhammad-ar-rasool-ullah. (This is the shahada you said when you accepted Islam).',
    to: 'When you are done say Ash-hadu alla ilaha illa-Allah, wa anna Muhammadan abd-ullah-i wa rasooluh. (This is the shahada you said when you accepted Islam, with the words “the servant of Allah” added).',
    page: 'p.19',
    where: 'Day 11, the words of wudu',
    ruling: '“After wudu, I choose A, the shorter one” (Sahih Muslim 234); of the reworded sentence: “the reworded draft is fine”',
    made: '2026-12-08',
  },
];

export interface SpellingRuling extends TypoFix {
  /** His ruling, in his words. It is shown to him, so anything added to his words speaks to him. */
  ruling: string;
}

/**
 * The spellings he settled on 2026-12-08, in his replies to "Sounds your plan
 * spells in more than one way". His general rule for the definite article
 * (ال التعريف), given later that day: it is written with a hyphen, and it is
 * joined to its word by one ("Al-hamdulellah", "laka-l-hamd"), as his plan
 * already wrote "Ihdina-s-sirat-al-mustaqeem". Where a ruling applies a rule
 * of his to a word he did not name, it says so, and he is told.
 *
 * The order matters where two rulings touch the same words: each is applied
 * to the plan's text as the ones before it have left it.
 */
export const SPELLING_RULINGS: SpellingRuling[] = [
  {
    from: 'Al hamdulellah',
    to: 'Al-hamdulellah',
    page: 'p.12',
    where: 'Day 1, the placeholder; Day 2, Al-Fatihah ayah 2 (and five places in the notes before your Content section, which the app does not show)',
    count: 7,
    ruling: '“I changed my mind about Al-hamdulellah. Write with a hyphen and make it a general rule for ال التعريف.” Your p.19 already had the hyphen.',
  },
  {
    from: 'Subhan-a-rabi-al-azeem',
    to: 'Subhan-a-rabbi-al-azeem',
    page: 'p.13',
    where: 'Day 2, the words of rukoo',
    ruling: '“doubled letters for shadda so change to rabbana, rabbi”',
  },
  {
    from: 'Subhan-rabi-al-aala',
    to: 'Subhan-a-rabbi-al-aala',
    page: 'p.14',
    where: 'Day 3, the words of sujood',
    ruling: '“Subhan-a-rabi-al-aala. Matching the zikr of rukoo.” With the b doubled, as in rukoo.',
  },
  {
    from: 'Bismillah-i-rahman-i-raheem',
    to: 'Bismillah-ir-Rahman-ir-Raheem',
    page: 'p.13',
    where: 'Day 2, Al-Fatihah ayah 1',
    ruling: 'The basmalah: “use the day 11 form”',
  },
  {
    from: 'Ar-rahman-i-raheem',
    to: 'Ar-Rahman-ir-Raheem',
    page: 'p.14',
    where: 'Day 3, Al-Fatihah ayah 3',
    ruling: 'The basmalah: “use the day 11 form”. The same two words, so the same form.',
  },
  {
    from: 'rab-il aalamin',
    to: 'rabb-il-aalamin',
    page: 'p.13',
    where: 'Day 2, Al-Fatihah ayah 2',
    ruling: '“doubled letters for shadda so change to rabbana, rabbi”; and the hyphen after the article, by your general rule for ال التعريف',
  },
  {
    from: 'Rabana wa laka-l hamd',
    to: 'Rabbana wa laka-l-hamd',
    page: 'p.14',
    where: 'Day 3, standing after rukoo',
    ruling: '“doubled letters for shadda so change to rabbana, rabbi”; and the hyphen after the article, by your general rule for ال التعريف',
  },
  {
    from: 'yawm-i-deen',
    to: 'yawm-id-deen',
    page: 'p.14',
    where: 'Day 3, Al-Fatihah ayah 4',
    ruling: '“doubled letters for shadda”. You had not named this word; you then said: “Keep the two words.”',
  },
  {
    from: 'wa-iayaka',
    to: 'wa-iyyaka',
    page: 'p.15',
    where: 'Day 4, Al-Fatihah ayah 5',
    ruling: '“doubled letters for shadda”: it matches the “Iyyaka” that opens the ayah. You had not named this word; you then said: “Keep the two words.”',
  },
  {
    from: 'Assalamu alikom w rahmatullah',
    to: 'Assalamu alikom wa rahmatullah',
    page: 'p.12',
    where: 'Day 1, the Tasleem',
    ruling: '“And”: “wa”',
  },
  {
    from: 'Takbirat-ul Ihram',
    to: 'Takbeerat-ul-Ihram',
    page: 'p.12',
    where: 'Day 1, the words of the day',
    ruling: '“Takbeerat-”; and the hyphen after the article, by your general rule for ال التعريف',
  },
  {
    from: 'Takbeerat-ul Ihram',
    to: 'Takbeerat-ul-Ihram',
    page: 'p.9',
    where: 'Day 1, the first station',
    ruling: 'Your general rule for ال التعريف: “Write with a hyphen.” You did not name this word.',
  },
  {
    from: 'Yawm-ul Qiyama',
    to: 'Yawm-ul-Qiyama',
    page: 'p.18',
    where: 'Day 9, Assignment',
    ruling: 'Your general rule for ال التعريف: “Write with a hyphen.” You did not name this word.',
  },
  {
    from: 'Al Fatihah',
    to: 'Al-Fatihah',
    page: 'p.13',
    where: 'Day 2, your note on the first two ayat',
    ruling: 'Your general rule for ال التعريف: “Write with a hyphen.”',
  },
  {
    from: 'yuslih-u balakom',
    to: 'yuslih-u balakum',
    page: 'p.19',
    where: 'Day 10, Assignment',
    ruling: '“You can change balakom to balakum.”',
  },
];

/** What he kept as it is, in his words, so that nobody "fixes" it later. */
export const SPELLINGS_KEPT = [
  '“alikom” in “Assalamu alikom”: “too popular to change… alikom will be the odd one out.”',
  '“alayka” and “alayna” in the tashahhud: “agree with what you did.”',
  '“lellah”, “illa-Allah”, “rahmatullah”: “stay as is.”',
  'The long “a” (“aalamin”, “al-aala”, “Subhan”, “Malik”): “stay as is. Too popular to change… not a big deal.”',
  '“Assalamu”, in one word, though your rule for the article would write “As-salamu”: you called “Assalamu alikom” too popular to change. Kept for now, and asked of you.',
];
