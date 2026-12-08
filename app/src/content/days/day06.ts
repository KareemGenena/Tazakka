import type { Day } from '../types.ts';
import { ayahGap, closingGap, foundationsGap, hadithGap, newWordsStep, prayStep, recapStep, sourcesGap } from './common.ts';

/** Day 6 (p.16). */
export const day06: Day = {
  day: 6,
  steps: [
    recapStep(),
    ayahGap(),
    foundationsGap(),
    {
      id: 'tashahhud-1-2',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-1-2-hint',
          type: 'text',
          status: 'hint',
          src: 'p.16',
          text: 'Second sentence of the first part of tashahhud. السلام عليك أيها النبي ورحمة الله وبركاته. Explain meaning.',
          note: 'Still open (07 §10.5): whether Day 6 keeps all three sentences or one moves to a lighter day.',
        },
        { id: 'tashahhud-1-2', type: 'phrase', status: 'kg', phrases: ['tashahhud-1-2'], fills: 'tashahhud-1' },
      ],
    },
    {
      id: 'tashahhud-1-3',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-1-3-hint',
          type: 'text',
          status: 'hint',
          src: 'p.16',
          text: 'Third sentence of the first part of tashahhud. السلام علينا وعلى عباد الله الصالحين.',
        },
        { id: 'tashahhud-1-3', type: 'phrase', status: 'kg', phrases: ['tashahhud-1-3'], fills: 'tashahhud-1' },
      ],
    },
    {
      id: 'tashahhud-1-4',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-1-4-hint',
          type: 'text',
          status: 'hint',
          src: 'p.16',
          text: 'Fourth sentence. أشهد ألا إله إلا الله وأشهد أن محمدا عبده ورسوله.',
        },
        { id: 'tashahhud-1-4', type: 'phrase', status: 'kg', phrases: ['tashahhud-1-4'], fills: 'tashahhud-1' },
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
          id: 'assignment-duaa',
          type: 'text',
          status: 'kg',
          src: 'p.16',
          text: 'Make duaa. Duaa is the Arabic word for supplication to Allah. The word originally means to call upon in the Arabic language. In Islamic context, it means to call upon Allah asking for something. Allah the exalted addresses prophet Muhammad in the Quran in Chapter 2 of the Quran (verse 186) saying: “And if my slaves ask you about me, I am near. I respond to those who call upon me”. Allah hears your duaa in any language you make. Know in your heart that He hears you, He knows what is best for you, and He knows when to give it to you. Trust His wisdom more than yours. You can raise your hands with palms facing upward as you make duaa. Even better, make sujood then ask Allah. Sujood is the closest you will get to Allah. Ask Allah for your needs, and ask Him to bless and maintain what He has already given you.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
