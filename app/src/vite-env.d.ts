/// <reference types="vite/client" />

/**
 * The moment this bundle was built, as an ISO time, stamped in by
 * vite.config.ts. It names the build for the update check (lib/update.ts)
 * and is shown in Settings as a date and an hour — so "has the update
 * reached this phone?" is answered by looking at the phone.
 */
declare const __BUILD_ID__: string;

interface ImportMetaEnv {
  /** For `npm run check-update` only: ask the server more often than every 15 minutes. */
  readonly VITE_UPDATE_INTERVAL_MS?: string;
}
