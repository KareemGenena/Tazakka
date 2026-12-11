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

/** Day 9 (pp.18–19). */
export const day09: Day = {
  day: 9,
  steps: [
    recapStep(),
    ayahProposed(72, 18, 'The masjids belong to Allah: for the weekend of praying at the masjid.'),
    foundationsStep('Khushoo’', '23:1–2 as one text (23:2 is in your notes 4).'),
    {
      id: 'serenity',
      tag: 'salah',
      blocks: [
        {
          id: 'serenity-text',
          type: 'text',
          status: 'kg',
          src: 'p.18',
          text: 'Serenity in each station of Salah is a requirement for the validity of Salah. Your body should be still between each station and the next. Your heart and mind should be focused on what you are saying.',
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
          text: "You've learned certain [azkar] to recite after the end of Salah. {{(Remind of what's been covered).}} Now to complete 100, say: لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير. {{Claude, Break it into 4 segments. Explain meaning. Sound recording.}}",
        },
        { id: 'after-salah', type: 'phrase', status: 'kg', phrases: ['tahleel'], fills: 'after' },
      ],
    },
    {
      id: 'sitting-words',
      tag: 'salah',
      blocks: [
        {
          id: 'sitting-words',
          type: 'phrase',
          status: 'kg',
          phrases: ['sitting'],
          fills: 'sitting',
          note: 'Item 3 of Day 9 is blank in your plan (p.18). You decided on 2026-12-07 that the words of this sitting are added here. A line that teaches them is still yours to write.',
        },
      ],
    },
    {
      id: 'aloud-reminder',
      tag: 'salah',
      blocks: [
        {
          id: 'aloud-reminder-gap',
          type: 'gap',
          status: 'gap',
          label: 'A one-line reminder about aloud and quietly',
          detail: 'Decided on 2026-12-07: one line on Day 9, before the visit to the Masjid. The wording is still to come.',
        },
      ],
    },
    prayStep(),
    hadithChosen(
      'What wipes out sins and raises ranks: thorough wudu, many steps to the masjid, waiting for the next Salah',
      'Muslim 251 (your notes 3)',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-masjid',
          type: 'text',
          status: 'kg',
          src: 'p.18',
          text: 'This weekend (or whenever your next free day is), plan to pray all 5 Salah at your local Masjid. The reward of praying in congregation (jama’a) is 27 degrees more than that of praying alone. Every step you take to a Masjid elevates your ranks in the hereafter. Those whose hearts are attached to the Masjid will stand in the shade provided by Allah on the day of judgment (Yawm-ul-Qiyama).',
          note: 'Changed on 2026-12-08, as you decided (“27 degrees.”). Your plan has “27 times more” (p.18). “Yawm-ul-Qiyama” has its second hyphen by your general rule for the article; your plan has “Yawm-ul Qiyama”.',
        },
        {
          id: 'assignment-women',
          type: 'text',
          status: 'kg',
          src: 'p.19',
          text: 'Praying at the Masjid is strongly encouraged for men. Women are free to pray at the Masjid but are not required to. A woman’s Salah at home is not rewarded less than Salah at the Masjid.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
