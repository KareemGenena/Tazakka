import { useEffect, useState } from 'react';
import { MOTTO, WELCOME_PAGES } from '../content/firstRun.ts';
import { setSetting, useSettings } from '../lib/settings.ts';
import type { Figure } from '../lib/settings.ts';
import { Arabic, AuthorNote, MediaBox } from './Bits.tsx';
import { BlockList } from './Blocks.tsx';

const LOGO = `${import.meta.env.BASE_URL}logo-256.png`;

/**
 * The motto: the name and the hadith it is taken from, for about a second
 * when the app is opened ("appears when you click to open the app, takes a
 * second before the app itself opens"). On every launch — a reading of his
 * words that is still to be confirmed (07 §10.3). A tap skips it.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1400);
    return () => window.clearTimeout(t);
  }, [onDone]);
  return (
    <button type="button" className="splash" onClick={onDone} aria-label="iPray. Tap to continue">
      <img className="splash-logo" src={LOGO} alt="" width={112} height={112} />
      <span className="splash-name">
        {MOTTO.name} <span className="splash-dot">·</span> <Arabic text={MOTTO.arabicName} />
      </span>
      <Arabic text={MOTTO.hadith} className="splash-hadith" />
    </button>
  );
}

/** The welcome pages, as a column: used at first run, and from the Library to read them again. */
export function WelcomePages({ only }: { only?: string[] }) {
  const pages = only ? WELCOME_PAGES.filter((p) => only.includes(p.id)) : WELCOME_PAGES;
  return (
    <>
      {pages.map((page) => (
        <section key={page.id} className="welcome-section">
          {page.title && <h1 className="page-title">{page.title}</h1>}
          <BlockList blocks={page.blocks} ctx={{ day: 0 }} />
        </section>
      ))}
    </>
  );
}

/** The screens of the first opening. Kept between visits to the glossary. */
let screen = 0;
const SCREENS = [['welcome', 'virtue'], ['gradual'], ['figure']];

/**
 * The first opening, after the motto: the welcome (with the Virtue of
 * Salah), the note on how iPray teaches, and the choice of a brother or a
 * sister figure. The install pop-up follows once this is done.
 */
export function FirstRun() {
  const settings = useSettings();
  const [at, setAt] = useState(screen);
  const move = (to: number) => {
    screen = to;
    setAt(to);
    window.scrollTo(0, 0);
  };
  const last = at === SCREENS.length - 1;

  return (
    <div className="page first-run">
      <div className="first-run-dots" aria-hidden="true">
        {SCREENS.map((_, i) => (
          <i key={i} className={i === at ? 'on' : ''} />
        ))}
      </div>

      {SCREENS[at][0] === 'figure' ? (
        <FigureChoice />
      ) : (
        <WelcomePages only={SCREENS[at]} />
      )}

      <div className="foot">
        {at > 0 ? (
          <button type="button" className="btn" onClick={() => move(at - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="btn primary"
          disabled={last && !settings.figure}
          onClick={() => {
            if (!last) return move(at + 1);
            screen = 0;
            setSetting('welcomed', true);
          }}
        >
          {last ? 'Begin' : 'Next'}
        </button>
      </div>
    </div>
  );
}

/** Brother or sister: which set of pictures the learner sees. Changeable in Settings. */
export function FigureChoice({ compact = false }: { compact?: boolean }) {
  const settings = useSettings();
  const option = (value: Figure, label: string) => (
    <button
      type="button"
      className={`figure-option${settings.figure === value ? ' figure-on' : ''}`}
      aria-pressed={settings.figure === value}
      onClick={() => setSetting('figure', value)}
    >
      {settings.stillToCome && !compact && <MediaBox kind="picture" label={`The ${value} figure`} small />}
      <span className="figure-label">{label}</span>
    </button>
  );
  return (
    <section className="figure-choice">
      {!compact && <h1 className="page-title">Your figure</h1>}
      <p className="muted page-lead">The pictures of the prayer and of wudu come in two sets. Choose the one you want to see.{compact ? '' : ' You can change it later in Settings.'}</p>
      <div className="figure-options">
        {option('brother', 'Brother')}
        {option('sister', 'Sister')}
      </div>
      {settings.stillToCome && !compact && (
        <AuthorNote>Both picture sets are still to be made (the style trial comes first). Until then every picture box says which set it will come from.</AuthorNote>
      )}
    </section>
  );
}
