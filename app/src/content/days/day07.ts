import type { Day } from '../types.ts';
import {
  ayahProposed,
  closingGap,
  foundationsStep,
  hadithProposed,
  newWordsStep,
  prayStep,
  recapStep,
  sourcesGap,
} from './common.ts';

/** Day 7 (p.17). */
export const day07: Day = {
  day: 7,
  steps: [
    recapStep(),
    ayahProposed(
      7,
      31,
      'Manners of eating, for the day of the eating assignment: eat and drink, and do not waste. It also says to take your adornment at every masjid.',
    ),
    foundationsStep(
      'The Prophet ﷺ: his early life',
      '33:56, and Muslim 408 (“Whoever sends salat upon me once, Allah sends salat upon him ten times”): why the words learned today are said, and what they bring. Moved here from the Ayah and Hadith of the day, as I read your answer “we’re moving things around”.',
    ),
    {
      id: 'tashahhud-2',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-2-hint',
          type: 'text',
          status: 'hint',
          src: 'p.17',
          text: 'Explain that we will break the second part of tashahhud into three sentences. Two long and one short.',
          note: 'You chose the wording of al-Bukhari 3370 on 2026-12-08. In it the short sentence comes after each of the two long ones, so, as you agreed that day: Day 7 teaches the first long sentence and the short one; Day 8 teaches the second long sentence.',
        },
      ],
    },
    {
      id: 'tashahhud-2-1',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-2-1-hint',
          type: 'text',
          status: 'hint',
          src: 'p.17',
          text: 'Give the first sentence: اللهم صل على محمد وعلى آل محمد كما صليت على آل إبراهيم. Explain the meaning. Sound recording.',
          note: 'The card below shows the wording you chose on 2026-12-08: “على إبراهيم وعلى آل إبراهيم”.',
        },
        { id: 'tashahhud-2-1', type: 'phrase', status: 'kg', phrases: ['tashahhud-2-1'], fills: 'tashahhud-2' },
      ],
    },
    {
      id: 'tashahhud-2-3',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-2-3-hint',
          type: 'text',
          status: 'hint',
          src: 'p.18',
          text: 'Third sentence. إنك حميد مجيد. Explain meaning. Sound recording.',
          note: 'Your plan has this line on Day 8. Moved to Day 7, as you agreed on 2026-12-08: in the wording you chose, these words close the first long sentence, and the second.',
        },
        { id: 'tashahhud-2-3', type: 'phrase', status: 'kg', phrases: ['tashahhud-2-3'], fills: 'tashahhud-2' },
      ],
    },
    {
      id: 'after-salah',
      tag: 'salah',
      blocks: [
        {
          id: 'after-salah-text',
          type: 'text',
          status: 'kg',
          src: 'p.17',
          text: 'After finishing Salah, you learned to say أستغفر الله three times and سبحان الله 33 times. Now say الحمد لله 33 times. It means praise belongs to Allah.',
        },
        { id: 'after-salah', type: 'phrase', status: 'kg', phrases: ['hamd'], fills: 'after', times: 33 },
      ],
    },
    prayStep(),
    hadithProposed(
      '“The merciful are shown mercy by the All-Merciful”',
      'al-Tirmidhi 1924 (Darussalam: hasan)',
      'Manners: mercy to everyone on earth.',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-right-hand',
          type: 'text',
          status: 'kg',
          src: 'p.17',
          text: 'Eat with your right hand. This is a sunnah of the prophet Muhammad, peace be upon him. Sunnah means way in the Arabic language. In Islamic context, it is something the prophet did, said or endorsed. Be mindful of that as you eat or drink. If you are a leftie, consciously practice this new habit and soon it will become second nature in shaa Allah. Saying bismillah بسم الله before you eat is another Sunnah. It means “In the name of Allah”. Muslims say bismillah essentially before everything they do. I eat in the name of Allah. I drink in the name of Allah. I ride my car in the name of Allah, etc.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
