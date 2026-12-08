import type { Route } from '../lib/router.ts';
import { href } from '../lib/router.ts';
import { LABELS } from '../content/tags.ts';
import { MOTTO } from '../content/firstRun.ts';
import { Arabic, QuranWord } from './Bits.tsx';
import { arabicName } from './FirstRun.tsx';

const LOGO = `${import.meta.env.BASE_URL}logo-256.png`;

/**
 * The header of every screen: the logo (a tap goes to Today), the glossary
 * button with the letters a and ض, and Settings.
 */
export function Header({ route, bare = false }: { route: Route; bare?: boolean }) {
  return (
    <header className="top">
      <a className="brand" href={href('/')} aria-label="Tazakka: Today">
        <img src={LOGO} alt="" width={30} height={30} />
        <span className="brand-name">{MOTTO.name}</span>
        <QuranWord text={arabicName()} className="brand-ar" />
      </a>
      <div className="top-actions">
        <a className={`gloss-btn${route.name === 'glossary' ? ' on' : ''}`} href={href('/glossary')} aria-label="Glossary of Arabic words" title="Glossary">
          a <Arabic text="ض" />
        </a>
        {!bare && (
          <a className={`icon-btn${route.name === 'settings' ? ' on' : ''}`} href={href('/settings')} aria-label="Settings" title="Settings">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm8 3.5-1.9-.6a6.3 6.3 0 0 0-.6-1.4l.9-1.8-1.6-1.6-1.8.9a6.3 6.3 0 0 0-1.4-.6L13 5h-2l-.6 1.9a6.3 6.3 0 0 0-1.4.6l-1.8-.9-1.6 1.6.9 1.8a6.3 6.3 0 0 0-.6 1.4L4 12v0l1.9.6c.1.5.3 1 .6 1.4l-.9 1.8 1.6 1.6 1.8-.9c.4.3.9.5 1.4.6L11 19h2l.6-1.9c.5-.1 1-.3 1.4-.6l1.8.9 1.6-1.6-.9-1.8c.3-.4.5-.9.6-1.4L20 12Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </header>
  );
}

const TABS: { name: Route['name']; path: string; label: string; icon: string }[] = [
  { name: 'today', path: '/', label: 'Today', icon: 'M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z' },
  { name: 'path', path: '/path', label: 'Path', icon: 'M7 4a2 2 0 1 0 0.01 0M7 8v3a3 3 0 0 0 3 3h4a3 3 0 0 1 3 3v0M17 18a2 2 0 1 0 0.01 0' },
  { name: 'pray', path: '/pray', label: LABELS.pray, icon: 'M5 19h14M7 19c0-5 2-9 5-13 3 4 5 8 5 13M12 6V4' },
  { name: 'library', path: '/library', label: 'Library', icon: 'M5 5h5v14H5zM10 5h4v14h-4zM14.5 6.5l4-1 3 13-4 1z' },
];

export function BottomNav({ route }: { route: Route }) {
  return (
    <nav className="nav" aria-label="Main">
      {TABS.map((t) => (
        <a key={t.name} href={href(t.path)} className={route.name === t.name ? 'on' : ''} aria-current={route.name === t.name ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={t.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{t.label}</span>
        </a>
      ))}
    </nav>
  );
}
