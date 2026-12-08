import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * The moment this bundle was built, to the second, as an ISO time. It is the
 * build's name: `version.json` carries it for the update check
 * (src/lib/update.ts), and Settings shows it as a date and an hour, which
 * answers "did the update reach this phone?" by looking at the phone (the
 * lesson IQRA 1447 and Ashuddahuma both learned the hard way).
 */
const BUILD_ID = new Date().toISOString().slice(0, 19) + 'Z';

export default defineConfig({
  // Relative paths, so the same build works at a domain root, under a
  // preview channel, or in a sub-folder.
  base: './',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [
    react(),
    {
      // The build the server is serving, for main.tsx's version poll. Left
      // out of the precache (globIgnores), or it would answer with the very
      // build it is meant to supersede.
      name: 'ipray-version-file',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD_ID }) });
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      // Registered in main.tsx instead, so it can ask for
      // `updateViaCache: 'none'` and drive its own update checks.
      injectRegister: false,
      includeAssets: ['favicon.png', 'apple-touch-icon.png'],
      workbox: {
        // The shell only: code, lesson text (it is bundled with the code),
        // fonts and icons. `otf` is the Uthmanic Hafs face. `woff` is left
        // out on purpose: browsers without woff2 fetch it when they need it.
        // When recordings and pictures arrive they must NOT be precached
        // (an all-or-nothing install would then fail on one bad fetch) —
        // see IQRA 1447's vite.config.ts for the runtime-cache pattern.
        globPatterns: ['**/*.{js,css,html,svg,png,otf,woff2}'],
        globIgnores: ['**/version.json', 'sw-page.js'],
        cleanupOutdatedCaches: true,
        // The page itself is read from the network first (three seconds at
        // most, then the saved copy), so opening or refreshing the app shows
        // what was deployed at once. public/sw-page.js adds that rule before
        // the generated worker adds its own. See src/lib/update.ts.
        importScripts: ['sw-page.js'],
        // Said outright, because with `injectRegister: false` the plugin does
        // not add them: a new worker activates at once and takes the open
        // page, so the very first visit already works offline, and an update
        // is never left waiting behind an open tab.
        skipWaiting: true,
        clientsClaim: true,
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
      manifest: {
        // The working name. Whether "iPray" alone can be used in the app
        // stores is an open question for Kareem (see the Session 2 report).
        name: 'iPray',
        short_name: 'iPray',
        lang: 'en',
        dir: 'ltr',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#fbf7ef',
        // The amber of the logo tile.
        theme_color: '#f9a826',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
