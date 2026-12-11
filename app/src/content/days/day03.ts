import type { Day } from '../types.ts';
import {
  ayahChosen,
  closingGap,
  foundationsStep,
  hadithProposed,
  newWordsStep,
  prayStep,
  recapStep,
  sourcesGap,
} from './common.ts';

/** Day 3 (p.14). */
export const day03: Day = {
  day: 3,
  steps: [
    recapStep(),
    ayahChosen(10, 9, 'p.20; chosen 2026-12-10'),
    foundationsStep('The six pillars of iman', 'The hadith of Jibril, the part on iman (Muslim 8).'),
    {
      id: 'fatihah-3-4',
      tag: 'salah',
      blocks: [
        {
          id: 'fatihah-3-4-hint',
          type: 'text',
          status: 'hint',
          src: 'p.14',
          text: 'Ar-Rahman-ir-Raheem. Malik-i yawm-id-deen. These 2 ayat. Play sound recording. Give meaning.',
        },
        { id: 'fatihah-3-4', type: 'phrase', status: 'kg', phrases: ['fatihah-3', 'fatihah-4'], fills: 'fatihah' },
      ],
    },
    {
      id: 'rising',
      tag: 'salah',
      blocks: [
        {
          id: 'rising-hint',
          type: 'text',
          status: 'hint',
          src: 'p.14',
          text: 'Sami-a Allah-u liman hamidah. Rabbana wa laka-l-hamd. Getting up from rukoo. Explain that if you are praying behind an imam, He will say the first, you say the second. Play sound recording. Give meaning.',
        },
        { id: 'rising', type: 'phrase', status: 'kg', phrases: ['rising-1', 'rising-2'], fills: 'rising' },
      ],
    },
    {
      id: 'sujood',
      tag: 'salah',
      blocks: [
        {
          id: 'sujood-hint',
          type: 'text',
          status: 'hint',
          src: 'p.14',
          text: 'Subhan-a-rabbi-al-aala. For sujood. Sound and meaning.',
        },
        { id: 'sujood', type: 'phrase', status: 'kg', phrases: ['sujood'], fills: 'sujood' },
      ],
    },
    {
      id: 'sujood-tip',
      tag: 'salah',
      blocks: [
        {
          id: 'sujood-tip',
          type: 'text',
          status: 'published',
          approved: '2026-12-08',
          src: 'p.14',
          text: 'Sujood is the closest you will get to Allah. Stay a while. Praise Allah. Ask for your needs.',
          from: 'Give the tip. Sujood is the closest you will get to Allah. Stay a while. Praise Allah. Ask for your needs. Show the corresponding Hadith. أقرب ما يكون العبد من ربه وهو ساجد. Give its source.',
          note: 'Written up from your note; you approved it on 2026-12-08. The four sentences are yours, unchanged.',
        },
        {
          id: 'sujood-tip-hadith',
          type: 'hadith',
          status: 'published',
          approved: '2026-12-08',
          azkar: 'closest-in-sujood',
          intro: 'The Prophet, peace be upon him, said:',
          translation: 'The closest a servant is to his Lord is while he is in sujood, so make much duaa.',
          source: 'Sahih Muslim 482',
          note: 'The hadith your note asks for, copied from Sahih Muslim 482 with its marks. You typed it as far as “وهو ساجد”; it goes on with two more words, “فأكثروا الدعاء”. The translation was drafted for you; you approved it on 2026-12-08.',
        },
      ],
    },
    {
      id: 'ghusl',
      tag: 'salah',
      blocks: [
        {
          id: 'ghusl-text',
          type: 'text',
          status: 'kg',
          src: 'p.14',
          text: 'Restoring your state of [tahara] sometimes requires [ghusl]. After intercourse or ejaculation, wudu is not enough. When a woman’s menstrual cycle or her post-partum bleeding stops, she needs to perform ghusl to restore her tahara. A shower with the intention of restoring tahara followed by wudu is sufficient. However, the more complete way involves 6 steps. One, washing both hands. Two, washing the private parts. Three, making wudu. Four, washing the head and hair. Five, washing the right side of the body. Six, washing the left side of the body. A woman who has braided her hair does not need to undo the braids for ghusl after intercourse, but does need to undo the braids and wash her hair for ghusl after the menstrual or postpartum bleeding stops.',
        },
      ],
    },
    prayStep(),
    hadithProposed(
      '“The Muslim is the one from whose tongue and hand the Muslims are safe”',
      'al-Bukhari 10, Muslim 40',
      'Manners. It sits beside the day’s assignment (charity, help, withholding harm) without being its source.',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-charity',
          type: 'text',
          status: 'kg',
          src: 'p.14',
          text: 'Pay charity to a person in need. If you have no money to give, physically assist someone who needs help. If you can’t do that, withhold your evil from other people. {{(find a better translation to كف أذاك عن الناس).}} On the day of judgment, a person will stand in the shade of his charity. In this dunya (worldly life), when you spend in charity, Allah spends on you. If you physically assist a person until their task is complete, Allah makes your feet steady on the [Sirat], the bridge which crosses to Heaven on the day of Judgment.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
