import { useSyncExternalStore } from 'react';

/**
 * A small value kept on the device (localStorage) that React can read.
 *
 * Local first, as in IQRA 1447: the learner needs no account, and what is
 * saved is saved at once. A later session syncs it to an account, additively.
 * A full or blocked store (a private window) only costs the bookmark; the
 * app itself still works from memory.
 */
export interface Store<T> {
  get: () => T;
  set: (next: T | ((prev: T) => T)) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<T>(key: string, initial: T, repair?: (value: unknown) => T): Store<T> {
  const read = (): T => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return initial;
      const parsed: unknown = JSON.parse(raw);
      return repair ? repair(parsed) : (parsed as T);
    } catch {
      return initial;
    }
  };

  let state = read();
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  // Another tab (or the installed app beside the browser tab) changed it.
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key !== key) return;
      state = read();
      emit();
    });
  }

  return {
    get: () => state,
    set(next) {
      state = typeof next === 'function' ? (next as (prev: T) => T)(state) : next;
      try {
        localStorage.setItem(key, JSON.stringify(state));
      } catch {
        // kept in memory only
      }
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
