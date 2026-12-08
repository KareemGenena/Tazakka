/**
 * A headless Chrome or Edge driven over the DevTools protocol, and a little
 * static server whose folder can be swapped while it runs ("a deploy").
 *
 * Shared by check-pwa.mjs and check-update.mjs. Nothing to install: Node 22
 * or later has the WebSocket it needs. The pattern is Ashuddahuma's
 * tools/browser.js. Each run uses a fresh, empty browser profile.
 */
import { spawn } from 'child_process';
import { createServer } from 'http';
import { existsSync, mkdtempSync, readFileSync, statSync } from 'fs';
import { tmpdir } from 'os';
import { extname, join, normalize } from 'path';
import { fileURLToPath } from 'url';

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const BROWSERS = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

export function findBrowser() {
  const exe = process.env.BROWSER_PATH || BROWSERS.find((f) => existsSync(f));
  if (!exe) {
    console.error('No Chrome or Edge found. Set BROWSER_PATH to one.');
    process.exit(2);
  }
  return exe;
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.otf': 'font/otf',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

/**
 * How the server answers "may the browser keep this?".
 *  - `revalidate`: every file `no-cache` (what check-pwa has always used);
 *  - `hosting-default`: every file `max-age=3600`, which is what Firebase
 *    Hosting sends when firebase.json says nothing. The hardest case for an
 *    update: if a new build arrives under this, it arrives under anything.
 *  - `firebase`: the rules written in firebase.json, as the real host will
 *    send them.
 */
const CACHE_RULES = {
  revalidate: () => 'no-cache',
  'hosting-default': () => 'max-age=3600',
  // What the real host will send: the rules of ../../firebase.json, and
  // Hosting's default for every file they do not name.
  firebase: firebaseRules(),
};

/** Read the Cache-Control rules out of firebase.json (the first hosting entry). */
function firebaseRules() {
  let rules = null;
  const load = () => {
    const file = fileURLToPath(new URL('../../../firebase.json', import.meta.url));
    const config = JSON.parse(readFileSync(file, 'utf8'));
    const hosting = Array.isArray(config.hosting) ? config.hosting[0] : config.hosting;
    return (hosting.headers ?? [])
      .map((h) => ({ re: globToRegExp(h.source), value: h.headers.find((x) => x.key.toLowerCase() === 'cache-control')?.value }))
      .filter((r) => r.value);
  };
  return (path) => {
    rules ??= load();
    let value = 'max-age=3600';
    for (const r of rules) if (r.re.test(path)) value = r.value;
    return value;
  };
}

/** A firebase.json `source` glob as a pattern: `**` crosses folders, `*` stays inside one. */
function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c !== '*') {
      re += c.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    } else if (glob[i + 1] !== '*') {
      re += '[^/]*';
    } else if (glob[i + 2] === '/') {
      re += '(?:.*/)?';
      i += 2;
    } else {
      re += '.*';
      i += 1;
    }
  }
  return new RegExp(`^/?${re.replace(/^\//, '')}$`);
}

/**
 * Serve a folder on a free local port.
 *
 *   const server = await startServer(dir, { cache: 'hosting-default' });
 *   server.deploy(otherDir);     // from now on, answer from another folder
 *   server.down = true;          // refuse every connection (the server is "off")
 *   server.pageDelayMs = 6000;   // answer the page itself slowly
 */
export async function startServer(root, { cache = 'revalidate' } = {}) {
  const state = { root: normalize(root), down: false, pageDelayMs: 0 };
  const cacheControl = CACHE_RULES[cache];
  const http = createServer((req, res) => {
    if (state.down) {
      req.socket.destroy();
      return;
    }
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = normalize(join(state.root, path));
    if (!file.startsWith(state.root)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('not found');
      return;
    }
    const answer = () => {
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': cacheControl(path) });
      res.end(readFileSync(file));
    };
    const isPage = file.endsWith('index.html');
    if (isPage && state.pageDelayMs > 0) setTimeout(answer, state.pageDelayMs);
    else answer();
  });
  await new Promise((r) => http.listen(0, '127.0.0.1', r));
  const port = http.address().port;
  return {
    origin: `http://localhost:${port}`,
    port,
    deploy(dir) {
      state.root = normalize(dir);
    },
    set down(value) {
      state.down = value;
      if (value) http.closeAllConnections?.();
    },
    get down() {
      return state.down;
    },
    set pageDelayMs(value) {
      state.pageDelayMs = value;
    },
    close() {
      http.closeAllConnections?.();
      return new Promise((r) => http.close(() => r()));
    },
  };
}

/**
 * Start the browser and connect to its one page.
 * Returns `send` (a DevTools command), `evaluate` (run an expression in the
 * page, awaiting a promise), `until` (poll an expression until it is true),
 * `pageErrors` (uncaught errors seen so far) and `close`.
 */
export async function openBrowser({ width = 390, height = 844 } = {}) {
  const exe = findBrowser();
  const profile = mkdtempSync(join(tmpdir(), 'tazakka-browser-'));
  const child = spawn(
    exe,
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', `--window-size=${width},${height}`, 'about:blank'],
    { stdio: 'ignore' },
  );
  try {
    // Chrome writes the port it took into its profile folder.
    const portFile = join(profile, 'DevToolsActivePort');
    let debugPort = 0;
    for (let i = 0; i < 200 && !debugPort; i++) {
      await sleep(50);
      try {
        if (existsSync(portFile)) debugPort = Number(readFileSync(portFile, 'utf8').split('\n')[0]) || 0;
      } catch {
        debugPort = 0;
      }
    }
    if (!debugPort) throw new Error('the browser did not start');
    let target = null;
    for (let i = 0; i < 100 && !target; i++) {
      const list = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((r) => r.json()).catch(() => []);
      target = list.find((t) => t.type === 'page');
      if (!target) await sleep(50);
    }
    if (!target) throw new Error('the browser opened no page');

    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((done, fail) => {
      socket.onopen = done;
      socket.onerror = () => fail(new Error('no connection to the browser'));
    });
    let lastId = 0;
    const waiting = new Map();
    const pageErrors = [];
    socket.onmessage = (event) => {
      const m = JSON.parse(event.data);
      if (m.id && waiting.has(m.id)) {
        const { done, fail } = waiting.get(m.id);
        waiting.delete(m.id);
        if (m.error) fail(new Error(m.error.message));
        else done(m.result);
      } else if (m.method === 'Runtime.exceptionThrown') {
        pageErrors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      }
    };
    const send = (method, params = {}) =>
      new Promise((done, fail) => {
        const id = ++lastId;
        waiting.set(id, { done, fail });
        socket.send(JSON.stringify({ id, method, params }));
      });
    const evaluate = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const until = async (expression, ms = 15000) => {
      const end = Date.now() + ms;
      while (Date.now() < end) {
        try {
          if (await evaluate(expression)) return true;
        } catch {
          // the page is between two documents
        }
        await sleep(150);
      }
      return false;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });

    return {
      send,
      evaluate,
      until,
      pageErrors,
      close() {
        try {
          socket.close();
        } catch {
          // already closed
        }
        child.kill();
      },
    };
  } catch (e) {
    child.kill();
    throw e;
  }
}

/** Collect named checks, print each as it is made, and say at the end whether all passed. */
export function checklist() {
  const results = [];
  return {
    check(name, ok, detail = '') {
      results.push({ name, ok: !!ok, detail });
      console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
      return !!ok;
    },
    get failed() {
      return results.some((r) => !r.ok);
    },
  };
}
