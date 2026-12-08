import { SURAH_NAMES } from '../content/phrases.ts';
import { phrase, phraseLabel, placeholderPhrase } from '../lib/salah.ts';
import type { SlotState } from '../lib/salah.ts';
import { useSettings } from '../lib/settings.ts';
import { Arabic, AuthorNote, MediaBox, Quran, ToCome } from './Bits.tsx';

/**
 * One phrase: the Arabic, his transliteration, the meaning, and the place of
 * his recording. Whatever his plan does not give yet is shown as "to come".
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
  const { stillToCome } = useSettings();
  return (
    <div className={`phrase${compact ? ' phrase-compact' : ''}${placeholder ? ' phrase-placeholder' : ''}`}>
      <div className="phrase-tags">
        {p.quran && (
          <span className="tag tag-quiet">
            {SURAH_NAMES[p.quran.surah] ?? 'Quran'} {p.quran.surah}:{p.quran.ayah}
          </span>
        )}
        {placeholder && <span className="tag tag-placeholder">placeholder, for now</span>}
        {times && <span className="tag tag-times">× {times}</span>}
        {day !== undefined && !placeholder && <span className="tag tag-day">Day {day}</span>}
      </div>

      {p.quran ? (
        <div className="phrase-arabic">
          <Quran surah={p.quran.surah} from={p.quran.ayah} to={p.quran.ayah} />
        </div>
      ) : p.arabic ? (
        <div className="phrase-arabic">
          <Arabic text={p.arabic} />
        </div>
      ) : (
        stillToCome && (
          <div className="phrase-arabic phrase-missing">
            <ToCome>Arabic to come, from a verified source</ToCome>
          </div>
        )
      )}

      {p.translit ? <div className="phrase-translit">{p.translit}</div> : stillToCome && <div className="phrase-line"><ToCome>transliteration to come</ToCome></div>}
      {p.meaning ? <div className="phrase-meaning">{p.meaning}</div> : stillToCome && <div className="phrase-line"><ToCome>meaning to come</ToCome></div>}

      {!compact && stillToCome && (
        <>
          <MediaBox kind="recording" label={`${phraseLabel(p)}: your voice, a slow teaching take and a natural take`} small />
          <p className="phrase-foot muted">
            {p.quran ? 'Quran text from the Tanzil Uthmani text, by script. ' : p.arabic ? 'Arabic as you typed it in your plan; the diacritics come with the verified text. ' : ''}
            In your plan: {p.src}.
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
          {learned.map((part) => (
            <PhraseCard key={part.phrase} id={part.phrase} compact times={part.times} day={part.day} />
          ))}
          {status === 'partial' && nextDay !== undefined && <p className="slot-next muted">More of it on Day {nextDay}.</p>}
        </>
      )}
    </div>
  );
}
