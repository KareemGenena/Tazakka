import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { entry, whereFirst } from '../lib/glossary.ts';
import { href } from '../lib/router.ts';
import { useSettings } from '../lib/settings.ts';
import { EntryArabic, ToCome } from './Bits.tsx';

/**
 * The small card that opens when a green word is tapped: the word, its
 * meaning, and where his recording of it will play. Touch screens have no
 * hover, so the tap does both jobs.
 */
const TermContext = createContext<(id: string) => void>(() => undefined);
export const useOpenTerm = () => useContext(TermContext);

export function TermSheetProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  const openTerm = useCallback((id: string) => setOpen(id), []);
  const close = useCallback(() => setOpen(null), []);
  const { stillToCome } = useSettings();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', close);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', close);
    };
  }, [open, close]);

  const e = open ? entry(open) : undefined;
  const sheet = useMemo(() => {
    if (!e) return null;
    return (
      <div className="sheet-backdrop" onClick={close}>
        <aside className="sheet" role="dialog" aria-label={e.term} onClick={(ev) => ev.stopPropagation()}>
          <button type="button" className="sheet-close" onClick={close} aria-label="Close">
            ×
          </button>
          <div className="sheet-term">
            <span className="term-word">{e.term}</span>
            {e.phraseId || e.arabic ? <EntryArabic entry={e} className="sheet-arabic" /> : stillToCome && <ToCome>Arabic to come</ToCome>}
          </div>
          {e.meaning ? <p className="sheet-meaning">{e.meaning}</p> : <p className="sheet-meaning"><ToCome>meaning to come</ToCome></p>}
          <div className="sheet-play">
            <button type="button" className="play-btn" disabled aria-label="Play the recording (to come)">
              ▶
            </button>
            <span className="muted">{stillToCome ? 'Recording to come: your pronunciation of this word' : 'Recording to come'}</span>
          </div>
          {stillToCome && <p className="sheet-where muted">{whereFirst(e.id)}</p>}
          <a className="sheet-link" href={href(`/glossary/${encodeURIComponent(e.id)}`)}>
            Open the glossary
          </a>
        </aside>
      </div>
    );
  }, [e, close, stillToCome]);

  return (
    <TermContext.Provider value={openTerm}>
      {children}
      {sheet}
    </TermContext.Provider>
  );
}
