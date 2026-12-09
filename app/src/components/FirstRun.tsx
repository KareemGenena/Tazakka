import { useEffect, useState } from 'react';
import { MOTTO, WELCOME_PAGES } from '../content/firstRun.ts';
import { lastWord } from '../lib/mushaf.ts';
import { setSetting, useSettings } from '../lib/settings.ts';
import type { Figure } from '../lib/settings.ts';
import { AuthorNote, MediaBox, Quran, QuranWord } from './Bits.tsx';
import { BlockList } from './Blocks.tsx';

const LOGO = `${import.meta.env.BASE_URL}logo-256.png`;

/** How long the motto stays when the learner has seen it before. A tap ends it sooner. */
const SPLASH_MS = 1800;

/** A draft waits for his review: it is shown while the app is being built, never in a built app. */
const SHOW_DRAFTS = import.meta.env.DEV;

/** The name in Arabic letters: the last word of the first ayah of the motto, from the Tanzil text. */
export const arabicName = () => lastWord(MOTTO.surah, MOTTO.from);

/**
 * The motto: Al-Aala 87:14–17, the ayat the name is taken from, and their
 * translation (his decision of 2026-12-08). The ayat are the Tanzil text in
 * the Mushaf font. The translation is shown because he has approved it; a
 * draft would be shown on the builder's computer only.
 */
export function Motto({ className = '' }: { className?: string }) {
  const tr = MOTTO.translation;
  const show = tr.status === 'published' || SHOW_DRAFTS;
  return (
    <span className={`motto ${className}`}>
      <span className="motto-ayat">
        {/* One ayah to a line, so that no line breaks in the middle of one. */}
        {Array.from({ length: MOTTO.to - MOTTO.from + 1 }, (_, i) => MOTTO.from + i).map((n) => (
          <span key={n} className="motto-ayah">
            <Quran surah={MOTTO.surah} from={n} to={n} />
          </span>
        ))}
      </span>
      {show && (
        <span className="motto-translation">
          {tr.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
      )}
      <span className="motto-ref">
        {MOTTO.surahName} {MOTTO.surah}:{MOTTO.from}–{MOTTO.to}
        {show && tr.status === 'draft' && <span className="draft-flag"> · draft translation, for your review</span>}
      </span>
    </span>
  );
}

/**
 * The motto screen, when the app is opened ("appears when you click to open
 * the app, takes a second before the app itself opens"). Four ayat cannot be
 * read in a second, so: the first time, it stays until it is tapped; after
 * that it stays a moment (`SPLASH_MS`) and a tap ends it sooner. He said
 * on 2026-12-08: "Fine for the motto for now. I can change later."
 */
export function Splash({ onDone, wait = false }: { onDone: () => void; wait?: boolean }) {
  useEffect(() => {
    if (wait) return;
    const t = window.setTimeout(onDone, SPLASH_MS);
    return () => window.clearTimeout(t);
  }, [onDone, wait]);
  return (
    <button type="button" className="splash" onClick={onDone} aria-label={`${MOTTO.name}. Tap to continue`}>
      <img className="splash-logo" src={LOGO} alt="" width={96} height={96} />
      <span className="splash-name">
        {MOTTO.name} <span className="splash-dot">·</span> <QuranWord text={arabicName()} />
      </span>
      <Motto className="splash-motto" />
      {wait && <span className="splash-go">Tap to begin</span>}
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
 * Salah), the note on how Tazakka teaches, and the choice of a brother or a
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
