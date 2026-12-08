import type { Block, Step } from '../types.ts';

/**
 * The steps every day has, whose content is either worked out by the app
 * (Recap, Pray, New words) or still to come (Ayah, Foundations, Hadith,
 * Sources). The labels and details below are plain statements of what is
 * missing — never lesson wording.
 */

/** Recap: one screen, what was learned the day before. Never asks about the assignment. */
export const recapStep = (): Step => ({
  id: 'recap',
  tag: 'recap',
  blocks: [{ id: 'recap', type: 'recap', status: 'kg' }],
});

export const ayahGap = (detail = 'Not chosen yet for this day.'): Step => ({
  id: 'ayah',
  tag: 'ayah',
  blocks: [{ id: 'ayah-gap', type: 'gap', status: 'gap', label: 'Ayah of the day', detail }],
});

export const hadithGap = (detail = 'Not chosen yet for this day.'): Step => ({
  id: 'hadith',
  tag: 'hadith',
  blocks: [{ id: 'hadith-gap', type: 'gap', status: 'gap', label: 'Hadith of the day', detail }],
});

export const foundationsGap = (): Step => ({
  id: 'foundations',
  tag: 'foundations',
  blocks: [
    {
      id: 'foundations-gap',
      type: 'gap',
      status: 'gap',
      label: 'Foundations',
      detail: 'The topic for this day is still to be placed with you.',
    },
  ],
});

/** Pray: the whole prayer with this day's words in place. */
export const prayStep = (): Step => ({
  id: 'pray',
  tag: 'pray',
  blocks: [{ id: 'pray', type: 'salah', status: 'kg', mode: 'day' }],
});

/** New words: the day's small glossary, near the end of the day but not last. */
export const newWordsStep = (): Step => ({
  id: 'new-words',
  tag: 'new-words',
  blocks: [{ id: 'new-words', type: 'new-words', status: 'kg' }],
});

/** The Sources of an assignment: to be pulled from the sources and shown to him. */
export const sourcesGap = (): Block => ({
  id: 'sources-gap',
  type: 'gap',
  status: 'gap',
  label: 'Sources',
  detail: 'The ayah or hadith this assignment comes from, with its text and grading. To be pulled from the sources and shown to you.',
});

/** What every day's closing screen still needs from him. */
export const closingGap = (): Block => ({
  id: 'closing-gap',
  type: 'gap',
  status: 'gap',
  label: 'A closing line for the day',
  detail: 'In your wording.',
});

export const milestoneGap = (): Block => ({
  id: 'milestone-gap',
  type: 'gap',
  status: 'gap',
  label: 'A milestone',
  detail: 'A few words from you at this point, and perhaps a short recorded message.',
});
