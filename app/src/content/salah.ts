import type { Prayer, Slot, Station } from './types.ts';

/**
 * The prayer: its stations, the parts that hold words, and which day fills
 * each part. The table is 02-content-map §3, which Kareem reviewed, with
 * what he settled on 2026-12-08: the words of the sitting between the two
 * sujood (Day 9), and the second part of the tashahhud in the wording of
 * al-Bukhari 3370, whose short closing sentence comes after each of its two
 * long ones (the first and the short one on Day 7, the second on Day 8).
 *
 * Every `name` is in his words (the Stations list, p.9, and the lines that
 * teach each part). The check script verifies them against his plan.
 */

/** What is said in a part until its real words are learned. */
export const PLACEHOLDER = 'hamd';

export const SLOTS: Slot[] = [
  {
    id: 'takbeer',
    name: 'Takbeerat-ul-Ihram',
    fromStart: true,
    parts: [{ phrase: 'takbeer', day: 1 }],
  },
  {
    id: 'fatihah',
    name: 'Fatihah',
    parts: [
      { phrase: 'fatihah-1', day: 2 },
      { phrase: 'fatihah-2', day: 2 },
      { phrase: 'fatihah-3', day: 3 },
      { phrase: 'fatihah-4', day: 3 },
      { phrase: 'fatihah-5', day: 4 },
      { phrase: 'fatihah-6', day: 4 },
      { phrase: 'fatihah-7', day: 5 },
      // Said after the Surah; not an ayah of it (the phrase carries its label).
      { phrase: 'ameen', day: 5 },
    ],
  },
  {
    // Read in the first two rakaa only (p.19). It has no placeholder: before
    // Day 10 it is simply not part of the learner's prayer yet.
    id: 'surah',
    name: 'a surah or some ayat of the Quran',
    parts: [
      { phrase: 'ikhlas-1', day: 10 },
      { phrase: 'ikhlas-2', day: 10 },
      { phrase: 'ikhlas-3', day: 11 },
      { phrase: 'ikhlas-4', day: 11 },
    ],
  },
  { id: 'rukoo', name: 'Rukoo', parts: [{ phrase: 'rukoo', day: 2 }] },
  {
    id: 'rising',
    name: 'Back from rukoo',
    parts: [
      { phrase: 'rising-1', day: 3 },
      { phrase: 'rising-2', day: 3 },
    ],
  },
  { id: 'sujood', name: 'Sujood', parts: [{ phrase: 'sujood', day: 3 }] },
  {
    id: 'sitting',
    name: 'Sit between',
    parts: [{ phrase: 'sitting', day: 9 }],
  },
  {
    id: 'tashahhud-1',
    name: 'the first part of tashahhud',
    parts: [
      { phrase: 'tashahhud-1-1', day: 4 },
      { phrase: 'tashahhud-1-2', day: 6 },
      { phrase: 'tashahhud-1-3', day: 6 },
      { phrase: 'tashahhud-1-4', day: 6 },
    ],
  },
  {
    id: 'tashahhud-2',
    name: 'the second part of tashahhud',
    // In the order it is said: each long sentence, then the closing words.
    parts: [
      { phrase: 'tashahhud-2-1', day: 7 },
      { phrase: 'tashahhud-2-3', day: 7 },
      { phrase: 'tashahhud-2-2', day: 8 },
      { phrase: 'tashahhud-2-3', day: 8 },
    ],
  },
  {
    id: 'tasleem',
    name: 'Tasleem',
    fromStart: true,
    parts: [{ phrase: 'tasleem', day: 1 }],
  },
  {
    // The azkar said after the prayer is finished. No placeholder either.
    id: 'after',
    name: 'After finishing Salah',
    outsidePrayer: true,
    parts: [
      { phrase: 'istighfar', day: 2, times: 3 },
      { phrase: 'tasbeeh', day: 5, times: 33 },
      { phrase: 'hamd', day: 7, times: 33 },
      { phrase: 'takbeer', day: 8, times: 33 },
      { phrase: 'tahleel', day: 9 },
    ],
  },
];

/** The slots that have no placeholder and do not show until their first words are learned. */
export const HIDDEN_UNTIL_LEARNED = ['surah', 'after'];

export const STATIONS: Station[] = [
  { id: 'takbeer', name: 'Takbeerat-ul-Ihram', item: 1, slots: ['takbeer'], picture: 'Takbeerat-ul-Ihram' },
  { id: 'standing', name: 'Hands over chest', item: 2, slots: ['fatihah', 'surah'], picture: 'Hands over chest' },
  { id: 'rukoo', name: 'Rukoo', item: 3, slots: ['rukoo'], picture: 'Rukoo' },
  { id: 'rising', name: 'Back from rukoo', item: 4, slots: ['rising'], picture: 'Back from rukoo' },
  { id: 'sujood', name: 'Sujood', item: 5, slots: ['sujood'], picture: 'Sujood' },
  { id: 'sitting', name: 'Sit between', item: 6, slots: ['sitting'], picture: 'Sit between' },
  { id: 'sujood-2', name: 'Second sujood', item: 7, slots: ['sujood'], picture: 'Second sujood' },
  { id: 'tashahhud', name: 'Sit for tashahhud', item: 10, slots: ['tashahhud-1'], picture: 'Sit for tashahhud' },
  {
    id: 'final-tashahhud',
    name: 'Final tashahhud',
    item: 12,
    slots: ['tashahhud-1', 'tashahhud-2'],
    picture: 'Final tashahhud',
  },
  { id: 'tasleem-right', name: 'Tasleem to the right', item: 13, slots: ['tasleem'], picture: 'Tasleem to the right' },
  { id: 'tasleem-left', name: 'Tasleem to the left', item: 14, slots: ['tasleem'], picture: 'Tasleem to the left' },
  { id: 'after', name: 'After finishing Salah', item: 0, slots: ['after'], picture: '' },
];

/**
 * The five prayers and their rakaa, for the five buttons of Pray.
 *
 * The names are his spellings (p.15). The NUMBERS are not all in his plan:
 * it gives Maghrib as 3 (p.9) and Fajr as 2 (p.15); 4 for Zuhr, Asr and
 * Ishaa is entered here from common knowledge so that the buttons work, and
 * is listed in the Session 2 report for his confirmation. His own hint for
 * teaching the numbers ("Tell the number of rakaa in each of the 5 Salah")
 * is still a "still to come" card on Day 1.
 */
export const PRAYERS: Prayer[] = [
  { id: 'fajr', name: 'Fajr', rakaat: 2 },
  { id: 'zuhr', name: 'Zuhr', rakaat: 4 },
  { id: 'asr', name: 'Asr', rakaat: 4 },
  { id: 'maghrib', name: 'Maghrib', rakaat: 3 },
  { id: 'ishaa', name: 'Ishaa', rakaat: 4 },
];
