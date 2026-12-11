import type { Block } from './types.ts';

/**
 * What the learner meets before Day 1 (07-decisions §3).
 *
 * 1. The motto, when the app is opened.
 * 2. Welcome: his congratulations and welcome (not written yet), then the
 *    Virtue of Salah, which he placed here.
 * 3. How Tazakka teaches: the note on gradual teaching (to be drafted for him).
 * 4. The choice of a brother or a sister figure.
 * 5. The install pop-up.
 */

/**
 * The name and the motto, his decision of 2026-12-08: "I no longer want
 * iPray. I like Tazakka from the ayat in Surah Al Aala… the motto would be
 * the ayat from Al Aala 14 through 17… You would display the ayat, and the
 * translation."
 *
 * The Arabic is never typed here. The motto is read from quran.json (the
 * Tanzil text), and the name in Arabic letters is the last word of the first
 * of those ayat.
 *
 * `translation`: one line for each ayah. It was drafted for him in plain
 * wording, and he approved it on 2026-12-08 ("Your motto's translation is
 * approved"). Had it stayed a draft, no built app would show it: a draft is
 * shown on the builder's computer only, marked as a draft.
 */
export const MOTTO: {
  name: string;
  surah: number;
  from: number;
  to: number;
  surahName: string;
  translation: { status: 'draft' | 'published'; approved?: string; lines: string[] };
} = {
  name: 'Tazakka',
  surah: 87,
  from: 14,
  to: 17,
  /** He wrote "Surah Al Aala"; the hyphen is his general rule for the article, given later that day. */
  surahName: 'Al-Aala',
  translation: {
    status: 'published',
    approved: '2026-12-08',
    lines: [
      'Successful indeed is the one who purifies himself,',
      'and remembers the name of his Lord, and prays.',
      'Yet you prefer the life of this world,',
      'while the Hereafter is better and more lasting.',
    ],
  },
};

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
        label: 'How Tazakka teaches',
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
    label: 'Surat Al-’Asr, from your p.20',
    detail:
      'The other ayat of your p.20 have their days: 39:53 on Day 1 and 10:9 on Day 3 (your decision of 2026-12-10), 29:69 on Day 2. Still to place: Surat Al-’Asr (103), suggested for Day 16 (patience) or the closing day. It was recognised by script against the Tanzil text; it is not shown until it has a day.',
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
