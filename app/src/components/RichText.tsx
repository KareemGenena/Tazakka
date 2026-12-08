import type { ReactNode } from 'react';
import { entry, glossFor, tokenize } from '../lib/glossary.ts';
import type { Token } from '../lib/glossary.ts';
import { useSettings } from '../lib/settings.ts';
import { Arabic, ToCome } from './Bits.tsx';
import { useOpenTerm } from './TermSheet.tsx';

const EMPTY: ReadonlySet<string> = new Set();

/**
 * A paragraph of his, drawn. The text itself is never changed:
 *  - Arabic-origin words are shown in green and open their meaning on a tap;
 *  - at a word's first appearance in the course, its meaning is written
 *    after it — his own, or "meaning to come";
 *  - Arabic inside the English is set in the Naskh face;
 *  - an instruction to Claude sitting inside the paragraph is shown as his
 *    note, apart from the lesson text.
 */
export function RichText({
  text,
  gloss = EMPTY,
  blockText,
  linkHref,
}: {
  text: string;
  /** The words to gloss inline here (see `glossPlan`). */
  gloss?: ReadonlySet<string>;
  /** The whole block's text: a word is not glossed where the block already explains it. */
  blockText?: string;
  /** Where a bracketed link word ("[here]") leads. */
  linkHref?: string;
}) {
  const openTerm = useOpenTerm();
  const { stillToCome } = useSettings();
  const glossed = new Set<string>();

  const draw = (tokens: Token[], inNote: boolean): ReactNode[] =>
    tokens.map((t, i) => {
      switch (t.kind) {
        case 'text':
          return <span key={i}>{t.text}</span>;
        case 'arabic':
          return <Arabic key={i} text={t.text} />;
        case 'link':
          return linkHref ? (
            <a key={i} className="inline-link" href={linkHref} target={linkHref.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {t.text}
            </a>
          ) : (
            <span key={i} className="inline-link">
              {t.text}
            </span>
          );
        case 'note':
          return stillToCome ? (
            <span key={i} className="his-note">
              <span className="his-note-flag">your note</span>
              {draw(t.tokens, true)}
            </span>
          ) : null;
        case 'term': {
          let after: ReactNode = null;
          if (!inNote && gloss.has(t.id) && !glossed.has(t.id)) {
            glossed.add(t.id);
            const e = entry(t.id);
            const g = e ? glossFor(e, blockText ?? text) : { kind: 'none' as const };
            if (g.kind === 'meaning') after = <span className="gloss"> ({g.text})</span>;
            else if (g.kind === 'to-come' && stillToCome)
              after = (
                <span className="gloss">
                  {' '}
                  <ToCome>meaning to come</ToCome>
                </span>
              );
          }
          return (
            <span key={i}>
              <button type="button" className="term" onClick={() => openTerm(t.id)}>
                {t.text}
              </button>
              {after}
            </span>
          );
        }
      }
    });

  return <>{draw(tokenize(text), false)}</>;
}
