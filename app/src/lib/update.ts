import { useSyncExternalStore } from 'react';

/**
 * Updates reaching people.
 *
 * IQRA 1447 and Ashuddahuma both had the same complaint: after a deploy the
 * phone kept showing the old version, and it took several refreshes to see
 * the new one. Each fixed it, and this file is the two fixes put together.
 * What has to hold, and where it is done:
 *
 *  1. OPENING OR REFRESHING THE APP ONLINE SHOWS WHAT WAS DEPLOYED, at once.
 *     The page is read from the network first, three seconds at most, then
 *     the saved copy (Ashuddahuma's rule). That is public/sw-page.js.
 *
 *  2. AN APP THAT IS ALREADY OPEN FINDS OUT. An installed app is mostly
 *     resumed, not opened, and has no address bar to refresh. So this file
 *     asks the server which build it is serving (a tiny `version.json`,
 *     written at build time, never cached): at launch, every time the app
 *     comes back to the front, and every 15 minutes while it stays open
 *     (IQRA's rule). If the server is ahead, the page loads again, once.
 *
 *  3. THE BROWSER IS NEVER ANSWERED FROM ITS OWN CACHE. The worker is
 *     registered here, not by the plugin, so it can ask for
 *     `updateViaCache: 'none'`; `version.json` and the page are fetched with
 *     `no-store`; and Hosting's default of one hour is overridden to
 *     `no-cache` for the page, the worker and the manifest (firebase.json,
 *     when the Firebase project exists).
 *
 *  4. THE SAVED COPY IS REPLACED IN THE BACKGROUND, and can finish. The new
 *     worker takes over as soon as it has installed (`skipWaiting`,
 *     `clientsClaim`) and fetches only the files that changed. It stays small
 *     on purpose: code, lesson text, fonts and icons. Recordings and pictures
 *     must never join it (IQRA's real cause: one failed fetch in a 67 MB
 *     install threw the whole update away).
 *
 *  5. THE LEARNER IS NEVER INTERRUPTED. The page loads again only at a
 *     moment that costs nothing: at launch, on coming back to the app, or at
 *     the next change of screen. Never in the middle of a screen, and never
 *     while the prayer is on the screen (`holdUpdates`): someone may be
 *     praying with the phone in front of them.
 *
 *  6. THE PHONE CAN ANSWER "WHICH VERSION IS THIS?" Settings shows the build
 *     as a date and an hour, with a button that asks the server now.
 *
 * `npm run check-update` proves all of it with a headless browser: it
 * "deploys" one build after another and watches the page.
 */

/** The build this page is running: the moment it was built, as an ISO time. */
export const BUILD: string = __BUILD_ID__;

/** How often to ask again while the app is left open. (The check script shortens it.) */
const UPDATE_INTERVAL_MS = Number(import.meta.env.VITE_UPDATE_INTERVAL_MS) || 15 * 60 * 1000;
/** Opening the app, `focus` and `visibilitychange` arrive together; one question is enough. */
const MIN_GAP_MS = 4000;

/** sessionStorage: the build this tab last loaded itself again to reach. */
const RELOADED_FOR = 'tazakka-reloaded-for';
/** sessionStorage: set just before loading again for an update, so the motto is not shown twice. */
const AFTER_UPDATE = 'tazakka-after-update';

const session = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // A private window: the worst case is one extra look at the motto.
    }
  },
  remove(key: string) {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // nothing to remove
    }
  },
};

/** True when this page load is the app loading itself again to take an update. Read once. */
export const cameFromUpdate: boolean = (() => {
  const yes = session.get(AFTER_UPDATE) === '1';
  if (yes) session.remove(AFTER_UPDATE);
  return yes;
})();

// ── What Settings shows ────────────────────────────────────────────────────

export type UpdateStatus =
  /** Nothing asked yet. */
  | 'idle'
  | 'checking'
  /** The server is serving this very build. */
  | 'current'
  /** The server is ahead; the page is about to load again, or will at the next change of screen. */
  | 'newer'
  /** No answer: offline, most likely. */
  | 'unreachable';

let status: UpdateStatus = 'idle';
const listeners = new Set<() => void>();
function setStatus(next: UpdateStatus) {
  if (status === next) return;
  status = next;
  listeners.forEach((l) => l());
}
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export const useUpdateStatus = (): UpdateStatus => useSyncExternalStore(subscribe, () => status, () => status);

/** The build as a date and an hour in the device's own time zone (Ashuddahuma: a date says more than a number). */
export function buildLabel(build: string = BUILD): string {
  const when = new Date(build);
  if (Number.isNaN(when.getTime())) return build;
  return when.toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

// ── Never under the learner's hands ────────────────────────────────────────

let holds = 0;
/**
 * A screen on which the page must not load again by itself: the prayer,
 * walked station by station. Call when it appears; call what it returns when
 * it goes.
 */
export function holdUpdates(): () => void {
  holds += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    holds = Math.max(0, holds - 1);
  };
}

// ── Asking, and taking ─────────────────────────────────────────────────────

let registration: ServiceWorkerRegistration | undefined;
/** A newer build is known and waits for the next change of screen. `''`: newer, name unknown. */
let waiting: string | null = null;
/** When the app last asked because it was opened or came back to the front. */
let lastReturn = 0;

/** Which build is the server serving? `null`: no answer. */
async function deployedBuild(): Promise<string | null> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?_=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const { build } = (await res.json()) as { build?: string };
    return build || null;
  } catch {
    return null;
  }
}

/**
 * Is the page kept on the device a different build from the page that is
 * running? True once a new worker has replaced the saved copy: loading again
 * is then sure to bring another build, with or without a connection.
 * (While a new worker is still installing, the old page is still the first
 * one found, so this stays false until the old one has been removed.)
 */
async function savedCopyIsAnotherBuild(): Promise<boolean> {
  try {
    if (!('caches' in window)) return false;
    // The page names its own code file, and that name carries the build's hash.
    const mine = document.querySelector('script[type="module"][src]')?.getAttribute('src')?.split('/').pop();
    if (!mine) return false;
    const base = new URL(import.meta.env.BASE_URL, window.location.href);
    const saved = await caches.match(new URL('index.html', base).href, { ignoreSearch: true, ignoreVary: true });
    if (!saved) return false;
    return !(await saved.text()).includes(mine);
  } catch {
    return false;
  }
}

/** Load the page again to take the newer build. */
function take(build: string | null) {
  session.set(AFTER_UPDATE, '1');
  if (build) session.set(RELOADED_FOR, build);
  window.location.reload();
}

type Moment = 'launch' | 'return' | 'timer' | 'asked';

async function look(moment: Moment): Promise<UpdateStatus> {
  if (moment === 'launch' || moment === 'return') {
    const now = Date.now();
    if (now - lastReturn < MIN_GAP_MS) return status;
    lastReturn = now;
  }
  if (moment === 'asked') setStatus('checking');

  // Ask the worker to look as well: that is what replaces the saved copy.
  // Never just before the page loads again, though: a check begun by a page
  // that goes away a moment later can be left hanging in the browser, and
  // the saved copy then waits behind it. The page that loads next asks.
  const askWorker = () => {
    void registration?.update().catch(() => {
      // Offline, or the check was throttled. The next one will do.
    });
  };

  const build = await deployedBuild();
  if (!build) {
    askWorker();
    if (moment === 'asked') setStatus('unreachable');
    return 'unreachable';
  }
  if (build === BUILD) {
    askWorker();
    waiting = null;
    setStatus('current');
    return 'current';
  }

  // The server is ahead of this page.
  setStatus('newer');
  if (moment === 'asked') {
    take(build);
    return 'newer';
  }
  // On the word of version.json alone the page loads again ONCE per build.
  // If that did not bring the new build (the network was slow, so the page
  // came from the saved copy), the new worker is waited for instead: once it
  // has replaced the saved copy, a reload is sure to bring the new build.
  // The `controllerchange` listener below hears that happen, but the worker
  // can take over in the instant before a page starts listening, so the
  // saved copy is also looked at here.
  if (session.get(RELOADED_FOR) === build && !(await savedCopyIsAnotherBuild())) {
    askWorker();
    return 'newer';
  }
  if (moment === 'timer' || holds > 0) {
    askWorker();
    waiting = build;
    return 'newer';
  }
  take(build);
  return 'newer';
}

/** Settings: "Check for a newer version". */
export function checkNow(): Promise<UpdateStatus> {
  if (!import.meta.env.PROD) {
    // The development server has no version file; what is on screen is the code on disk.
    setStatus('current');
    return Promise.resolve('current');
  }
  return look('asked');
}

/** Called once, from main.tsx. */
export function startUpdates(): void {
  document.documentElement.dataset.build = BUILD;
  if (!import.meta.env.PROD) return;

  // The next change of screen takes a waiting update: the reload lands on
  // the screen the learner was going to anyway.
  window.addEventListener('hashchange', () => {
    if (waiting !== null) take(waiting || null);
  });

  const begin = () => {
    void look('launch');
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') void look('return');
    });
    window.addEventListener('focus', () => void look('return'));
    window.setInterval(() => {
      if (document.visibilityState === 'visible') void look('timer');
    }, UPDATE_INTERVAL_MS);
  };

  if (!('serviceWorker' in navigator)) {
    // No worker: no offline copy, but the version check still works.
    begin();
    return;
  }

  // A new worker has taken over. On a first visit that is the install, not
  // an update. Otherwise the saved copy is now the new build — but this page
  // may already BE the new build (it came from the network), and then there
  // is nothing to do.
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;
    void deployedBuild().then((build) => {
      if (build !== null && build === BUILD) return;
      // Nobody is looking, and the prayer is not on the screen: take it now.
      if (document.visibilityState !== 'visible' && holds === 0) take(build);
      else waiting = build ?? '';
    });
  });

  const base = new URL(import.meta.env.BASE_URL, window.location.href);
  void navigator.serviceWorker
    .register(new URL('sw.js', base), { scope: base.pathname, updateViaCache: 'none' })
    .then((r) => {
      registration = r;
    })
    .catch(() => {
      // No worker means no offline use; the app itself still works.
    })
    .finally(begin);
}
