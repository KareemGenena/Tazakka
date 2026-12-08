/**
 * Checks the built app the way a phone would meet it:
 *
 *     npm run build
 *     npm run check-pwa
 *
 *  1. the service worker installs and takes the page;
 *  2. the browser finds nothing wrong with the manifest and would offer to
 *     install the app (Chrome's own installability check);
 *  3. with the server SWITCHED OFF, the app still opens, a lesson step still
 *     shows, and the Quran font and the Naskh font still load — the shell
 *     works offline.
 *
 * It drives a headless Chrome or Edge (scripts/lib/browser.mjs). Whether an
 * update reaches the phone is a separate check: `npm run check-update`.
 */
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { checklist, openBrowser, sleep, startServer } from './lib/browser.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const DIST = join(here, '..', 'dist');
if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is missing. Run "npm run build" first.');
  process.exit(2);
}

const server = await startServer(DIST);
const ORIGIN = server.origin;
const list = checklist();
const { check } = list;

let exitCode = 0;
let browser;
try {
  browser = await openBrowser();
  const { send, evaluate, until, pageErrors } = browser;

  // ── 1. The first visit, online ───────────────────────────────────────
  await send('Page.navigate', { url: `${ORIGIN}/` });
  check('the app opens', await until(`!!document.querySelector('.splash, .app')`), ORIGIN);
  check(
    'the service worker installs',
    await until(`navigator.serviceWorker.getRegistration().then((r) => !!r && !!r.active && r.active.state === 'activated')`, 20000),
  );
  check('it takes the open page on the very first visit', await until(`!!navigator.serviceWorker.controller`, 8000));
  const cached = await evaluate(`caches.keys().then(async (keys) => { let n = 0; for (const k of keys) n += (await (await caches.open(k)).keys()).length; return n; })`);
  check('the shell is kept on the device', cached > 10, `${cached} files in the cache`);

  // ── 2. Installable ───────────────────────────────────────────────────
  const manifest = await send('Page.getAppManifest');
  const parsed = manifest.data ? JSON.parse(manifest.data) : {};
  check('the manifest is read without errors', !!manifest.url && manifest.errors.length === 0, `${parsed.name} · ${parsed.display} · ${parsed.icons?.length} icons`);
  let installErrors = null;
  for (let i = 0; i < 20; i++) {
    installErrors = (await send('Page.getInstallabilityErrors')).installabilityErrors;
    if (!installErrors.length) break;
    await sleep(500);
  }
  check('Chrome finds nothing against installing it', installErrors.length === 0, installErrors.map((e) => e.errorId).join(', '));

  // ── 3. Offline: the server is switched off ───────────────────────────
  await evaluate(
    `localStorage.setItem('tazakka-settings', JSON.stringify({ figure: 'brother', welcomed: true, stillToCome: true, prayer: 'fajr' }))`,
  );
  server.down = true;
  const unreachable = await fetch(`${ORIGIN}/version.json`).then(() => false).catch(() => true);
  check('the server is off', unreachable);

  // A real reload (a change of the hash alone would keep the page that is already open).
  await evaluate(`location.hash = '#/day/2/2'`);
  await evaluate(`document.documentElement.dataset.old = '1'`);
  await send('Page.reload', { ignoreCache: false });
  check('offline, the app opens again from the device', await until(`!document.documentElement.dataset.old && !!document.querySelector('.splash, .app')`));
  check('offline, a lesson step shows (Day 2, the ayah)', await until(`!!document.querySelector('.quran') && document.querySelector('.day-name')?.textContent === 'Day 2'`));
  const fonts = await evaluate(
    `document.fonts.ready.then(async () => { await document.fonts.load('30px "Uthmanic Hafs"', 'ب'); await document.fonts.load('20px "Noto Naskh Arabic"', 'ب'); return { quran: document.fonts.check('30px "Uthmanic Hafs"', 'ب'), naskh: document.fonts.check('20px "Noto Naskh Arabic"', 'ب'), text: document.querySelector('.quran').textContent.trim().slice(0, 24) }; })`,
  );
  check('offline, the Quran font loads', fonts.quran === true, fonts.text);
  check('offline, the Naskh font loads', fonts.naskh === true);
  const pngOk = await evaluate(`fetch('pwa-192.png').then((r) => r.ok).catch(() => false)`);
  check('offline, the icons are there', pngOk === true);
  check('no error was thrown in the page', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  console.error('\nFAILED:', e.message);
  exitCode = 1;
} finally {
  browser?.close();
  await server.close().catch(() => undefined);
}

if (list.failed) exitCode = 1;
console.log(exitCode ? '\nSome checks failed.' : '\n✓ Installable, and the shell works offline.');
process.exit(exitCode);
