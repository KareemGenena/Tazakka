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

/** Day 4 (p.15). */
export const day04: Day = {
  day: 4,
  steps: [
    recapStep(),
    ayahProposed(
      2,
      172,
      'Eat of the good things Allah has provided, and thank Him, “if it is Him you worship”: the same word as Al-Fatihah 1:5, learned today. It sits beside the assignment on halal income.',
    ),
    foundationsStep('The purpose of life', '51:56 (your notes 9).'),
    {
      id: 'fatihah-5-6',
      tag: 'salah',
      blocks: [
        {
          id: 'fatihah-5-6-hint',
          type: 'text',
          status: 'hint',
          src: 'p.15',
          text: 'Iyyaka na’budu wa-iyyaka nasta’een. Ihdina-s-sirat-al-mustaqeem. These 2 ayat. Sound and meaning.',
        },
        { id: 'fatihah-5-6', type: 'phrase', status: 'kg', phrases: ['fatihah-5', 'fatihah-6'], fills: 'fatihah' },
      ],
    },
    {
      id: 'tashahhud-parts',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-parts-hint',
          type: 'text',
          status: 'hint',
          src: 'p.15',
          text: 'Explain that tashahhud is 2 parts. Both parts are read when it’s the final tashahhud (even if it’s also the only tashahhud such as Fajr). Only the first part is read if it is not the final tashahhud. For example, in Fajr Salah, there is only one tashahhud after the second rakaa. You read both parts. In the other 4 Salah (Zuhr, Asr, Maghrib, Ishaa), you read the first part in the first tashahhud after the first 2 rakaa’s, and you read the 2 parts in the final tashahhud.',
          note: 'Decided on 2026-12-07: an “Explain that…” line is turned into lesson wording, keeping your sentences, for your review.',
        },
      ],
    },
    {
      id: 'tashahhud-1-1',
      tag: 'salah',
      blocks: [
        {
          id: 'tashahhud-1-1-hint',
          type: 'text',
          status: 'hint',
          src: 'p.15',
          text: 'Explain that the first part of tashahhud is 4 sentences. Teach the first sentence. التحيات لله والصلوات والطيبات. Explain meaning.',
        },
        { id: 'tashahhud-1-1', type: 'phrase', status: 'kg', phrases: ['tashahhud-1-1'], fills: 'tashahhud-1' },
      ],
    },
    prayStep(),
    hadithChosen('“Actions are only by intentions”', 'al-Bukhari 1, Muslim 1907'),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-intention',
          type: 'text',
          status: 'kg',
          src: 'p.15',
          text: 'As you go to work, make the intention of earning Halal income to provide for yourself and your family. Halal means permissible by Allah. It is the opposite of Haram (forbidden by Allah). For example, stealing is Haram. There are several good intentions you could make going to work depending on what you do. Your intention (Niyyah in Arabic) could be to help people, to be a good ambassador of Islam, becoming an asset for the Muslim nation (Ummah in Arabic), etc. With that, going to work becomes an act of worship and Allah rewards you for just going to work. Same applies to studying and learning. This concept extends to essentially everything you do in your life. Your daily chores can turn into acts of worship rewarded by Allah. Even sleeping with your spouse is rewarded by Allah. When the companions of the prophet asked how that could be, he explained that fulfilling one’s desire is rewarded by Allah when done in the way He made permissible, with a spouse.',
        },
        {
          id: 'assignment-ikhlas',
          type: 'text',
          status: 'kg',
          src: 'p.15',
          text: 'Allah only accepts what is sincere for his sake. This sincerity is called [ikhlas]. The love of recognition is innate to us human beings. Purifying your actions from that desire to be recognized is a life-long endeavor. If you volunteer at a school to be known as a good person, or donate to a hospital to get your name on a plaque, that is all you will get. You will find no reward on the day of judgment. You already cashed it out.',
        },
        {
          id: 'assignment-niyyah',
          type: 'text',
          status: 'kg',
          src: 'p.15',
          text: 'Make sure you review your Niyyah with everything that you do. Why are you reading this today?',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
