/**
 * Does a deploy reach the phone at once?
 *
 *     npm run check-update
 *
 * IQRA 1447 and Ashuddahuma both had the complaint that a new version did
 * not show until the page had been refreshed several times. This check
 * builds the app six times (builds A to F), "deploys" one after another to a
 * little local server, and watches a headless Chrome or Edge:
 *
 *  1. first visit: the worker installs, and the page does not reload itself;
 *  2. deploy, then OPEN the app: the new build shows on that very load, and
 *     the copy kept on the device is replaced in the background;
 *  3. deploy while the app is open, then COME BACK to it: the page loads
 *     again by itself, on the same screen, without the motto;
 *  4. deploy while the app is open and in use: nothing moves under the
 *     learner's hands; the new build is taken at the next change of screen;
 *  5. the same on the prayer screen, even on coming back to the app;
 *  6. a slow connection: the saved copy opens after three seconds, the page
 *     never loops, and the new build still arrives;
 *  7. with the server off, the newest build opens from the device.
 *
 * The server answers every file with `max-age=3600`, which is what Firebase
 * Hosting sends when firebase.json says nothing: the hardest case. The
 * builds go to a temporary folder; dist/ is not touched.
 *
 * To see the check FAIL (so that a pass means something), take the
 * network-first rule out of the six copies:
 *
 *     $env:TAZAKKA_WITHOUT_PAGE_RULE = '1'; npm run check-update
 *
 * The app then behaves as IQRA's did before Ashuddahuma's fix: after a
 * deploy, opening it shows the old build first.
 */
import { spawnSync } from 'child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { checklist, openBrowser, sleep, startServer } from './lib/browser.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const APP = join(here, '..');
const WORK = mkdtempSync(join(tmpdir(), 'tazakka-update-'));
/** The app asks the server every 15 minutes while it is left open; for this check, every 3 seconds. */
const TIMER_MS = 3000;
const WITHOUT_PAGE_RULE = process.env.TAZAKKA_WITHOUT_PAGE_RULE === '1';

function build(name) {
  const dir = join(WORK, name);
  const r = spawnSync(process.execPath, [join(APP, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--outDir', dir, '--emptyOutDir', '--logLevel', 'error'], {
    cwd: APP,
    env: { ...process.env, VITE_UPDATE_INTERVAL_MS: String(TIMER_MS) },
    encoding: 'utf8',
  });
  if (r.status !== 0) throw new Error(`build ${name} failed:\n${r.stdout}\n${r.stderr}`);
  const id = JSON.parse(readFileSync(join(dir, 'version.json'), 'utf8')).build;
  const script = /assets\/index-[\w-]+\.js/.exec(readFileSync(join(dir, 'index.html'), 'utf8'))?.[0];
  if (!id || !script) throw new Error(`build ${name}: no build name or no script in index.html`);
  // The worker imports this file; emptied, the worker answers the page from its saved copy again.
  if (WITHOUT_PAGE_RULE) writeFileSync(join(dir, 'sw-page.js'), '/* emptied by check-update, to show the check failing */\n');
  return { name, dir, id, script };
}

if (WITHOUT_PAGE_RULE) console.log('TAZAKKA_WITHOUT_PAGE_RULE is set: the network-first rule is taken out. Expect failures.\n');
console.log('Building six copies of the app (A to F)…');
const builds = {};
for (const name of ['A', 'B', 'C', 'D', 'E', 'F']) {
  builds[name] = build(name);
  // The build's name is the second it was built in: no two in the same second.
  await sleep(1100);
}
const ids = Object.values(builds).map((b) => b.id);
if (new Set(ids).size !== ids.length) throw new Error('two builds carry the same name');
const letter = (id) => Object.values(builds).find((b) => b.id === id)?.name ?? (id ? `? (${id})` : 'none');

// `$env:TAZAKKA_CACHE = 'firebase'` runs the same check under the rules of firebase.json instead.
const CACHE = process.env.TAZAKKA_CACHE === 'firebase' ? 'firebase' : 'hosting-default';
console.log(`\nThe server answers with ${CACHE === 'firebase' ? 'the cache rules of firebase.json' : 'max-age=3600 on every file (Hosting’s default)'}.`);
const server = await startServer(builds.A.dir, { cache: CACHE });
const ORIGIN = server.origin;
const list = checklist();
const { check } = list;

let exitCode = 0;
let browser;
try {
  browser = await openBrowser();
  const { send, evaluate, until, pageErrors } = browser;

  // Every page load writes down which build it was, whether the motto showed, and the screen.
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `(() => {
      if (window.top !== window) return;
      addEventListener('load', () => setTimeout(() => {
        try {
          const a = JSON.parse(sessionStorage.getItem('__loads') || '[]');
          a.push({ build: document.documentElement.dataset.build || '', motto: !!document.querySelector('.splash'), hash: location.hash });
          sessionStorage.setItem('__loads', JSON.stringify(a));
        } catch {}
      }, 250));
    })();`,
  });
  const loads = async () => {
    try {
      return await evaluate(`JSON.parse(sessionStorage.getItem('__loads') || '[]')`);
    } catch {
      return null; // the page is between two documents
    }
  };
  /** Wait until `n` page loads have been written down; returns them (or what there is). */
  const loadsReach = async (n, ms = 20000) => {
    const end = Date.now() + ms;
    let seen = [];
    while (Date.now() < end) {
      const now = await loads();
      if (now) seen = now;
      if (seen.length >= n) return seen;
      await sleep(150);
    }
    return seen;
  };
  const trail = (a) => a.map((l) => letter(l.build)).join(' → ') || 'nothing';
  let opened = 0;
  const open = () => send('Page.navigate', { url: `${ORIGIN}/?open=${++opened}` });
  /** The copy kept on the device is this build's page. */
  const savedIs = (b, ms = 30000) =>
    until(
      `(async () => { const r = await caches.match(new URL('index.html', location.href).href, { ignoreSearch: true, ignoreVary: true }); return !!r && (await r.text()).includes(${JSON.stringify(b.script)}); })()`,
      ms,
    );
  /** The worker in charge is the newest one, with nothing still installing. */
  const workerSettled = (ms = 30000) =>
    until(`navigator.serviceWorker.getRegistration().then((r) => !!r && !!r.active && !r.installing && !r.waiting && !!navigator.serviceWorker.controller)`, ms);
  /** The saved copy became this build and the worker settled: [true or false, how long it took]. */
  const savedBecomes = async (b, ms = 30000) => {
    const from = Date.now();
    const ok = (await savedIs(b, ms)) && (await workerSettled());
    return [ok, `${((Date.now() - from) / 1000).toFixed(1)} s`];
  };
  /** What the app does when it comes back to the front. */
  const comeBack = () => evaluate(`document.dispatchEvent(new Event('visibilitychange'))`);
  /** The app asks at most once in four seconds; let that pass. */
  const letTheGapPass = () => sleep(4500);

  // ── 1. First visit: build A ──────────────────────────────────────────
  console.log('\n1. First visit (build A)');
  await open();
  let seen = await loadsReach(1);
  check('the app opens on build A', seen.length === 1 && seen[0].build === builds.A.id, trail(seen));
  check('the page counts as visible to the browser', (await evaluate(`document.visibilityState`)) === 'visible');
  await evaluate(`localStorage.setItem('tazakka-settings', JSON.stringify({ figure: 'brother', welcomed: true, stillToCome: true, prayer: 'fajr' }))`);
  check('the service worker installs and takes the page', (await workerSettled()) && (await savedIs(builds.A)));
  await sleep(2500);
  seen = await loadsReach(1, 500);
  check('the first install does not reload the page', seen.length === 1, trail(seen));

  // ── 2. Deploy B, then open the app ───────────────────────────────────
  console.log('\n2. Deploy B, then open the app');
  server.deploy(builds.B.dir);
  await open();
  seen = await loadsReach(2);
  check('the new build shows on that very load', seen.length === 2 && seen[1].build === builds.B.id, trail(seen));
  check('the copy kept on the device becomes B in the background', ...(await savedBecomes(builds.B)));
  await sleep(2500);
  seen = await loadsReach(2, 500);
  check('and the page, already on B, is not reloaded for it', seen.length === 2, trail(seen));

  // ── 3. Deploy C while the app is open; come back to it ───────────────
  console.log('\n3. Deploy C while the app is open, then come back to it');
  await evaluate(`location.hash = '#/path'`);
  await letTheGapPass();
  server.deploy(builds.C.dir);
  await comeBack();
  seen = await loadsReach(3);
  check('the page loads again by itself, on build C', seen.length === 3 && seen[2].build === builds.C.id, trail(seen));
  check('on the same screen', seen[2]?.hash === '#/path', seen[2]?.hash);
  check('without showing the motto again', seen[2]?.motto === false);
  check('the copy kept on the device becomes C', ...(await savedBecomes(builds.C)));

  // ── 4. Deploy D while the app is open and in use ─────────────────────
  console.log('\n4. Deploy D while the app is open and in use');
  server.deploy(builds.D.dir);
  // The app asks on its timer, and the new worker installs and takes over meanwhile.
  await savedIs(builds.D);
  await sleep(TIMER_MS * 2 + 1500);
  seen = await loadsReach(3, 500);
  check('nothing moves under the learner’s hands', seen.length === 3 && (await evaluate(`document.documentElement.dataset.build`)) === builds.C.id, trail(seen));
  await evaluate(`location.hash = '#/library'`);
  seen = await loadsReach(4);
  check('the next change of screen takes build D', seen.length === 4 && seen[3].build === builds.D.id, trail(seen));
  check('and lands on the screen asked for', seen[3]?.hash === '#/library', seen[3]?.hash);
  check('without showing the motto again', seen[3]?.motto === false);
  await workerSettled();

  // ── 5. The prayer screen is never pulled away ────────────────────────
  console.log('\n5. Deploy E while the prayer is on the screen');
  await evaluate(`location.hash = '#/pray'`);
  check('the prayer screen is showing', await until(`!!document.querySelector('.salah-view')`));
  await letTheGapPass();
  server.deploy(builds.E.dir);
  await comeBack();
  await savedIs(builds.E);
  await sleep(TIMER_MS * 2 + 1500);
  seen = await loadsReach(4, 500);
  check('coming back to the app does not reload it there', seen.length === 4 && (await evaluate(`document.documentElement.dataset.build`)) === builds.D.id, trail(seen));
  await evaluate(`location.hash = '#/'`);
  seen = await loadsReach(5);
  check('leaving the prayer screen takes build E', seen.length === 5 && seen[4].build === builds.E.id, trail(seen));
  await workerSettled();

  // ── 6. A slow connection ─────────────────────────────────────────────
  console.log('\n6. Deploy F on a connection that takes 6 seconds to answer the page');
  server.deploy(builds.F.dir);
  server.pageDelayMs = 6000;
  const before = Date.now();
  await open();
  seen = await loadsReach(6, 12000);
  const took = Date.now() - before;
  check('the app opens from the saved copy after three seconds, not six', seen.length >= 6 && seen[5].build === builds.E.id && took < 5500, `${(took / 1000).toFixed(1)} s · ${trail(seen)}`);
  // It learns that F exists and loads again once; the slow page brings E again; it must not try for ever.
  // Meanwhile the new worker fetches F in the background, slow page and all.
  check('the copy kept on the device becomes F, slow as the page is', ...(await savedBecomes(builds.F, 40000)));
  await sleep(TIMER_MS * 2 + 4000);
  seen = (await loads()) ?? seen;
  const inThisStep = seen.slice(5);
  const old = inThisStep.filter((l) => l.build === builds.E.id).length;
  // E from the saved copy, E once more after the one try, and then F at most once.
  check('it tries once for the new build on the server’s word, and never loops', inThisStep.length <= 3 && old <= 2, trail(seen));
  // If the worker took over between two page loads, the app has already taken F by itself.
  // Otherwise it waits for the next change of screen, as everywhere else.
  if (seen[seen.length - 1].build !== builds.F.id) {
    await evaluate(`location.hash = '#/path'`);
    seen = await loadsReach(seen.length + 1, 15000);
  }
  check('once the new worker holds F, the app takes it', seen[seen.length - 1].build === builds.F.id && seen.slice(5).length <= 3, trail(seen));
  server.pageDelayMs = 0;
  const loadsBeforeOff = seen.length;

  // ── 7. The server is switched off ────────────────────────────────────
  console.log('\n7. The server is switched off');
  server.down = true;
  const unreachable = await fetch(`${ORIGIN}/version.json`).then(() => false).catch(() => true);
  check('the server is off', unreachable);
  await send('Page.reload', { ignoreCache: false });
  seen = await loadsReach(loadsBeforeOff + 1);
  check('the newest build opens from the device', seen.length === loadsBeforeOff + 1 && seen[seen.length - 1].build === builds.F.id, trail(seen));

  check('no error was thrown in the page', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  console.error('\nFAILED:', e.message);
  exitCode = 1;
} finally {
  browser?.close();
  await server.close().catch(() => undefined);
  try {
    rmSync(WORK, { recursive: true, force: true });
  } catch {
    // a file still held by the browser; the temporary folder is cleared by the system
  }
}

if (list.failed) exitCode = 1;
console.log(exitCode ? '\nSome checks failed.' : '\n✓ A deploy reaches the app at once, and never under the learner’s hands.');
process.exit(exitCode);
