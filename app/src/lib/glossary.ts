import { DAYS } from '../content/days/index.ts';
import { WELCOME_PAGES } from '../content/firstRun.ts';
import { GLOSSARY } from '../content/glossary.ts';
import { PHRASES } from '../content/phrases.ts';
import { STATIONS } from '../content/salah.ts';
import type { Block, GlossaryEntry } from '../content/types.ts';

/**
 * The glossary engine.
 *
 * Kareem's text is stored exactly as he wrote it; nothing is marked up by
 * hand. When a paragraph is shown, this file finds the Arabic-origin words in
 * it (the spellings listed in content/glossary.ts, and the words he put in
 * [square brackets] himself) so the app can show them in green and open
 * their meaning on a tap.
 *
 * "The meaning only appears the first time" (his plan, p.3): the first time
 * a word appears in the course — worked out here from the order of the days,
 * so moving a lesson never leaves a word unexplained — its meaning is
 * written inline after it. After that it shows only on a tap.
 */

export type Token =
  | { kind: 'text'; text: string }
  /** A run of Arabic letters inside English text. */
  | { kind: 'arabic'; text: string }
  /** A glossary word. `bracketed`: he wrote it in [square brackets]. */
  | { kind: 'term'; text: string; id: string }
  /** A word he bracketed that is not a glossary word ("[here]"). */
  | { kind: 'link'; text: string }
  /** An instruction to Claude inside a finished paragraph, wrapped in {{ }} in the data. */
  | { kind: 'note'; tokens: Token[] };

const entryById = new Map(GLOSSARY.map((e) => [e.id, e]));
const formToId = new Map<string, string>();
for (const e of GLOSSARY) for (const f of e.forms) formToId.set(f, e.id);

export const entry = (id: string): GlossaryEntry | undefined => entryById.get(id);

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Longest first, so "Al-Fatihah" wins over "Fatihah" and the whole basmalah over "bismillah".
const FORMS = [...formToId.keys()].sort((a, b) => b.length - a.length);
const FORM_RE = new RegExp(FORMS.map(escapeRe).join('|'), 'g');
const WORD_CHAR = /[A-Za-z0-9]/;
/** A letter, a digit, a hyphen or an apostrophe before it means we are inside a longer word. */
const joinsBefore = (c: string | undefined) => !!c && (WORD_CHAR.test(c) || c === '-' || c === '’' || c === "'");
const joinsAfter = (c: string | undefined) => !!c && (WORD_CHAR.test(c) || c === '-');

const ARABIC = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
const ARABIC_RE = new RegExp(`[${ARABIC}]+(?:\\s+[${ARABIC}]+)*`, 'g');

function splitArabic(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(ARABIC_RE)) {
    if (m.index > last) out.push({ kind: 'text', text: text.slice(last, m.index) });
    out.push({ kind: 'arabic', text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: 'text', text: text.slice(last) });
  return out;
}

function splitTerms(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  FORM_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = FORM_RE.exec(text))) {
    const start = m.index;
    let end = start + m[0].length;
    if (joinsBefore(text[start - 1]) || joinsAfter(text[end])) {
      FORM_RE.lastIndex = start + 1;
      continue;
    }
    // "hadith’s", "rakaa’s": the ending stays with its word, so a meaning written after it does not split them.
    if ((text[end] === '’' || text[end] === "'") && text[end + 1] === 's' && !WORD_CHAR.test(text[end + 2] ?? '')) end += 2;
    if (start > last) out.push(...splitArabic(text.slice(last, start)));
    out.push({ kind: 'term', text: text.slice(start, end), id: formToId.get(m[0])! });
    FORM_RE.lastIndex = end;
    last = end;
  }
  if (last < text.length) out.push(...splitArabic(text.slice(last)));
  return out;
}

function splitBrackets(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(/\[([^\][]+)\]/g)) {
    if (m.index > last) out.push(...splitTerms(text.slice(last, m.index)));
    const word = m[1];
    const id = formToId.get(word);
    out.push(id ? { kind: 'term', text: word, id } : { kind: 'link', text: word });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...splitTerms(text.slice(last)));
  return out;
}

/** Lesson text → the pieces to draw. */
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(/\{\{([\s\S]*?)\}\}/g)) {
    if (m.index > last) out.push(...splitBrackets(text.slice(last, m.index)));
    out.push({ kind: 'note', tokens: splitArabic(m[1]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(...splitBrackets(text.slice(last)));
  return out;
}

/** A note of his, quoted as he typed it: only the Arabic is set apart. */
export const tokenizeQuote = (text: string): Token[] => splitArabic(text);

/** The text without the app's {{ }} — what he wrote. */
export const plain = (text: string) => text.replace(/\{\{|\}\}/g, '');

// ── Where each word first appears ─────────────────────────────────────────

/** `day:blockId` of the first finished paragraph that holds the word. */
const firstBody = new Map<string, string>();
/** The first day the word is met anywhere in the lesson (a paragraph, a title, a station, a phrase card). 0 = before Day 1. */
const firstDay = new Map<string, number>();
/** The first day the word is in a note of his that is still to be written up. */
const firstHint = new Map<string, number>();

const termIds = (text: string): string[] => {
  const ids: string[] = [];
  const walk = (tokens: Token[]) => {
    for (const t of tokens) if (t.kind === 'term') ids.push(t.id);
  };
  walk(tokenize(text));
  return ids;
};

const seen = (map: Map<string, number>, ids: string[], day: number) => {
  for (const id of ids) if (!map.has(id)) map.set(id, day);
};

const phraseById = new Map(PHRASES.map((p) => [p.id, p]));
const stationById = new Map(STATIONS.map((s) => [s.id, s]));

function scan(blocks: Block[], day: number) {
  for (const b of blocks) {
    const key = `${day}:${b.id}`;
    switch (b.type) {
      case 'text':
        if (b.status === 'hint') seen(firstHint, termIds(b.text), day);
        else if (b.status !== 'draft') {
          const ids = termIds(b.text);
          for (const id of ids) if (!firstBody.has(id)) firstBody.set(id, key);
          seen(firstDay, ids, day);
        }
        break;
      case 'list': {
        const ids = b.items.flatMap((item) => termIds(item.text));
        if (b.status === 'hint') seen(firstHint, ids, day);
        else {
          for (const id of ids) if (!firstBody.has(id)) firstBody.set(id, key);
          seen(firstDay, ids, day);
        }
        break;
      }
      case 'station': {
        const s = stationById.get(b.station);
        if (s) seen(firstDay, termIds(s.name), day);
        break;
      }
      case 'phrase':
        for (const id of b.phrases) {
          const p = phraseById.get(id);
          if (p?.translit) seen(firstDay, termIds(p.translit), day);
          if (p?.remark) seen(firstDay, termIds(p.remark), day);
        }
        break;
      case 'hadith':
        // The translation he approved is lesson text: a word first met in it is explained there.
        if (b.translation) {
          const ids = termIds(b.translation);
          for (const id of ids) if (!firstBody.has(id)) firstBody.set(id, key);
          seen(firstDay, ids, day);
        }
        break;
      case 'special':
        scan(b.blocks, day);
        break;
      default:
        break;
    }
  }
}

for (const page of WELCOME_PAGES) {
  if (page.title) seen(firstDay, termIds(page.title), 0);
  scan(page.blocks, 0);
}
for (const d of DAYS) {
  for (const step of d.steps) {
    if (step.title) seen(firstDay, termIds(step.title), d.day);
    scan(step.blocks, d.day);
  }
}

/** True when this block is where the word's meaning should be written inline. */
export const isFirstUse = (termId: string, blockKey: string) => firstBody.get(termId) === blockKey;

/**
 * For the paragraphs of one block, in order: the words whose meaning is to
 * be written inline in each (at the word's first occurrence there). A word
 * is glossed once, in the first paragraph of the block that holds it.
 */
export function glossPlan(blockKey: string, texts: string[]): Set<string>[] {
  const taken = new Set<string>();
  return texts.map((text) => {
    const mine = new Set<string>();
    for (const t of tokenize(text)) {
      if (t.kind === 'term' && isFirstUse(t.id, blockKey) && !taken.has(t.id)) {
        taken.add(t.id);
        mine.add(t.id);
      }
    }
    return mine;
  });
}

export const firstSeenDay = (termId: string) => firstDay.get(termId);
export const firstNoteDay = (termId: string) => firstHint.get(termId);

/**
 * What to write after a word at its first appearance:
 *  - nothing, when the paragraph itself already says what it means;
 *  - his meaning, when his plan gives one elsewhere;
 *  - "meaning to come" otherwise.
 */
export type Gloss = { kind: 'none' } | { kind: 'meaning'; text: string } | { kind: 'to-come' };

export function glossFor(e: GlossaryEntry, blockText: string): Gloss {
  const text = plain(blockText);
  if (e.meaning && text.includes(e.meaning)) return { kind: 'none' };
  if (e.quote && text.includes(e.quote)) return { kind: 'none' };
  if (e.meaning) return { kind: 'meaning', text: e.meaning };
  return { kind: 'to-come' };
}

/** The day's small glossary: the words first met that day. Words met before Day 1 join Day 1's. */
export function newWordsOn(day: number): GlossaryEntry[] {
  return GLOSSARY.filter((e) => {
    const d = firstDay.get(e.id);
    return d === day || (day === 1 && d === 0);
  });
}

export const sortedGlossary = (): GlossaryEntry[] =>
  [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));

/** Where a word stands in the course, in words. */
export function whereFirst(termId: string): string {
  const d = firstDay.get(termId);
  if (d === 0) return 'First appears in the welcome, before Day 1';
  if (d !== undefined) return `First appears on Day ${d}`;
  const h = firstHint.get(termId);
  if (h !== undefined) return `So far only in a note of yours (Day ${h}), not yet in lesson text`;
  return 'Not in the lesson text yet';
}
