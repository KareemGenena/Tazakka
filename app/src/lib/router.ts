import { useSyncExternalStore } from 'react';

/**
 * Hash routes, as in IQRA 1447: `#/`, `#/path`, `#/day/3/5`, `#/pray`…
 * They work from any folder on any host with no server rules, and inside an
 * installed app.
 */
export type Route =
  | { name: 'today' }
  | { name: 'path' }
  | { name: 'day'; day: number; step?: number; done?: boolean }
  | { name: 'pray' }
  | { name: 'library' }
  | { name: 'glossary'; term?: string }
  | { name: 'settings' }
  | { name: 'welcome' }
  | { name: 'not-found' };

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '').replace(/^\/+|\/+$/g, '');
  const parts = path ? path.split('/') : [];
  if (parts.length === 0) return { name: 'today' };
  switch (parts[0]) {
    case 'path':
      return { name: 'path' };
    case 'day': {
      const day = Number(parts[1]);
      if (!Number.isInteger(day) || day < 1) return { name: 'not-found' };
      if (parts[2] === 'done') return { name: 'day', day, done: true };
      const step = parts[2] === undefined ? undefined : Number(parts[2]);
      if (step !== undefined && (!Number.isInteger(step) || step < 1)) return { name: 'not-found' };
      return { name: 'day', day, step };
    }
    case 'pray':
      return { name: 'pray' };
    case 'library':
      return { name: 'library' };
    case 'glossary':
      return { name: 'glossary', term: parts[1] ? decodeURIComponent(parts[1]) : undefined };
    case 'settings':
      return { name: 'settings' };
    case 'welcome':
      return { name: 'welcome' };
    default:
      return { name: 'not-found' };
  }
}

const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
};
const snapshot = () => window.location.hash;

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, snapshot, snapshot);
  return parseRoute(hash);
}

/** Go to a route. `replace` leaves no entry behind for the Back button. */
export function go(path: string, opts: { replace?: boolean } = {}) {
  const hash = `#${path.startsWith('/') ? path : `/${path}`}`;
  if (window.location.hash === hash) return;
  if (opts.replace) {
    window.history.replaceState(null, '', hash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = hash;
  }
}

export const href = (path: string) => `#${path.startsWith('/') ? path : `/${path}`}`;
