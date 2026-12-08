import { SURAH_NAMES } from '../content/phrases.ts';
import { phrase, placeholderPhrase, zikr } from '../lib/salah.ts';
import type { SlotState } from '../lib/salah.ts';
import { useSettings } from '../lib/settings.ts';
import { Arabic, AuthorNote, MediaBox, Quran, ToCome } from './Bits.tsx';
import { RichText } from './RichText.tsx';

/**
 * One line of the table he approved: the Arabic, the transliteration, the
 * translation, and the place of his recording.
 *
 * `compact` is the form used inside the prayer strip and the Recap.
 */
export function PhraseCard({
  id,
  compact = false,
  times,
  placeholder = false,
  day,
}: {
  id: string;
  compact?: boolean;
  times?: number;
  /** It is standing in for words not yet learned. */
  placeholder?: boolean;
  /** The day it was taught, shown as a small tag. */
  day?: number;
}) {
  const p = phrase(id);
  const z = zikr(id);
  const { stillToCome } = useSettings();
  const mine = (shown: string, his: string | undefined, givenInReview: boolean | undefined) =>
    shown === his ? 'yours, from your plan' : givenInReview ? 'yours, from your review of 2026-12-08' : 'drafted for you; you approved it on 2026-12-08';
  return (
    <div className={`phrase${compact ? ' phrase-compact' : ''}${placeholder ? ' phrase-placeholder' : ''}${p.label ? ' phrase-aside' : ''}`}>
      <div className="phrase-tags">
        {p.quran && (
          <span className="tag tag-quiet">
            {SURAH_NAMES[p.quran.surah] ?? 'Quran'} {p.quran.surah}:{p.quran.ayah}
          </span>
        )}
        {p.label && <span className="tag tag-aside">{p.label}</span>}
        {placeholder && <span className="tag tag-placeholder">placeholder, for now</span>}
        {times && <span className="tag tag-times">× {times}</span>}
        {day !== undefined && !placeholder && <span className="tag tag-day">Day {day}</span>}
      </div>

      {p.quran ? (
        <div className="phrase-arabic">
          <Quran surah={p.quran.surah} from={p.quran.ayah} to={p.quran.ayah} />
        </div>
      ) : z ? (
        <div className="phrase-arabic">
          <Arabic text={z.lines.join(' ')} />
        </div>
      ) : (
        stillToCome && (
          <div className="phrase-arabic phrase-missing">
            <ToCome>Arabic to come, from a verified source</ToCome>
          </div>
        )
      )}

      <div className="phrase-translit">{p.translit}</div>
      <div className="phrase-meaning">{p.meaning}</div>
      {p.remark && (
        <p className="phrase-remark">
          <RichText text={p.remark} />
        </p>
      )}

      {!compact && stillToCome && (
        <>
          <MediaBox kind="recording" label={`${p.translit}: your voice, a slow teaching take and a natural take`} small />
          <p className="phrase-foot muted">
            {p.quran
              ? 'Arabic: the Tanzil Uthmani text, by script. '
              : z
                ? `Arabic: cut by script from ${z.hadith} as printed at sunnah.com. `
                : ''}
            Transliteration: {mine(p.translit, p.plan?.translit, p.reviewed?.translit)}. Translation: {mine(p.meaning, p.plan?.meaning, p.reviewed?.meaning)}.{' '}
            {p.src ? `In your plan: ${p.src}.` : 'Not in your plan.'}
          </p>
          {p.note && <AuthorNote>{p.note}</AuthorNote>}
        </>
      )}
    </div>
  );
}

/**
 * What is said in one part of the prayer on a given day: its real words where
 * they are learned, the placeholder where they are not.
 *
 * `stationBegun`: other words of the same station are already learned. The
 * learner then says those and nothing else, so a part not learned yet shows
 * no placeholder, only the day its words begin.
 */
export function SlotWords({ state, showName, stationBegun = false }: { state: SlotState; showName: boolean; stationBegun?: boolean }) {
  const { stillToCome } = useSettings();
  const { slot, status, learned, nextDay } = state;
  return (
    <div className={`slot slot-${status}${status === 'placeholder' && stationBegun ? ' slot-later' : ''}`}>
      {showName && <div className="slot-name">{slot.name}</div>}
      {status === 'placeholder' ? (
        <>
          {!stationBegun && <PhraseCard id={placeholderPhrase().id} compact placeholder />}
          {nextDay !== undefined && <p className="slot-next muted">{stationBegun ? `Its words begin on Day ${nextDay}.` : `Its real words begin on Day ${nextDay}.`}</p>}
          {slot.gap && stillToCome && <AuthorNote>{slot.gap}</AuthorNote>}
        </>
      ) : (
        <>
          {/* By position: a part may hold the same words twice (the closing words of the tashahhud). */}
          {learned.map((part, i) => (
            <PhraseCard key={`${i}-${part.phrase}`} id={part.phrase} compact times={part.times} day={part.day} />
          ))}
          {status === 'partial' && nextDay !== undefined && <p className="slot-next muted">More of it on Day {nextDay}.</p>}
        </>
      )}
    </div>
  );
}
