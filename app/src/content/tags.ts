import type { Tag } from './types.ts';

/**
 * The tags a step can carry, in their working order.
 *
 * The names and the order are a PROPOSAL awaiting Kareem's confirmation
 * (07-decisions §2 and §10.1), which is why they live here as data and not in
 * the code: renaming a tag or moving it is an edit to this list and nothing
 * else. `holds` is the wording of the table in 07-decisions §2.
 *
 * Already settled by him: it is "Pray", not "Pray it"; "New words" is the
 * day's small glossary, near the end of the day but not last; the words of
 * the prayer belong to the Salah steps.
 */
export const TAGS: Tag[] = [
  { id: 'recap', name: 'Recap', holds: 'One screen: what was learned the day before' },
  { id: 'ayah', name: 'Ayah', holds: 'The Ayah of the day' },
  { id: 'foundations', name: 'Foundations', holds: 'The day’s lesson' },
  {
    id: 'salah',
    name: 'Salah',
    holds: 'Everything about the prayer that day: its new words and its practical part',
  },
  { id: 'pray', name: 'Pray', holds: 'The whole prayer, with today’s words in place' },
  { id: 'hadith', name: 'Hadith', holds: 'The Hadith of the day' },
  { id: 'new-words', name: 'New words', holds: 'The day’s small glossary' },
  { id: 'assignment', name: 'Assignment', holds: 'The deed and its Sources' },
];

/** Names he has set, kept as data for the same reason. */
export const LABELS = {
  /** The closed card. Not "Good to know", which "makes it sound like it's less important". */
  specialCircumstances: 'Special Circumstances',
  /** The practice screen and its tag. Not "Pray it". */
  pray: 'Pray',
} as const;
