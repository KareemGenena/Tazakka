import { createStore, useStore } from './store.ts';

/**
 * Choices kept on the device.
 *
 * - `figure`: the brother or the sister picture set, chosen at first run and
 *   changeable in Settings (07-decisions §3, §7). Null until chosen.
 * - `welcomed`: the first-run pages have been seen.
 * - `stillToCome`: show the "still to come" cards, his notes and the notes
 *   for him. On in this build: it is the build he reviews. Off shows only
 *   what is there.
 * - `prayer`: the prayer last picked on the five buttons of Pray.
 */
export type Figure = 'brother' | 'sister';

export interface Settings {
  figure: Figure | null;
  welcomed: boolean;
  stillToCome: boolean;
  prayer: string;
}

const DEFAULTS: Settings = { figure: null, welcomed: false, stillToCome: true, prayer: 'fajr' };

const repair = (value: unknown): Settings => {
  if (!value || typeof value !== 'object') return DEFAULTS;
  const v = value as Partial<Settings>;
  return {
    figure: v.figure === 'brother' || v.figure === 'sister' ? v.figure : null,
    welcomed: v.welcomed === true,
    stillToCome: v.stillToCome !== false,
    prayer: typeof v.prayer === 'string' ? v.prayer : DEFAULTS.prayer,
  };
};

export const settingsStore = createStore<Settings>('tazakka-settings', DEFAULTS, repair);
export const useSettings = () => useStore(settingsStore);
export const setSetting = <K extends keyof Settings>(key: K, value: Settings[K]) =>
  settingsStore.set((s) => ({ ...s, [key]: value }));
export const resetSettings = () => settingsStore.set(DEFAULTS);

export const figureLabel = (f: Figure | null) => (f === 'sister' ? 'sister set' : f === 'brother' ? 'brother set' : 'figure not chosen yet');
