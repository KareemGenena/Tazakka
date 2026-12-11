import type { Day } from '../types.ts';
import {
  ayahProposed,
  closingGap,
  foundationsStep,
  hadithChosen,
  milestoneGap,
  newWordsStep,
  prayStep,
  recapStep,
  sourcesGap,
} from './common.ts';

/** Day 5 (p.16). */
export const day05: Day = {
  day: 5,
  steps: [
    recapStep(),
    ayahProposed(
      54,
      17,
      'The Quran made easy to remember: for the day Al-Fatihah is complete, and the assignment to listen to it.',
    ),
    foundationsStep('The Hereafter', 'No text of its own yet. It can point back to Al-Fatihah 1:4, said since Day 3.'),
    {
      id: 'fatihah-7',
      tag: 'salah',
      blocks: [
        { id: 'fatihah-7-hint', type: 'text', status: 'hint', src: 'p.16', text: 'Last ayah of Fatihah.' },
        { id: 'fatihah-7', type: 'phrase', status: 'kg', phrases: ['fatihah-7'], fills: 'fatihah' },
      ],
    },
    {
      id: 'ameen',
      tag: 'salah',
      blocks: [
        {
          id: 'ameen-text',
          type: 'text',
          status: 'published',
          approved: '2026-12-08',
          src: 'p.16',
          text: 'Saying Ameen after the Surah ends is a Sunnah (practice of the prophet) but Ameen is not an ayah of the Surah.',
          from: 'Explain that saying Ameen after the Surah ends is a Sunnah (practice of the prophet) but Ameen is not an ayah of the Surah.',
          note: 'Your note without its first two words (“Explain that”). Your instruction of 2026-12-08: “Show it after Fatiha, not as an ayah. Mention it is Sunnah to say Ameen after the Surah ends. Make it clear it’s not an ayah when you design this.”',
        },
        { id: 'ameen', type: 'phrase', status: 'kg', phrases: ['ameen'], fills: 'fatihah' },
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
          src: 'p.16',
          text: 'After finishing Salah, you learned to say أستغفر الله three times. Now say سبحان الله 33 times. {{Explain the meaning.}}',
        },
        { id: 'after-salah', type: 'phrase', status: 'kg', phrases: ['tasbeeh'], fills: 'after', times: 33 },
      ],
    },
    prayStep(),
    hadithChosen(
      '“I have divided the prayer between Myself and My servant”: the Fatihah answered ayah by ayah',
      'Muslim 395, quoted from “Allah the Exalted said”',
    ),
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-app',
          type: 'text',
          status: 'kg',
          src: 'p.16',
          text: 'Download the Quran iOS or Quran Android app [here]. {{(This should ideally be automatic. I mean the app tells if it’s iOS vs android and shows the appropriate link. Find the 2 links below).}}',
        },
        {
          id: 'assignment-links',
          type: 'store-link',
          status: 'kg',
          src: 'p.16',
          android: {
            label: 'Quran for Android - Apps on Google Play',
            url: 'https://play.google.com/store/apps/details?id=com.quran.labs.androidquran',
          },
          ios: {
            label: 'https://apps.apple.com/us/app/quran-by-quran-com-قرآن/id1118663303',
            url: 'https://apps.apple.com/us/app/quran-by-quran-com-%D9%82%D8%B1%D8%A2%D9%86/id1118663303',
          },
        },
        {
          id: 'assignment-play',
          type: 'text',
          status: 'kg',
          src: 'p.16',
          text: 'Select Surah Al-Fatihah, Chapter 1. Play the Surah after selecting the reciter. Try Minshawi Murattal first then explore others.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [milestoneGap(), closingGap()],
};
