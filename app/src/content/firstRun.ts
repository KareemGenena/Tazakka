import type { Block } from './types.ts';

/**
 * What the learner meets before Day 1 (07-decisions §3).
 *
 * 1. The motto, for about a second, when the app is opened.
 * 2. Welcome: his congratulations and welcome (not written yet), then the
 *    Virtue of Salah, which he placed here.
 * 3. How iPray teaches: the note on gradual teaching (to be drafted for him).
 * 4. The choice of a brother or a sister figure.
 * 5. The install pop-up.
 */

/** The name and the hadith it is taken from, as he typed them (p.3). */
export const MOTTO = {
  name: 'iPray',
  arabicName: 'أصلي',
  hadith: 'صلوا كما رأيتموني أصلي',
  src: 'p.3',
} as const;

export interface FirstRunPage {
  id: string;
  /** A heading of his own, when he gave one. */
  title?: string;
  blocks: Block[];
}

export const WELCOME_PAGES: FirstRunPage[] = [
  {
    id: 'welcome',
    blocks: [
      {
        id: 'welcome-gap',
        type: 'gap',
        status: 'gap',
        label: 'Welcome',
        detail: 'Your congratulations and welcome to the New Muslim: a paragraph or two. Yours to write.',
      },
    ],
  },
  {
    id: 'virtue',
    title: 'Virtue of Salah',
    blocks: [
      {
        id: 'virtue-1',
        type: 'text',
        status: 'kg',
        src: 'p.7',
        text: 'Salah is a life-long journey. If you are a New Muslim, you will spend some time learning the movements and words of Salah, then the real journey begins. If performed with a present heart, Salah cleanses your soul. You begin by saying Allah-u Akbar which means Allah is the greatest. Feel that meaning in your heart as you begin your Salah. Make Allah bigger in your heart than any distracting thoughts. Dwell on each movement and reflect on each word you say. This is the path to a fruitful Salah. The fruit of Salah is peace of mind and soul, steadfastness and resolve in the face of hardship, forgiveness of sins, and a great reward in the hereafter.',
      },
      {
        id: 'virtue-2',
        type: 'text',
        status: 'kg',
        src: 'p.7',
        text: 'The virtue of Salah is mentioned in several verses of the Quran and several hadith’s of the prophet Muhammad, peace be upon him. In chapter 70 of the Quran (verses 19-23), Allah says (interpretation of the meaning): “Indeed the human being was created anxious. When touched by hardship, impatient. When touched by ease, stingy and afraid to spend. Except those who observe Salah. And are constant in doing so.”',
      },
      {
        id: 'virtue-3',
        type: 'text',
        status: 'kg',
        src: 'p.7',
        text: 'The prophet Muhammad, peace be upon him, likened praying Salah 5 times everyday to taking a shower 5 times everyday. Salah wipes a person’s sins. The reward for voluntary Salah beyond the 5 daily obligated Salah is beyond imagination. In chapter 32 of the Quran (verse 17), Allah says that He has hidden an unimaginable reward for those who used to pray voluntary Salah at night (Qiyam).',
      },
      {
        id: 'virtue-4',
        type: 'text',
        status: 'kg',
        src: 'p.7',
        text: 'Dear brother or sister, take this piece of advice. Arrange your day around Salah. Don’t fit Salah between your chores. FYI, Salah and Salat are two Arabic dialects for this word. Namaz is used in several Muslim countries to refer to the Islamic prayer. If you hear any of those in your local Masjid, they are referring to the same thing.',
      },
    ],
  },
  {
    id: 'gradual',
    blocks: [
      {
        id: 'gradual-gap',
        type: 'gap',
        status: 'gap',
        label: 'How iPray teaches',
        detail:
          'A clear note that the app teaches gradually and leaves pieces out of the early days on purpose, with an example. To be drafted for your review.',
        quote: {
          text: 'Wiping over sock for 1 vs 3 days is one of many examples',
          origin: 'decisions',
          src: '07 §3',
        },
      },
      {
        id: 'gradual-plan',
        type: 'text',
        status: 'hint',
        src: 'p.2',
        text: 'This app intentionally leaves out information in the beginning, and adds it gradually.',
      },
    ],
  },
];

/** Shown in the Library (author view): what his plan holds that has no place yet. */
export const NOT_YET_PLACED: Block[] = [
  {
    id: 'unplaced-ayat',
    type: 'gap',
    status: 'gap',
    label: 'Three ayat from your p.20',
    detail:
      'Only Day 2’s ayah is assigned (29:69). Still to place: 39:53 (your page has “Day 1” written after it; Day 1’s ayah is to be decided), 10:9 (you typed its first part), and Surat Al-’Asr (103). Each was recognised by script against the Tanzil text; none is shown until it has a day.',
  },
  {
    id: 'unplaced-hadith',
    type: 'hadith',
    status: 'kg',
    src: 'p.20',
    arabic:
      'احفظ الله يحفظك احفظ الله تجده تجاهك إذا سألت فاسأل الله وإذا استعنت فاستعن بالله واعلم أن الأمة لو اجتمعوا على أن ينفعوك',
    note: 'The first hadith on your p.20. It has no day written after it.',
  },
  {
    id: 'unplaced-memorization',
    type: 'text',
    status: 'hint',
    src: 'p.20',
    text: 'Copy Tarteel AI with the small sura\'s.',
    note: 'Quran Memorization. Decided on 2026-12-07: hide and reveal for now; it has no day yet.',
  },
];
