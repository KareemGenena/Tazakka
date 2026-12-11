import type { Day } from '../types.ts';
import {
  ayahProposed,
  closingGap,
  foundationsStep,
  hadithChosen,
  newWordsStep,
  prayStep,
  recapStep,
  sourcesGap,
} from './common.ts';

/** Day 10 (p.19). */
export const day10: Day = {
  day: 10,
  steps: [
    recapStep(),
    ayahProposed(
      2,
      152,
      '“Remember Me, and I will remember you; be grateful to Me.” Beside the assignment: saying Al-hamdulellah after a sneeze is thanks.',
    ),
    foundationsStep('The five rulings'),
    {
      id: 'surah',
      tag: 'salah',
      blocks: [
        {
          id: 'surah-text',
          type: 'text',
          status: 'kg',
          src: 'p.19',
          text: 'In the first two rakaa of any Salah, you should read a surah (chapter) of the Quran, or any ayat you know, after Fatihah. That is, you read Fatihah followed by a surah or some ayat of the Quran in the first and second rakaa of any Salah. You only read Fatihah in the third and fourth rakaa of any Salah. Let’s learn surah “Al-Ikhlas”. It is chapter 112 of the Quran. Al-Ikhlas means The Sincerity. It refers to worshipping Allah alone and not associating any partners with him. It is 4 ayat.',
        },
      ],
    },
    {
      id: 'aloud-detail',
      tag: 'salah',
      blocks: [
        {
          id: 'aloud-detail-gap',
          type: 'gap',
          status: 'gap',
          label: 'Aloud and quietly: the first two rakaa',
          detail: 'The detail you asked to move off Day 1. Decided on 2026-12-07: it is taught here, on Day 10. The wording is still to come.',
          quote: {
            text: 'Explain that the loud/silent applies only to the recitation of Fatihah and surah in the first two rakaa. I think this last piece of information is a bit advanced for right now. Move it a bit later.',
            origin: 'plan',
            src: 'p.8',
          },
        },
      ],
    },
    {
      id: 'ikhlas-1-2',
      tag: 'salah',
      blocks: [
        {
          id: 'ikhlas-1-2-hint',
          type: 'text',
          status: 'hint',
          src: 'p.19',
          text: 'Give the first 2 ayat. Explain meaning. Sound recording.',
        },
        { id: 'ikhlas-1-2', type: 'phrase', status: 'kg', phrases: ['ikhlas-1', 'ikhlas-2'], fills: 'surah' },
      ],
    },
    prayStep(),
    hadithChosen('Al-Ikhlas equals a third of the Quran', 'al-Bukhari 5013, Muslim 811'),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-sneeze',
          type: 'text',
          status: 'kg',
          src: 'p.19',
          text: 'Next time you sneeze, in addition to the common etiquette of covering your sneeze, say Al-hamdulellah after you sneeze. If you hear someone sneeze and say Al-hamdulellah, you say yarhamukum-ullah. This means may Allah have mercy on you. They then should respond yahdeekum-ullah wa yuslih-u balakum. This means may Allah guide you and fix your affairs.',
          note: 'Decided on 2026-12-07: yarhamukum stays as you wrote it. “balakum” follows your ruling of 2026-12-08 (your plan has “balakom”).',
        },
        {
          id: 'assignment-forms',
          type: 'gap',
          status: 'gap',
          label: 'A card, as an FYI: the forms said to a man and to a woman differ',
          detail: 'Decided on 2026-12-07 that it may be added. The wording is still to come.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
