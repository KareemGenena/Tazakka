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

/**
 * Day 8 (pp.17–18).
 *
 * The five rulings must not appear before Day 8; they are Day 10's
 * Foundations lesson (placed with him on 2026-12-10).
 */
export const day08: Day = {
  day: 8,
  steps: [
    recapStep(),
    ayahProposed(
      14,
      41,
      'Ibrahim’s duaa for himself, his parents and the believers: a duaa for others, on the day of that assignment, and the day the learner completes the salat “as You sent salat upon Ibrahim”.',
    ),
    foundationsStep(
      'The Prophet ﷺ: his character',
      'Anas’s ten years of serving him (al-Bukhari 6038, Muslim 2309; your notes 4), and 68:4. Your own example of 2026-12-10.',
    ),
    {
      id: 'tashahhud-2-2',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-2-2-hint',
          type: 'text',
          status: 'hint',
          src: 'p.18',
          text: 'Second sentence of the second part of tashahhud: اللهم بارك على محمد وعلى آل محمد كما باركت على آل إبراهيم. Explain meaning. Sound recording.',
          note: 'The card below shows the wording you chose on 2026-12-08. This sentence ends with the short one, “Innaka Hameed-un Majeed”, which Day 7 now teaches (your “Third sentence” line is there). In Pray it follows this sentence.',
        },
        { id: 'tashahhud-2-2', type: 'phrase', status: 'kg', phrases: ['tashahhud-2-2'], fills: 'tashahhud-2' },
      ],
    },
    {
      id: 'tawarruk',
      tag: 'salah',
      blocks: [
        {
          id: 'tawarruk-picture',
          type: 'picture',
          status: 'gap',
          label: 'The sitting of the final tashahhud (tawarruk)',
          figure: true,
          quote: {
            text: 'left foot out underneath the right shin, right foot up against toes which are pointing towards Qibla.',
            origin: 'decisions',
            src: '07 §4',
          },
          note: 'Decided on 2026-12-07: taught on Day 8, mainly by the picture.',
        },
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
          src: 'p.18',
          text: 'After finishing Salah, you learned to say أستغفر الله three times, سبحان الله 33 times, الحمد لله 33 times. Now say الله أكبر 33 times. It means Allah is the greatest.',
        },
        { id: 'after-salah', type: 'phrase', status: 'kg', phrases: ['takbeer'], fills: 'after', times: 33 },
      ],
    },
    prayStep(),
    hadithProposed(
      '“None of you believes until he loves for his brother what he loves for himself”',
      'al-Bukhari 13, Muslim 45',
      'From your notes 9. Beside the assignment of a duaa for someone else.',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-duaa',
          type: 'text',
          status: 'kg',
          src: 'p.18',
          text: 'Make duaa for someone else. When you make duaa for someone else in their absence, an angel responds to your duaa saying: and to you the same. Make duaa for your non-Muslim friends, family or acquaintances that Allah guide them to Islam.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [milestoneGap(), closingGap()],
};
