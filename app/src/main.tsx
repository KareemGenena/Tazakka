import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/noto-naskh-arabic/400.css';
import '@fontsource/noto-naskh-arabic/700.css';
import './index.css';
import App from './App.tsx';
import { startUpdates } from './lib/update.ts';

// A crash that blanks the page is otherwise invisible on a device with no console.
window.addEventListener('error', (e) => {
  document.documentElement.dataset.lastError = `${e.message} @ ${e.filename}:${e.lineno}`;
});

// The service worker (the app opens with no connection) and everything that
// makes a deploy reach the phone at once: see lib/update.ts.
startUpdates();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
