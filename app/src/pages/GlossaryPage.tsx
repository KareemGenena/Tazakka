import { useEffect, useMemo, useState } from 'react';
import { Arabic, AuthorNote, EntryArabic, Quoted, ToCome } from '../components/Bits.tsx';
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
  const lifted = all.filter((e) => e.meaning && (!e.approved || e.his)).length;
  const approved = all.filter((e) => e.meaning && e.approved && !e.his).length;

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
      <p className="muted page-lead">The Arabic words used in Tazakka. Tap a green word anywhere in the app to see it here.</p>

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
          {all.length} words, as you approved them on 2026-12-08. {lifted} have a meaning in your own words (from a sentence of your plan, some with your
          edit); {approved} have a meaning drafted for you. {all.length - lifted - approved > 0 ? `${all.length - lifted - approved} say “meaning to come”. ` : ''}
          A whole phrase shows the Arabic of the table; a single word has no Arabic spelling yet. No word has a recording yet.
        </AuthorNote>
      )}

      <ul className="glossary">
        {shown.map((e) => (
          <li key={e.id} id={`g-${e.id}`} className={`g-entry${term === e.id ? ' g-current' : ''}`}>
            <div className="g-head">
              <span className="g-term">{e.term}</span>
              {e.phraseId || e.arabic ? <EntryArabic entry={e} className="g-arabic" /> : stillToCome && <ToCome>Arabic to come</ToCome>}
              <button type="button" className="play-btn play-small" disabled aria-label="Play the recording (to come)">
                ▶
              </button>
            </div>
            {e.forms.length > 1 && <div className="g-forms muted">Also written: {e.forms.filter((f) => f !== e.term).join(' · ')}</div>}
            <div className="g-meaning">{e.meaning ?? <ToCome>meaning to come</ToCome>}</div>
            {stillToCome && (
              <div className="g-source muted">
                {e.approved && <div>{e.his ? `Your wording, from your review of ${e.approved}.` : `Drafted for you; you approved it on ${e.approved}.`}</div>}
                {e.quote && (
                  <div>
                    {e.approved ? 'Your sentence' : 'From your sentence'}
                    {e.src ? ` (${e.src})` : ''}: “<Quoted text={e.quote} />”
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
