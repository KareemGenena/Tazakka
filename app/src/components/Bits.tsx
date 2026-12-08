import type { ReactNode } from 'react';
import type { GlossaryEntry, Origin } from '../content/types.ts';
import { tokenizeQuote } from '../lib/glossary.ts';
import { ayah, ayahNumber, mushafText } from '../lib/mushaf.ts';
import { phrase, zikr } from '../lib/salah.ts';
import { figureLabel, useSettings } from '../lib/settings.ts';

/** Arabic that is NOT Quran (azkar, hadith, single words): Noto Naskh Arabic. */
export function Arabic({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`ar ${className}`} dir="rtl" lang="ar">
      {text}
    </span>
  );
}

/**
 * Quran text: the Tanzil characters, mapped for the Mushaf font at display
 * time only, in KFGQPC Uthmanic Hafs. Never typed, never altered.
 */
export function Quran({ surah, from, to, numbers = true }: { surah: number; from: number; to: number; numbers?: boolean }) {
  const parts: ReactNode[] = [];
  for (let n = from; n <= to; n++) {
    const text = ayah(surah, n);
    parts.push(
      <span key={n}>
        {text ? mushafText(text) : `[${surah}:${n} — not fetched]`}
        {numbers && <span className="ayah-no"> {ayahNumber(n)}</span>}{' '}
      </span>,
    );
  }
  return (
    <span className="quran" dir="rtl" lang="ar">
      {parts}
    </span>
  );
}

/** A word or two of the Quran text set in the Mushaf font (the app's name in Arabic letters). */
export function QuranWord({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`quran ${className}`} dir="rtl" lang="ar">
      {mushafText(text)}
    </span>
  );
}

/**
 * The Arabic of a glossary entry. A whole phrase shows the Arabic of its
 * line in the table he approved (an ayah from the Tanzil text, a zikr as cut
 * from its hadith); a single word shows the Arabic he typed, where he did.
 * Null when there is none yet.
 */
export function EntryArabic({ entry, className = '' }: { entry: GlossaryEntry; className?: string }) {
  if (entry.phraseId) {
    const p = phrase(entry.phraseId);
    if (p.quran) {
      return (
        <span className={className}>
          <Quran surah={p.quran.surah} from={p.quran.ayah} to={p.quran.ayah} numbers={false} />
        </span>
      );
    }
    const z = zikr(entry.phraseId);
    if (z) return <Arabic text={z.lines.join(' ')} className={className} />;
  }
  return entry.arabic ? <Arabic text={entry.arabic} className={className} /> : null;
}

/** A small mark for a piece that is not there yet. */
export function ToCome({ children }: { children: ReactNode }) {
  return <span className="to-come">{children}</span>;
}

/** His words, quoted as typed; only the Arabic inside is set in its own font. */
export function Quoted({ text }: { text: string }) {
  return (
    <>
      {tokenizeQuote(text).map((t, i) =>
        t.kind === 'arabic' ? <Arabic key={i} text={t.text} /> : <span key={i}>{t.kind === 'text' ? t.text : ''}</span>,
      )}
    </>
  );
}

const originLabel = (origin: Origin | undefined, src: string | undefined) => {
  if (origin === 'decisions') return `your answers of 2026-12-07${src ? ` (${src})` : ''}`;
  return `your plan${src ? `, ${src}` : ''}`;
};

/**
 * The card that makes a gap visible. `hint`: a note of his about what to
 * write, quoted exactly. `gap`: something missing, named plainly.
 */
export function StillToCome({
  label,
  detail,
  quote,
  origin,
  src,
  children,
}: {
  label?: string;
  detail?: string;
  quote?: string;
  origin?: Origin;
  src?: string;
  children?: ReactNode;
}) {
  return (
    <div className="todo">
      <div className="todo-head">
        <span className="todo-flag">Still to come</span>
        {label && <span className="todo-label">{label}</span>}
      </div>
      {detail && <p className="todo-detail">{detail}</p>}
      {quote && (
        <figure className="todo-quote">
          <figcaption>
            {label ? 'In your words' : 'Your note'} <span className="muted">· {originLabel(origin, src)}</span>
          </figcaption>
          <blockquote>
            <Quoted text={quote} />
          </blockquote>
        </figure>
      )}
      {children}
    </div>
  );
}

/** A note for Kareem. Never lesson text; shown only with the "still to come" view. */
export function AuthorNote({ children }: { children: ReactNode }) {
  return (
    <p className="author-note">
      <span className="author-note-flag">Note for Kareem</span> {children}
    </p>
  );
}

const ICONS: Record<string, string> = {
  picture: 'M4 5h16v14H4z M4 15l4-4 4 4 3-3 5 5 M9 9.5a1 1 0 1 0 0.01 0',
  recording: 'M12 4v9 M9 7v3 M15 7v3 M6 9v1 M18 9v1 M8 16a4 4 0 0 0 8 0 M12 20v-0.5',
  tool: 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M12 8a4 4 0 1 0 0.01 0',
};

/** A labelled box that says which picture, recording or tool belongs here. */
export function MediaBox({
  kind,
  label,
  figure,
  small,
  children,
}: {
  kind: 'picture' | 'recording' | 'tool';
  label: string;
  /** The brother set and the sister set each need their own. */
  figure?: boolean;
  small?: boolean;
  children?: ReactNode;
}) {
  const settings = useSettings();
  const kindLabel = kind === 'picture' ? 'Picture' : kind === 'recording' ? 'Recording' : 'To be built';
  return (
    <div className={`media media-${kind}${small ? ' media-small' : ''}`}>
      <svg className="media-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={ICONS[kind]} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="media-text">
        <span className="media-kind">{kindLabel}</span>
        <span className="media-label">{label}</span>
        {figure && <span className="media-figure">{figureLabel(settings.figure)}</span>}
        {children}
      </div>
    </div>
  );
}
