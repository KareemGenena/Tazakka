import type { Day } from '../types.ts';
import {
  ayahProposed,
  closingGap,
  foundationsStep,
  hadithProposed,
  milestoneGap,
  newWordsStep,
  prayStep,
  recapStep,
  sourcesGap,
} from './common.ts';

/** Day 11 (pp.19–20). */
export const day11: Day = {
  day: 11,
  steps: [
    recapStep(),
    ayahProposed(26, 80, '“When I am ill, it is He who cures me”: the words of Ibrahim, for the day of visiting a sick person.'),
    foundationsStep(
      'Repentance and istighfar',
      'Your istighfar hadith (Abu Dawud 1518, Ibn Majah 3819), which you kept on 2026-12-10 knowing its grading. As I read your rule of that day, it belongs to this lesson. The lesson can point back to 39:53 (Day 1).',
    ),
    {
      id: 'ikhlas-3-4',
      tag: 'salah',
      blocks: [
        {
          id: 'ikhlas-3-4-hint',
          type: 'text',
          status: 'hint',
          src: 'p.19',
          text: 'Third and fourth ayat of surah “Al-Ikhlas”. Meaning. Sound recording.',
        },
        { id: 'ikhlas-3-4', type: 'phrase', status: 'kg', phrases: ['ikhlas-3', 'ikhlas-4'], fills: 'surah' },
      ],
    },
    {
      id: 'wudu-words',
      tag: 'salah',
      blocks: [
        {
          id: 'wudu-words-text',
          type: 'text',
          status: 'kg',
          src: 'p.19',
          text: 'Before you make wudu, say bismillah. When you are done say Ash-hadu alla ilaha illa-Allah, wa anna Muhammadan abd-ullah-i wa rasooluh. (This is the shahada you said when you accepted Islam, with the words “the servant of Allah” added). Know that washing each organ during wudu erases the sins that organ committed since the last wudu. This includes sins of the eyes, the ears, the hands, the legs. As a human being, you will sin. A righteous servant of Allah will repent after they sin. The doors of [tawbah] never close until your last breath. Never despair of the mercy of Allah, no matter how much you’ve sinned.',
          note: 'Changed on 2026-12-08, as you decided. Before wudu: “bismillah, as in the hadith” (your plan has the whole basmalah). After wudu: the shorter wording of Sahih Muslim 234, and the sentence in brackets reworded as you approved. Your plan has “…w ashadu anna Muhammad-ar-rasool-ullah. (This is the shahada you said when you accepted Islam).”',
        },
        { id: 'wudu-words', type: 'phrase', status: 'kg', phrases: ['bismillah-wudu', 'shahada-wudu'] },
      ],
    },
    prayStep(),
    hadithProposed(
      'Wudu washes away the sins of each part',
      'Muslim 244',
      'The source of your own Day 11 sentence on wudu. Sahih.',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-visit',
          type: 'text',
          status: 'kg',
          src: 'p.20',
          text: 'Visit a sick person. If you go to visit a sick person, 70 thousand angels pray for you that day. Be light in your visit. Carry a gift. The prophet Muhammad, peace be upon him, said: Give gifts and love will spread between you.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [milestoneGap(), closingGap()],
};
