/*
 * The page comes from the network first.
 *
 * This file is imported by the generated service worker (vite.config.ts,
 * `workbox.importScripts`), before that worker adds its own listener, so
 * this one answers first.
 *
 * Why. The generated worker answers the page from the copy it saved. After
 * a deploy that copy is the OLD build until the new worker has finished
 * installing, so opening or refreshing the app showed the old version first:
 * "updates don't appear right away". Ashuddahuma met the same thing and its
 * fix of 2026-11-26 is the rule copied here: the page is read from the
 * network first, three seconds at most, then the saved copy.
 *
 * The new page names its own code files, and their names carry a hash, so
 * the browser fetches those from the network too: the whole of the new build
 * shows at once. The new worker then replaces the saved copy in the
 * background (src/lib/update.ts has the rest of the story).
 *
 * With no connection, or a connection that takes more than three seconds,
 * the saved copy answers, exactly as before.
 */
const PAGE_WAIT_MS = 3000;

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const scope = new URL(self.registration.scope);
  const url = new URL(request.url);
  // The app has one page: the folder itself, or index.html in it. (Its
  // screens are hash routes, which never reach the server.)
  if (url.origin !== scope.origin) return;
  if (url.pathname !== scope.pathname && url.pathname !== `${scope.pathname}index.html`) return;
  // The generated worker would answer from the saved copy.
  event.stopImmediatePropagation();
  event.respondWith(pageNetworkFirst(scope));
});

async function pageNetworkFirst(scope) {
  // `no-store`: never the browser's own HTTP cache, whatever the host's headers say.
  const fresh = fetch(scope.href, { cache: 'no-store', credentials: 'same-origin' })
    .then((response) => (isPage(response) ? unredirected(response) : null))
    .catch(() => null);

  const first = await Promise.race([fresh, new Promise((done) => setTimeout(done, PAGE_WAIT_MS, null))]);
  if (first) return first;

  const saved = await caches.match(new URL('index.html', scope).href, { ignoreSearch: true, ignoreVary: true });
  if (saved) return saved;

  // Nothing saved yet (the very first visits): the network is the only source.
  return (await fresh) || Response.error();
}

function isPage(response) {
  return response.ok && (response.headers.get('content-type') || '').includes('text/html');
}

/** A response that followed a redirect cannot answer a navigation; a copy of it can. */
function unredirected(response) {
  if (!response.redirected) return response;
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers: response.headers });
}
