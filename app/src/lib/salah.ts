import azkar from '../content/azkar.json';
import { PHRASES } from '../content/phrases.ts';
import { HIDDEN_UNTIL_LEARNED, PLACEHOLDER, PRAYERS, SLOTS, STATIONS } from '../content/salah.ts';
import type { Phrase, Prayer, Slot, SlotPart, Station } from '../content/types.ts';

/**
 * "Your Salah grows": which words are in place on a given day.
 *
 * Each part of the prayer (a slot) shows the placeholder until the day that
 * teaches its words is reached, then the real words. The table itself is
 * data (content/salah.ts, from 02-content-map §3); this file only reads it.
 */

const phraseById = new Map(PHRASES.map((p) => [p.id, p]));
const slotById = new Map(SLOTS.map((s) => [s.id, s]));
const stationById = new Map(STATIONS.map((s) => [s.id, s]));

export const phrase = (id: string): Phrase => {
  const p = phraseById.get(id);
  if (!p) throw new Error(`no such phrase: ${id}`);
  return p;
};
export const slot = (id: string): Slot => {
  const s = slotById.get(id);
  if (!s) throw new Error(`no such slot: ${id}`);
  return s;
};
export const station = (id: string): Station => {
  const s = stationById.get(id);
  if (!s) throw new Error(`no such station: ${id}`);
  return s;
};
export const placeholderPhrase = () => phrase(PLACEHOLDER);

/**
 * A zikr as tools/make-azkar.py cut it from its hadith, printed at
 * sunnah.com: the words with their marks, and where they are from. The
 * source he approved on 2026-12-08. Never typed, never edited by hand.
 */
export interface Zikr {
  lines: string[];
  /** "Sahih Muslim 772". */
  hadith: string;
  url: string;
  copied: string;
}
const AZKAR = azkar.azkar as unknown as Record<string, Zikr>;

/** The zikr with this id; undefined for an ayah, whose text is in quran.json. */
export const zikr = (id: string): Zikr | undefined => AZKAR[id];
export const prayerById = (id: string): Prayer => PRAYERS.find((p) => p.id === id) ?? PRAYERS[0];

export type SlotStatus =
  /** Every word of it is learned. */
  | 'real'
  /** Some of its words are learned; more come on a later day. */
  | 'partial'
  /** None yet: the placeholder is said. */
  | 'placeholder'
  /** Not part of the learner's prayer yet (it has no placeholder). */
  | 'hidden';

export interface SlotState {
  slot: Slot;
  status: SlotStatus;
  learned: SlotPart[];
  /** The day the next words of this slot are taught, if any. */
  nextDay?: number;
}

/**
 * The state of a slot once `throughDay` has been taught.
 * `Infinity` gives the complete prayer.
 */
export function slotState(id: string, throughDay: number): SlotState {
  const s = slot(id);
  const learned = s.parts.filter((p) => p.day <= throughDay);
  const pending = s.parts.filter((p) => p.day > throughDay);
  const nextDay = pending.length ? Math.min(...pending.map((p) => p.day)) : undefined;
  let status: SlotStatus;
  if (learned.length && !pending.length) status = 'real';
  else if (learned.length) status = 'partial';
  else if (HIDDEN_UNTIL_LEARNED.includes(id)) status = 'hidden';
  else status = 'placeholder';
  return { slot: s, status, learned, nextDay };
}

/** The slots counted as "parts of your Salah": everything inside the prayer. */
export const COUNTED_SLOTS = SLOTS.filter((s) => !s.outsidePrayer);

export function salahCount(throughDay: number) {
  const states = COUNTED_SLOTS.map((s) => slotState(s.id, throughDay));
  return {
    states,
    total: states.length,
    real: states.filter((s) => s.status === 'real').length,
    partial: states.filter((s) => s.status === 'partial').length,
  };
}

/** One stop of a prayer walked through from the opening takbeer to the tasleem. */
export interface PrayStop {
  key: string;
  station: Station;
  /** 1-based; 0 for what comes after the prayer. */
  rakaa: number;
  /** The slots said at this stop, in order. */
  slots: string[];
}

/**
 * The stations of a prayer of 2, 3 or 4 rakaa, in order. The shape follows
 * his Stations list (p.9) and his two rules: the first part of tashahhud
 * alone when it is not the final one, both parts in the final one (p.15);
 * a surah after Fatihah in the first two rakaa only (p.19).
 */
export function prayerStops(rakaat: number): PrayStop[] {
  const stops: PrayStop[] = [];
  const push = (id: string, rakaa: number, slots?: string[]) => {
    const st = station(id);
    stops.push({ key: `${rakaa}-${id}`, station: st, rakaa, slots: slots ?? st.slots });
  };
  for (let r = 1; r <= rakaat; r++) {
    if (r === 1) push('takbeer', r);
    push('standing', r, r <= 2 ? ['fatihah', 'surah'] : ['fatihah']);
    push('rukoo', r);
    push('rising', r);
    push('sujood', r);
    push('sitting', r);
    push('sujood-2', r);
    if (r === 2 && rakaat > 2) push('tashahhud', r);
    if (r === rakaat) {
      push('final-tashahhud', r);
      push('tasleem-right', r);
      push('tasleem-left', r);
    }
  }
  push('after', 0);
  return stops;
}

/** How a stop looks on a given day: the states of its slots that are part of the prayer by then. */
export function stopStates(stop: PrayStop, throughDay: number): SlotState[] {
  return stop.slots.map((id) => slotState(id, throughDay)).filter((s) => s.status !== 'hidden');
}

export type StopStatus = 'real' | 'partial' | 'placeholder' | 'hidden';

export function stopStatus(stop: PrayStop, throughDay: number): StopStatus {
  const states = stopStates(stop, throughDay);
  if (!states.length) return 'hidden';
  if (states.every((s) => s.status === 'real')) return 'real';
  if (states.every((s) => s.status === 'placeholder')) return 'placeholder';
  return 'partial';
}

/** The words a day adds to the prayer (for Recap and the closing screen). */
export function taughtOn(day: number): { slot: Slot; part: SlotPart }[] {
  const out: { slot: Slot; part: SlotPart }[] = [];
  for (const s of SLOTS) for (const part of s.parts) if (part.day === day) out.push({ slot: s, part });
  return out;
}

export { PRAYERS };
