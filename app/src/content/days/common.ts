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

/**
 * The texts of Days 1–11, as he decided them on 2026-12-10 (07-decisions §13):
 * every day has an Ayah of the day; the Foundations lesson has texts of its
 * own, which are never used up as the day's Ayah or Hadith; a text is taught
 * once. What he chose is placed; the slots his decision freed hold a
 * proposal, shown in the "still to come" view only, until he chooses.
 */
const DECIDED = '2026-12-10';

/** The Ayah of the day he chose: the Tanzil text, and what is still to come with it. */
export const ayahChosen = (surah: number, ayah: number, src: string): Step => ({
  id: 'ayah',
  tag: 'ayah',
  blocks: [
    { id: 'ayah-text', type: 'quran', status: 'kg', surah, from: ayah, to: ayah, src },
    {
      id: 'ayah-meaning',
      type: 'gap',
      status: 'gap',
      label: 'The meaning of this ayah',
      detail: 'Drafted for your review, then shown here.',
    },
    { id: 'ayah-words', type: 'gap', status: 'gap', label: 'Its common Arabic words' },
    { id: 'ayah-recording', type: 'recording', status: 'gap', label: `The ayah of the day (${surah}:${ayah}), in your voice` },
  ],
});

/** An Ayah of the day proposed for his review: the Tanzil text, framed as a proposal. */
export const ayahProposed = (surah: number, ayah: number, why: string): Step => ({
  id: 'ayah',
  tag: 'ayah',
  blocks: [{ id: 'ayah-proposed', type: 'quran', status: 'kg', surah, from: ayah, to: ayah, proposed: DECIDED, note: why }],
});

/** The Hadith of the day he chose. Its Arabic and meaning are shown to him before they appear. */
export const hadithChosen = (what: string, source: string): Step => ({
  id: 'hadith',
  tag: 'hadith',
  blocks: [
    {
      id: 'hadith-gap',
      type: 'gap',
      status: 'gap',
      label: `Hadith of the day: ${what}`,
      detail: `${source}. Chosen with you on ${DECIDED}. Its Arabic as printed at sunnah.com, and its meaning, are shown to you before they appear here.`,
    },
    { id: 'hadith-words', type: 'gap', status: 'gap', label: 'Its common Arabic words' },
    { id: 'hadith-recording', type: 'recording', status: 'gap', label: 'The hadith of the day, in your voice' },
  ],
});

/** A Hadith of the day proposed for his review, not chosen yet. */
export const hadithProposed = (what: string, source: string, why: string): Step => ({
  id: 'hadith',
  tag: 'hadith',
  blocks: [
    {
      id: 'hadith-proposed',
      type: 'gap',
      status: 'gap',
      label: `Hadith of the day, proposed for your review (${DECIDED}): ${what}`,
      detail: `${source}. Not chosen yet. ${why}`,
    },
  ],
});

/** The Foundations lesson: its topic, placed with him, and the texts it rests on. The lesson is still to be drafted. */
export const foundationsStep = (topic: string, texts?: string): Step => ({
  id: 'foundations',
  tag: 'foundations',
  blocks: [
    {
      id: 'foundations-gap',
      type: 'gap',
      status: 'gap',
      label: `Foundations: ${topic}`,
      detail: `Placed with you on ${DECIDED}. The lesson is to be drafted for your review.`,
    },
    ...(texts ? [{ id: 'foundations-texts', type: 'gap' as const, status: 'gap' as const, label: 'The texts it rests on', detail: texts }] : []),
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
