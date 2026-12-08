import { DAYS } from '../content/days/index.ts';
import { PHRASES } from '../content/phrases.ts';
import { SURAH_NAMES } from '../content/phrases.ts';
import { TAGS } from '../content/tags.ts';
import type { Block, Day, Step } from '../content/types.ts';

/** Reading the course: days, steps, tags. No content lives here. */

export const getDay = (n: number): Day | undefined => DAYS.find((d) => d.day === n);

const tagById = new Map(TAGS.map((t) => [t.id, t]));
export const tagName = (id: string) => tagById.get(id)?.name ?? id;
export const tagOrder = (id: string) => TAGS.findIndex((t) => t.id === id);

/** "Salah · Wudu", or just "Salah" where he gave the step no heading. */
export const stepLabel = (step: Step) => (step.title ? `${tagName(step.tag)} · ${step.title}` : tagName(step.tag));

export interface DayStats {
  steps: number;
  /** Blocks holding his finished words. */
  his: number;
  /** His notes still to be written up. */
  hints: number;
  /** Missing pieces, pictures, recordings and tools. */
  gaps: number;
}

const count = (blocks: Block[], s: DayStats) => {
  for (const b of blocks) {
    switch (b.type) {
      case 'text':
      case 'list':
        if (b.status === 'hint') s.hints++;
        else s.his++;
        break;
      case 'gap':
      case 'picture':
      case 'recording':
      case 'tool':
        s.gaps++;
        break;
      case 'phrase':
      case 'quran':
      case 'hadith':
      case 'station':
      case 'store-link':
        s.his++;
        break;
      case 'special':
        count(b.blocks, s);
        break;
      default:
        break;
    }
  }
};

export function dayStats(day: Day): DayStats {
  const s: DayStats = { steps: day.steps.length, his: 0, hints: 0, gaps: 0 };
  for (const step of day.steps) count(step.blocks, s);
  return s;
}

const phraseById = new Map(PHRASES.map((p) => [p.id, p]));

/**
 * One line saying what a day holds, made only of his own words: the headings
 * he gave its steps, and the words of the prayer it teaches (in his
 * spelling, or by their place in the Quran).
 */
export function dayLine(day: Day): string {
  const titles: string[] = [];
  const words: string[] = [];
  const fatihah: number[] = [];
  const other = new Map<number, number[]>();
  for (const step of day.steps) {
    if (step.title && !titles.includes(step.title)) titles.push(step.title);
    for (const b of step.blocks) {
      if (b.type !== 'phrase') continue;
      for (const id of b.phrases) {
        const p = phraseById.get(id);
        if (!p) continue;
        if (p.quran) {
          if (p.quran.surah === 1) fatihah.push(p.quran.ayah);
          else other.set(p.quran.surah, [...(other.get(p.quran.surah) ?? []), p.quran.ayah]);
        } else {
          const label = p.translit ?? p.arabic;
          if (label && !words.includes(label)) words.push(label);
        }
      }
    }
  }
  const span = (a: number[]) => (a.length === 1 ? `${a[0]}` : `${Math.min(...a)}–${Math.max(...a)}`);
  const quran: string[] = [];
  if (fatihah.length) quran.push(`${SURAH_NAMES[1]} ${span(fatihah)}`);
  for (const [surah, a] of other) quran.push(`${SURAH_NAMES[surah] ?? `Quran ${surah}`} ${span(a)}`);
  return [...titles, ...quran, ...words].join(' · ');
}

export { DAYS };
