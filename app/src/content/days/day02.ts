import type { Day } from '../types.ts';
import { closingGap, foundationsStep, newWordsStep, prayStep, recapStep, sourcesGap } from './common.ts';

/** Day 2 (pp.12–13, and p.20 for its ayah and hadith — the only day he has assigned them for). */
export const day02: Day = {
  day: 2,
  steps: [
    recapStep(),
    {
      id: 'ayah',
      tag: 'ayah',
      blocks: [
        { id: 'ayah-text', type: 'quran', status: 'kg', surah: 29, from: 69, to: 69, src: 'p.20' },
        { id: 'ayah-meaning', type: 'gap', status: 'gap', label: 'The meaning of this ayah' },
        { id: 'ayah-words', type: 'gap', status: 'gap', label: 'Its common Arabic words' },
        { id: 'ayah-recording', type: 'recording', status: 'gap', label: 'The ayah of the day (29:69), in your voice' },
      ],
    },
    foundationsStep('The meaning of the shahada'),
    {
      id: 'ayat',
      tag: 'salah',
      blocks: [
        {
          id: 'ayat-hint',
          type: 'text',
          status: 'hint',
          src: 'p.13',
          text: 'Explain that surah Fatiha is 7 ayat. Explain meaning of “ayah”. Explain that ayat is the plural of ayah.',
        },
      ],
    },
    {
      id: 'fatihah-1-2',
      tag: 'salah',
      blocks: [
        {
          id: 'fatihah-1-2-hint',
          type: 'text',
          status: 'hint',
          src: 'p.13',
          text: 'Bismillah-ir-Rahman-ir-Raheem. Al-hamdulellahi rabb-il-aalamin. Just these 2 ayat of Al-Fatihah.',
          note: 'Decided on 2026-12-07: while standing, the learner recites the ayat learned so far.',
        },
        { id: 'fatihah-1-2', type: 'phrase', status: 'kg', phrases: ['fatihah-1', 'fatihah-2'], fills: 'fatihah' },
      ],
    },
    {
      id: 'rukoo',
      tag: 'salah',
      blocks: [
        { id: 'rukoo', type: 'phrase', status: 'kg', phrases: ['rukoo'], fills: 'rukoo' },
        {
          id: 'replace-hint',
          type: 'text',
          status: 'hint',
          src: 'p.13',
          text: 'Mention clearly where these newly learned words replace placeholders.',
          note: 'Built in: each new phrase says which part of the prayer it fills, and Pray shows it in place. The sentence that says so to the learner is still yours to write or approve.',
        },
      ],
    },
    {
      id: 'after-salah',
      tag: 'salah',
      blocks: [
        {
          id: 'after-salah-hint',
          type: 'text',
          status: 'hint',
          src: 'p.13',
          text: 'Astaghfirullah x 3 after finishing. Explain this is the zikr after finishing Salah. Explain the meaning. This applies to every new word we teach.',
        },
        { id: 'after-salah', type: 'phrase', status: 'kg', phrases: ['istighfar'], fills: 'after', times: 3 },
      ],
    },
    {
      id: 'cleaning',
      tag: 'salah',
      blocks: [
        {
          id: 'cleaning-text',
          type: 'text',
          status: 'kg',
          src: 'p.13',
          text: 'It is sunnah to urinate while seated to avoid splashing of urine on your clothes. After urinating, it is mandatory to clean your private parts. Using tissue paper is sufficient but using water as well is encouraged. Same for defecation. Tissues are sufficient but using water before wiping with tissues is encouraged. Many Muslim households have bidets installed in their bathrooms or have some kind of water-pouring instrument next to the toilet for that purpose. Allah loves those who cleanse and purify themselves.',
        },
      ],
    },
    prayStep(),
    {
      id: 'hadith',
      tag: 'hadith',
      blocks: [
        { id: 'hadith-text', type: 'hadith', status: 'kg', arabic: 'سبعة يظلهم الله في ظله', src: 'p.20' },
        {
          id: 'hadith-full',
          type: 'gap',
          status: 'gap',
          label: 'The full text of this hadith',
          detail: 'Your plan gives its opening words. The whole text is to be pulled from the source and shown to you.',
        },
        { id: 'hadith-meaning', type: 'gap', status: 'gap', label: 'Its meaning' },
        { id: 'hadith-source', type: 'gap', status: 'gap', label: 'Its source' },
        { id: 'hadith-words', type: 'gap', status: 'gap', label: 'Its common Arabic words' },
        { id: 'hadith-recording', type: 'recording', status: 'gap', label: 'The hadith of the day, in your voice' },
      ],
    },
    newWordsStep(),
    {
      id: 'assignment',
      tag: 'assignment',
      blocks: [
        {
          id: 'assignment-parents',
          type: 'text',
          status: 'kg',
          src: 'p.13',
          text: 'If your parents are alive, give them a call. Even better, visit if possible. In Islam, being good to parents is an obligation regardless of their religion. If you have a strained relationship with your parents, make a sincere effort to mend it. Do not return bad treatment to your parents. That is not allowed in Islam. They fed you when you couldn’t hold your hand up. They changed your diapers when you couldn’t clean yourself. They stayed up to care for you. Your mother has even more of a right to good treatment and good company. A man once came to the prophet asking who most deserves his good company. The prophet, peace be upon him, answered: your mother. The man asked: then who? He answered: your mother. The third time, he answered: your mother. The fourth time: your father.',
        },
        sourcesGap(),
      ],
    },
  ],
  complete: [closingGap()],
};
