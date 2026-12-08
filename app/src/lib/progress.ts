import { DAYS } from '../content/days/index.ts';
import { createStore, useStore } from './store.ts';

/**
 * Where the learner is, kept on the device.
 *
 * The course is SELF-PACED (07-decisions §1): an app day is not a calendar
 * day. Nothing here knows what today's date is, nothing waits for tomorrow,
 * and there are no streaks to break. A day opens when the one before it is
 * completed; later days can be previewed but do not count.
 *
 * What is saved: for each day, the step the learner is on (every Back and
 * Next), and whether the day was completed. So the Today card can lead back
 * to the exact step that was left — "not just which day but also which
 * section" (his plan, p.6).
 */
export interface DayProgress {
  /** The step the learner is on (0-based). */
  step: number;
  /** When the day was first opened. */
  openedAt?: number;
  /** When it was last looked at. */
  lastAt?: number;
  /** When its last step was finished. */
  doneAt?: number;
}

export interface Progress {
  version: 1;
  /** Keyed by day number (a string, as JSON keys are). */
  days: Record<string, DayProgress>;
  /** The last place looked at, whether in the learner's own day, an old one or a preview. */
  last?: { day: number; step: number; at: number };
}

const EMPTY: Progress = { version: 1, days: {} };

const repair = (value: unknown): Progress => {
  if (!value || typeof value !== 'object') return EMPTY;
  const v = value as Partial<Progress>;
  return { version: 1, days: v.days && typeof v.days === 'object' ? v.days : {}, last: v.last };
};

export const progressStore = createStore<Progress>('tazakka-progress', EMPTY, repair);
export const useProgress = () => useStore(progressStore);

export const DAY_NUMBERS = DAYS.map((d) => d.day);
export const LAST_DAY = DAY_NUMBERS[DAY_NUMBERS.length - 1];

export const isDone = (p: Progress, day: number) => !!p.days[day]?.doneAt;

/** A day is open when it is the first, or the day before it is completed. */
export const isOpen = (p: Progress, day: number) => {
  const i = DAY_NUMBERS.indexOf(day);
  return i === 0 || (i > 0 && isDone(p, DAY_NUMBERS[i - 1]));
};

/** The day the learner is on: the first one not completed. Undefined when every day is done. */
export const currentDay = (p: Progress): number | undefined => DAY_NUMBERS.find((d) => !isDone(p, d));

/** The last day completed in an unbroken run from Day 1 (0 before Day 1 is done). */
export const completedThrough = (p: Progress): number => {
  let through = 0;
  for (const d of DAY_NUMBERS) {
    if (!isDone(p, d)) break;
    through = d;
  }
  return through;
};

export const savedStep = (p: Progress, day: number) => p.days[day]?.step ?? 0;

/** The learner is looking at this step of this day. */
export function visit(day: number, step: number) {
  progressStore.set((p) => {
    const cur = p.days[day];
    if (cur && cur.step === step && p.last?.day === day && p.last.step === step) return p;
    const now = Date.now();
    return {
      ...p,
      days: { ...p.days, [day]: { ...cur, step, openedAt: cur?.openedAt ?? now, lastAt: now } },
      last: { day, step, at: now },
    };
  });
}

/** The last step of the day was finished. Only an open day can be completed. */
export function completeDay(day: number) {
  progressStore.set((p) => {
    if (!isOpen(p, day) || isDone(p, day)) return p;
    const now = Date.now();
    const cur = p.days[day] ?? { step: 0 };
    return { ...p, days: { ...p.days, [day]: { ...cur, openedAt: cur.openedAt ?? now, lastAt: now, doneAt: now } } };
  });
}

export function resetProgress() {
  progressStore.set(EMPTY);
}
