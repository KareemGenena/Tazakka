/**
 * The only changes made to Kareem's words. Two kinds, both his decisions:
 *
 *  1. TYPO_FIXES — the typo fixes he approved on 2026-12-07 ("Fix all of
 *     them", 07-decisions §5; the list is 02-content-map §6 item 8).
 *  2. WORDING_CHANGES — changes of wording that follow from his rulings of
 *     2026-12-07 and need no new text: tayammum ("Face and hands.") and
 *     "27 degrees." Made on 2026-12-08, when he pointed out that he had
 *     already decided them.
 *
 * Two more rulings of that day are NOT here yet, because each needs him to
 * look at the Arabic and choose: the words after wudu (Sahih Muslim 234 has
 * two wordings) and the second half of the tashahhud (two routes in
 * al-Bukhari). Until he chooses, his original words stay.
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
  /** His ruling, as recorded in 07-decisions §5. */
  ruling: string;
}

/**
 * Each changes as little as his ruling asks: two words added to one
 * sentence, and one word replaced in two sentences. For his review.
 */
export const WORDING_CHANGES: WordingChange[] = [
  {
    from: 'then wipe over your face. That',
    to: 'then wipe over your face and hands. That',
    page: 'p.11',
    where: 'Day 1, Special Circumstances (tayammum)',
    ruling: 'Face and hands.',
  },
  {
    from: 'The reward is 27 times more for praying in congregation',
    to: 'The reward is 27 degrees more for praying in congregation',
    page: 'p.8',
    where: 'Day 1, your note about the local Masjid',
    ruling: '“27 degrees.”',
  },
  {
    from: 'is 27 times more than that of praying alone',
    to: 'is 27 degrees more than that of praying alone',
    page: 'p.18',
    where: 'Day 9, Assignment',
    ruling: '“27 degrees.”',
  },
];
