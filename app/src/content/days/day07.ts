import type { Day } from '../types.ts';
import { ayahGap, closingGap, foundationsGap, hadithGap, newWordsStep, prayStep, recapStep, sourcesGap } from './common.ts';

/** Day 7 (p.17). */
export const day07: Day = {
  day: 7,
  steps: [
    recapStep(),
    ayahGap(),
    foundationsGap(),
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
          note: 'Decided on 2026-12-07: “Use the narration in Bukhari.” That changes how Days 7 and 8 divide the text. The Arabic is pulled from Bukhari and shown to you in Session 3; until then your three sentences stay as written.',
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
        },
        { id: 'tashahhud-2-1', type: 'phrase', status: 'kg', phrases: ['tashahhud-2-1'], fills: 'tashahhud-2' },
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
    hadithGap(),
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
