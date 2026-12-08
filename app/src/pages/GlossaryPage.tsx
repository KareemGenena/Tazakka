import { useEffect, useMemo, useState } from 'react';
import { Arabic, AuthorNote, Quoted, ToCome } from '../components/Bits.tsx';
import { sortedGlossary, whereFirst } from '../lib/glossary.ts';
import { useSettings } from '../lib/settings.ts';

/**
 * The glossary of Arabic-origin words, reachable from every screen by the
 * button with the letters a and ض. Each word will play Kareem's recording.
 */
export function GlossaryPage({ term }: { term?: string }) {
  const { stillToCome } = useSettings();
  const [query, setQuery] = useState('');
  const all = useMemo(() => sortedGlossary(), []);
  const q = query.trim().toLowerCase();
  const shown = q
    ? all.filter((e) => e.forms.some((f) => f.toLowerCase().includes(q)) || (e.meaning ?? '').toLowerCase().includes(q))
    : all;
  const withMeaning = all.filter((e) => e.meaning).length;

  // Opened from a word's card: show the whole list again and bring that word into view.
  useEffect(() => {
    if (!term) return;
    setQuery('');
    const t = window.setTimeout(() => document.getElementById(`g-${term}`)?.scrollIntoView({ block: 'center' }), 0);
    return () => window.clearTimeout(t);
  }, [term]);

  return (
    <div className="page">
      <h1 className="page-title">
        Glossary <span className="gloss-mark">a <Arabic text="ض" /></span>
      </h1>
      <p className="muted page-lead">The Arabic words used in iPray. Tap a green word anywhere in the app to see it here.</p>

      <input
        className="search"
        type="search"
        placeholder="Search a word"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search the glossary"
      />

      {stillToCome && (
        <AuthorNote>
          {all.length} words. {withMeaning} have a meaning lifted from a sentence of your plan (shown with that sentence, for you to confirm);{' '}
          {all.length - withMeaning} say “meaning to come”. None has its Arabic spelling or a recording yet, except where you typed the Arabic.
        </AuthorNote>
      )}

      <ul className="glossary">
        {shown.map((e) => (
          <li key={e.id} id={`g-${e.id}`} className={`g-entry${term === e.id ? ' g-current' : ''}`}>
            <div className="g-head">
              <span className="g-term">{e.term}</span>
              {e.arabic ? <Arabic text={e.arabic} className="g-arabic" /> : stillToCome && <ToCome>Arabic to come</ToCome>}
              <button type="button" className="play-btn play-small" disabled aria-label="Play the recording (to come)">
                ▶
              </button>
            </div>
            {e.forms.length > 1 && <div className="g-forms muted">Also written: {e.forms.filter((f) => f !== e.term).join(' · ')}</div>}
            <div className="g-meaning">{e.meaning ?? <ToCome>meaning to come</ToCome>}</div>
            {stillToCome && (
              <div className="g-source muted">
                {e.quote && (
                  <div>
                    From your sentence{e.src ? ` (${e.src})` : ''}: “<Quoted text={e.quote} />”
                  </div>
                )}
                <div>
                  {whereFirst(e.id)}
                  {e.added ? ' · added to the first list of 02 §5 because it stands in your finished text' : ''}
                </div>
                {e.note && <div>{e.note}</div>}
              </div>
            )}
          </li>
        ))}
      </ul>
      {!shown.length && <p className="muted">No word matches “{query}”.</p>}
    </div>
  );
}
