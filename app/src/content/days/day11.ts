import type { Day } from '../types.ts';
import {
  ayahGap,
  closingGap,
  foundationsGap,
  hadithGap,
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
    ayahGap(),
    foundationsGap(),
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
    hadithGap(),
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
