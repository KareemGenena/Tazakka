/**
 * The shape of Tazakka's content.
 *
 * Everything a learner reads is data in this folder, in typed blocks, and
 * every block says where it stands (`Status`). The one rule the whole app is
 * built around: ONLY Kareem's finished words (`kg`) and what he has reviewed
 * and approved (`published`) are shown as lesson text. His hints and the gaps
 * are shown as "still to come" cards, so the running app shows what is there
 * and what is missing. A `draft` is shown on the builder's computer only,
 * marked as a draft, and never in a built app.
 *
 * `scripts/check-content.mjs` proves the rule mechanically: every `kg` and
 * `hint` string must be found letter for letter in his .docx (after the
 * changes he decided, listed in typoFixes.ts), every `published` piece must
 * carry the day he approved it, and every paragraph of the .docx's Content
 * section must be accounted for.
 */

export type Status =
  /** Kareem's finished words, exactly as he wrote them. */
  | 'kg'
  /** His note of what to write. Shown as a "still to come" card that quotes it. */
  | 'hint'
  /** Missing. Shown as a "still to come" card. */
  | 'gap'
  /** Drafted for his review. Never shown in a built app. */
  | 'draft'
  /** Reviewed and approved by him. Carries the day he approved it. */
  | 'published';

/** Where a quotation of his comes from. */
export type Origin =
  /** "iPray Initial Plan and Content Skeleton" (.docx). `src` is the PDF page. */
  | 'plan'
  /** His answers of 2026-12-07, recorded in docs/planning/07-decisions.md. */
  | 'decisions';

/**
 * Text written by Kareem.
 *
 * Two kinds of markup may appear inside it, and nothing else:
 *  - `[word]` — his own square brackets around an Arabic-origin word. The
 *    app shows the word as a glossary term, without the brackets.
 *  - `{{ … }}` — added around a sentence of his that is an instruction to
 *    Claude sitting inside a finished paragraph ("(find a better translation
 *    to …)"). It is shown as his note, not as lesson text. The braces are the
 *    only characters added; what is between them is his, letter for letter.
 */
export type KgText = string;

interface Base {
  /** Unique within its day. */
  id: string;
  /** A note for Kareem, shown in the author view only. Never lesson text. */
  note?: string;
}

/** A paragraph. `hint`: the text is his note, quoted in a "still to come" card. */
export interface TextBlock extends Base {
  type: 'text';
  status: 'kg' | 'hint' | 'draft' | 'published';
  text: KgText;
  origin?: Origin;
  /** Page of his plan, or section of 07-decisions. */
  src?: string;
  /** `published`: the day he approved the text (2026-12-08). */
  approved?: string;
  /** `published`: the note of his plan the text was written up from, letter for letter. */
  from?: KgText;
}

export interface ListItem {
  text: KgText;
  /** A labelled box for the picture that belongs beside this item. */
  picture?: string;
}

export interface ListBlock extends Base {
  type: 'list';
  status: 'kg' | 'hint' | 'draft' | 'published';
  ordered: boolean;
  items: ListItem[];
  src?: string;
}

/** Something missing, with no note of his to quote — or with a decision of his to quote. */
export interface GapBlock extends Base {
  type: 'gap';
  status: 'gap';
  /** What is missing, as a short label: "Ayah of the day". */
  label: string;
  /** A plain fact about it. Not lesson wording. */
  detail?: string;
  /** His own words about it. */
  quote?: { text: string; origin: Origin; src?: string };
}

/** One or more phrases from the master table (`phrases.ts`), as cards. */
export interface PhraseBlock extends Base {
  type: 'phrase';
  status: 'kg';
  phrases: string[];
  /** The slot of the prayer these words fill, when they replace the placeholder. */
  fills?: string;
  /** How many times it is said, when he gave a number. */
  times?: number;
}

/** Quran text, pulled from the Tanzil Uthmani text by script. Never typed. */
export interface QuranBlock extends Base {
  type: 'quran';
  status: 'kg';
  surah: number;
  from: number;
  to: number;
  src?: string;
  /**
   * The day it was proposed for his review. A proposed ayah is not chosen
   * yet: it shows only in the "still to come" view, framed as a proposal,
   * and `note` says why it was proposed.
   */
  proposed?: string;
}

/**
 * A hadith. `kg`: the Arabic exactly as he typed it in his plan (`arabic`).
 * `published`: the text as printed at its source, cut by script (`azkar` is
 * its id in azkar.json), with the translation and the reference he approved.
 */
export interface HadithBlock extends Base {
  type: 'hadith';
  status: 'kg' | 'published';
  arabic?: string;
  azkar?: string;
  /** The line that introduces it. */
  intro?: string;
  translation?: string;
  /** "Sahih Muslim 482". */
  source?: string;
  approved?: string;
  src?: string;
}

/** A station of the prayer, from `salah.ts`. */
export interface StationBlock extends Base {
  type: 'station';
  status: 'kg';
  station: string;
}

/** A run of stations shown small, in one line (his "sequence in one line", p.9). */
export interface FilmstripBlock extends Base {
  type: 'filmstrip';
  status: 'kg';
  stations: string[];
}

/** A labelled box for a picture still to be made. */
export interface PictureBlock extends Base {
  type: 'picture';
  status: 'gap';
  label: string;
  /** True when the brother set and the sister set each need their own picture. */
  figure?: boolean;
  /** His own description of the picture, when he gave one. */
  quote?: { text: string; origin: Origin; src?: string };
}

/** A labelled box for a recording still to be made. */
export interface RecordingBlock extends Base {
  type: 'recording';
  status: 'gap';
  label: string;
}

/** A labelled box for a tool that a later session builds. */
export interface ToolBlock extends Base {
  type: 'tool';
  status: 'gap';
  tool: 'prayer-times' | 'qibla' | 'reminder' | 'sign-in' | 'illustration';
  label: string;
}

/** The link to the Quran app, chosen for the learner's phone. Both links are his. */
export interface StoreLinkBlock extends Base {
  type: 'store-link';
  status: 'kg';
  android: { label: string; url: string };
  ios: { label: string; url: string };
  src?: string;
}

/** A closed card. Its name comes from `labels.specialCircumstances`. */
export interface SpecialBlock extends Base {
  type: 'special';
  status: 'kg';
  blocks: Block[];
}

/** The whole prayer as a row of stations. */
export interface SalahBlock extends Base {
  type: 'salah';
  status: 'kg';
  /** `complete`: every word of the finished prayer. `day`: the words in place on this day. */
  mode: 'complete' | 'day';
}

/** What was learned the day before. Worked out from the day before; holds no text of its own. */
export interface RecapBlock extends Base {
  type: 'recap';
  status: 'kg';
}

/** The day's small glossary. Worked out from the glossary; holds no text of its own. */
export interface NewWordsBlock extends Base {
  type: 'new-words';
  status: 'kg';
}

/** A note for Kareem on its own line. Author view only. */
export interface NoteBlock extends Base {
  type: 'note';
  text: string;
  quote?: { text: string; origin: Origin; src?: string };
}

export type Block =
  | TextBlock
  | ListBlock
  | GapBlock
  | PhraseBlock
  | QuranBlock
  | HadithBlock
  | StationBlock
  | FilmstripBlock
  | PictureBlock
  | RecordingBlock
  | ToolBlock
  | StoreLinkBlock
  | SpecialBlock
  | SalahBlock
  | RecapBlock
  | NewWordsBlock
  | NoteBlock;

/** One screen of a day, with Back / Next. */
export interface Step {
  id: string;
  /** A tag id from `tags.ts`. */
  tag: string;
  /** A heading of his own, when he gave one. Never a title written for him. */
  title?: string;
  blocks: Block[];
}

export interface Day {
  day: number;
  steps: Step[];
  /** Shown when the day is completed. */
  complete?: Block[];
}

export interface Tag {
  id: string;
  name: string;
  /** What it holds, as recorded in 07-decisions §2. Author view only. */
  holds: string;
}

/**
 * One line of the master table of ayat and azkar, as he approved it on
 * 2026-12-08. The Arabic is never stored here: an ayah is looked up in
 * quran.json (the Tanzil text), a zikr in azkar.json (cut by script from its
 * hadith as printed at sunnah.com), both by this line's id.
 */
export interface Phrase {
  id: string;
  quran?: { surah: number; ayah: number };
  /** The transliteration shown, in his one style. */
  translit: string;
  /** The translation shown. */
  meaning: string;
  /**
   * What his plan itself holds for this line, letter for letter (after the
   * changes he decided). Checked against the plan. Where `translit` or
   * `meaning` above equals it, the words are his; where it differs or is
   * absent, they are a draft he approved, or words he gave in his review.
   */
  plan?: { arabic?: string; translit?: string; meaning?: string };
  /** Words he gave himself in his review of 2026-12-08 (not in his plan, not a draft). */
  reviewed?: { translit?: boolean; meaning?: boolean };
  /** Where in his plan the line is taught. Absent: the line is not in his plan. */
  src?: string;
  /** A small tag on its card ("not an ayah"). */
  label?: string;
  /** A sentence shown under the words wherever they appear. Approved by him. */
  remark?: KgText;
  note?: string;
}

/** A part of the prayer that holds words. */
export interface Slot {
  id: string;
  /** In his words. */
  name: string;
  /** The words that fill it, in order, each with the day that teaches it. */
  parts: SlotPart[];
  /** True for the two slots that hold their real words from Day 1. */
  fromStart?: boolean;
  /** Shown when the plan gives this slot no words at all. */
  gap?: string;
  /** Left out of the count of "parts in their real words" (the azkar after Salah). */
  outsidePrayer?: boolean;
}

export interface SlotPart {
  phrase: string;
  day: number;
  times?: number;
}

export interface Station {
  id: string;
  /** His name for it in the Stations list. */
  name: string;
  /** Its number in his list (1–14). */
  item: number;
  /** The slots said in it, in order. */
  slots: string[];
  /** The label of its picture box. */
  picture: string;
  /** How to do it, in his words. None is written yet: the app shows "still to come". */
  caption?: KgText;
}

export interface Prayer {
  id: string;
  /** His spelling. */
  name: string;
  rakaat: 2 | 3 | 4;
}

export interface GlossaryEntry {
  id: string;
  /** The headword, in his spelling. */
  term: string;
  /** Every spelling of it in his text. Matched as whole words, case as written here. */
  forms: string[];
  /**
   * The meaning, short enough to sit inline. Either a run of his own words,
   * lifted from the sentence in `quote`, or a line he approved in his review
   * of the glossary (`approved` then carries the day). Absent = "meaning to come".
   */
  meaning?: string;
  /** The day he approved a meaning that is not lifted word for word from `quote`. */
  approved?: string;
  /** True when the approved wording is his own (his sentence with his addition), not a draft. */
  his?: boolean;
  /** The sentence(s) of his the meaning is taken from, or that explain the word. */
  quote?: string;
  /** Where the meaning is in his plan. */
  src?: string;
  /** The word in Arabic, only where he typed it in his plan. */
  arabic?: string;
  /** For a whole phrase: its line in the master table, whose Arabic is shown. */
  phraseId?: string;
  /** True for a whole phrase (it is also in the master table). */
  phrase?: boolean;
  /** True when it is not in the first capture of 02-content-map §5. */
  added?: boolean;
  note?: string;
}
