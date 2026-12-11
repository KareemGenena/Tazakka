import { useState } from 'react';
import type { ReactNode } from 'react';
import { DAYS } from '../content/days/index.ts';
import { LABELS } from '../content/tags.ts';
import type { Block, HadithBlock, ListBlock, PhraseBlock, SpecialBlock, StoreLinkBlock, TextBlock } from '../content/types.ts';
import { glossPlan, newWordsOn, plain } from '../lib/glossary.ts';
import { HIDDEN_UNTIL_LEARNED } from '../content/salah.ts';
import { phrase, placeholderPhrase, slot, slotState, station, zikr } from '../lib/salah.ts';
import { useSettings } from '../lib/settings.ts';
import { Arabic, AuthorNote, EntryArabic, MediaBox, Quoted, Quran, StillToCome, ToCome } from './Bits.tsx';
import { PhraseCard, SlotWords } from './Phrase.tsx';
import { RichText } from './RichText.tsx';
import { SalahView } from './SalahView.tsx';
import { useOpenTerm } from './TermSheet.tsx';

/** Where a block is being shown: which day (0 = before Day 1). */
export interface BlockContext {
  day: number;
}

/**
 * A step's blocks, drawn by status — the rule the app is built around:
 * finished words of his, and what he has reviewed and approved, show as
 * lesson text; his notes and the gaps show as "still to come" cards;
 * pictures, recordings and tools show as labelled boxes. With the "still to
 * come" view off, only what is there is shown. A draft is never shown in a
 * built app: only on the builder's computer, marked as a draft.
 */
export function BlockList({ blocks, ctx }: { blocks: Block[]; ctx: BlockContext }) {
  const { stillToCome } = useSettings();
  const storeLink = blocks.find((b): b is StoreLinkBlock => b.type === 'store-link');
  const visible = blocks.filter((b) => stillToCome || isContent(b));
  if (!visible.length) return <p className="muted empty-step">Nothing is written for this step yet.</p>;
  return (
    <>
      {visible.map((b) => (
        <BlockView key={b.id} block={b} ctx={ctx} storeLink={storeLink} />
      ))}
    </>
  );
}

/** A draft waits for his review: it is shown while the app is being built, never in a built app. */
const SHOW_DRAFTS = import.meta.env.DEV;

/** True for a block that holds something of his to read (not a gap, a box or a note). */
function isContent(b: Block): boolean {
  switch (b.type) {
    case 'text':
    case 'list':
      return b.status === 'kg' || b.status === 'published';
    case 'gap':
    case 'picture':
    case 'recording':
    case 'tool':
    case 'note':
      return false;
    case 'quran':
      return !b.proposed;
    default:
      return true;
  }
}

function BlockView({ block, ctx, storeLink }: { block: Block; ctx: BlockContext; storeLink?: StoreLinkBlock }) {
  const { stillToCome } = useSettings();
  const note = stillToCome && block.note ? <AuthorNote>{block.note}</AuthorNote> : null;

  switch (block.type) {
    case 'text':
      if (block.status === 'hint') {
        return (
          <StillToCome quote={block.text} origin={block.origin} src={block.src}>
            {note}
          </StillToCome>
        );
      }
      if (block.status === 'draft') {
        return SHOW_DRAFTS && stillToCome ? (
          <div className="draft">
            <span className="draft-flag">Draft, for your review. Not in the built app.</span>
            <TextView block={block} ctx={ctx} storeLink={storeLink} />
            {note}
          </div>
        ) : null;
      }
      return (
        <>
          <TextView block={block} ctx={ctx} storeLink={storeLink} />
          {stillToCome && block.status === 'published' && block.from && (
            <p className="written-from muted">
              Your note{block.src ? ` (${block.src})` : ''}: “<Quoted text={block.from} />”
            </p>
          )}
          {note}
        </>
      );

    case 'list':
      return (
        <>
          <ListView block={block} ctx={ctx} />
          {note}
        </>
      );

    case 'gap':
      return (
        <StillToCome label={block.label} detail={block.detail} quote={block.quote?.text} origin={block.quote?.origin} src={block.quote?.src}>
          {note}
        </StillToCome>
      );

    case 'phrase':
      return (
        <>
          <PhraseBlockView block={block} />
          {note}
        </>
      );

    case 'quran':
      if (block.proposed) {
        return (
          <div className="draft proposal">
            <span className="draft-flag">Proposed for your review ({block.proposed}). Not chosen yet.</span>
            <div className="quran-block">
              <div className="quran-ref muted">
                Quran {block.surah}:{block.from}
                {block.to !== block.from ? `–${block.to}` : ''}
              </div>
              <div className="quran-text">
                <Quran surah={block.surah} from={block.from} to={block.to} />
              </div>
            </div>
            {block.note && <p className="todo-detail">{block.note}</p>}
          </div>
        );
      }
      return (
        <div className="quran-block">
          <div className="quran-ref muted">
            Quran {block.surah}:{block.from}
            {block.to !== block.from ? `–${block.to}` : ''}
          </div>
          <div className="quran-text">
            <Quran surah={block.surah} from={block.from} to={block.to} />
          </div>
          {note}
        </div>
      );

    case 'hadith':
      return <HadithView block={block} ctx={ctx} note={note} />;

    case 'station':
      return (
        <>
          <StationView stationId={block.station} ctx={ctx} />
          {note}
        </>
      );

    case 'filmstrip':
      return (
        <div className="filmstrip" role="list">
          {block.stations.map((id, i) => (
            <div className="film-cell" role="listitem" key={id}>
              <span className="film-no">{i + 1}</span>
              <span className="film-pic" aria-hidden="true" />
              <span className="film-name">{station(id).name}</span>
            </div>
          ))}
        </div>
      );

    case 'picture':
      return (
        <MediaBox kind="picture" label={block.label} figure={block.figure}>
          {block.quote && (
            <span className="media-quote">
              In your words: “{block.quote.text}”
            </span>
          )}
          {note}
        </MediaBox>
      );

    case 'recording':
      return <MediaBox kind="recording" label={block.label} />;

    case 'tool':
      return <MediaBox kind="tool" label={`${block.label} (a later session)`} />;

    case 'store-link':
      return <StoreLinks block={block} />;

    case 'special':
      return <SpecialCard block={block} ctx={ctx} note={note} />;

    case 'salah':
      return <SalahView throughDay={block.mode === 'complete' ? Infinity : Math.max(1, ctx.day)} />;

    case 'recap':
      return <Recap day={ctx.day} />;

    case 'new-words':
      return <NewWords day={ctx.day} />;

    case 'note':
      return (
        <AuthorNote>
          {block.text}
          {block.quote && <> “{block.quote.text}”</>}
        </AuthorNote>
      );
  }
}

/** Which link a bracketed "[here]" leads to: the store for this phone, or the two buttons below. */
function storeHref(link: StoreLinkBlock | undefined): string | undefined {
  if (!link) return undefined;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return link.android.url;
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return link.ios.url;
  return undefined;
}

function TextView({ block, ctx, storeLink }: { block: TextBlock; ctx: BlockContext; storeLink?: StoreLinkBlock }) {
  const [gloss] = glossPlan(`${ctx.day}:${block.id}`, [block.text]);
  return (
    <p className="lesson-text">
      <RichText text={block.text} gloss={gloss} linkHref={storeHref(storeLink)} />
    </p>
  );
}

function ListView({ block, ctx }: { block: ListBlock; ctx: BlockContext }) {
  const { stillToCome } = useSettings();
  if (block.status === 'hint') {
    return <StillToCome quote={block.items.map((i) => i.text).join(' · ')} src={block.src} />;
  }
  const texts = block.items.map((i) => i.text);
  const plan = glossPlan(`${ctx.day}:${block.id}`, texts);
  const whole = texts.map(plain).join(' ');
  const List = block.ordered ? 'ol' : 'ul';
  return (
    <List className="lesson-list">
      {block.items.map((item, i) => (
        <li key={i}>
          <RichText text={item.text} gloss={plan[i]} blockText={whole} />
          {item.picture && stillToCome && <MediaBox kind="picture" label={item.picture} figure small />}
        </li>
      ))}
    </List>
  );
}

function PhraseBlockView({ block }: { block: PhraseBlock }) {
  const isPlaceholder = block.phrases.length === 1 && block.phrases[0] === placeholderPhrase().id && !block.fills;
  const s = block.fills ? slot(block.fills) : undefined;
  const replaces = s && !s.fromStart && !HIDDEN_UNTIL_LEARNED.includes(s.id);
  // Words said after a part, which are not of it (Ameen after the Surah): they take nobody's place.
  const after = block.phrases.every((id) => phrase(id).label);
  return (
    <div className="phrase-group">
      {block.phrases.map((id) => (
        <PhraseCard key={id} id={id} times={block.times} placeholder={isPlaceholder} />
      ))}
      {s && (
        <p className="fills">
          <span className="fills-flag">{after ? 'Said after' : replaces ? 'Takes the place of the placeholder in' : 'Its place in your Salah'}</span> {s.name}
        </p>
      )}
    </div>
  );
}

/**
 * A hadith. As he typed it in his plan (no marks yet), or — once he has
 * approved it — as printed at its source and cut by script, with the line
 * that introduces it, its translation and its reference.
 */
function HadithView({ block, ctx, note }: { block: HadithBlock; ctx: BlockContext; note: ReactNode }) {
  const { stillToCome } = useSettings();
  const z = block.azkar ? zikr(block.azkar) : undefined;
  const [gloss] = glossPlan(`${ctx.day}:${block.id}`, [block.translation ?? '']);
  return (
    <div className="hadith-block">
      {block.intro && <p className="hadith-intro">{block.intro}</p>}
      <div className="hadith-text">
        <Arabic text={z ? z.lines.join(' ') : (block.arabic ?? '')} />
      </div>
      {block.translation && (
        <p className="hadith-translation">
          “<RichText text={block.translation} gloss={gloss} />”
        </p>
      )}
      {block.source && <p className="hadith-source muted">{block.source}</p>}
      {stillToCome && (
        <p className="phrase-foot muted">
          {z
            ? `Arabic: cut by script from ${z.hadith} as printed at sunnah.com.`
            : `Arabic as you typed it in your plan${block.src ? ` (${block.src})` : ''}; the diacritics come with the verified text.`}
        </p>
      )}
      {note}
    </div>
  );
}

/** A station as the lesson shows it: its picture, its name, what is said in it on this day. */
function StationView({ stationId, ctx }: { stationId: string; ctx: BlockContext }) {
  const { stillToCome } = useSettings();
  const st = station(stationId);
  const day = Math.max(1, ctx.day);
  const states = st.slots.map((id) => slotState(id, day)).filter((s) => s.status !== 'hidden');
  return (
    <div className="station-card">
      {st.item > 0 && <div className="station-no muted">Station {st.item} of your list</div>}
      <h3 className="station-name">
        <RichText text={st.name} />
      </h3>
      {stillToCome && <MediaBox kind="picture" label={st.picture} figure />}
      {st.caption ? (
        <p className="lesson-text">
          <RichText text={st.caption} />
        </p>
      ) : (
        stillToCome && <StillToCome label="How to do it: the caption for this station" />
      )}
      <div className="station-say">
        <div className="station-say-head muted">What you say here on Day {day}</div>
        {states.map((s) => (
          <SlotWords key={s.slot.id} state={s} showName={states.length > 1 || s.slot.name !== st.name} />
        ))}
      </div>
    </div>
  );
}

/** The opening words of a paragraph of his, cut at a word: what a closed card says it holds. */
function opening(text: string): string {
  const words = plain(text).replace(/[[\]]/g, '').split(/\s+/);
  let out = '';
  for (const w of words) {
    if (out && (out + ' ' + w).length > 36) break;
    out = out ? `${out} ${w}` : w;
  }
  return `${out.replace(/[,.;:]$/, '')}…`;
}

/** The closed card for a special circumstance. One tap opens it. */
function SpecialCard({ block, ctx, note }: { block: SpecialBlock; ctx: BlockContext; note: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openings = block.blocks.flatMap((b) => (b.type === 'text' && b.status !== 'hint' ? [opening(b.text)] : []));
  return (
    <div className={`special${open ? ' special-open' : ''}`}>
      <button type="button" className="special-head" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span className="special-main">
          <span className="special-title">{LABELS.specialCircumstances}</span>
          {!open &&
            openings.map((o) => (
              <span key={o} className="special-opening muted">
                {o}
              </span>
            ))}
        </span>
        <span className="special-chevron" aria-hidden="true">
          {open ? '–' : '+'}
        </span>
      </button>
      {open && (
        <div className="special-body">
          <BlockList blocks={block.blocks} ctx={ctx} />
        </div>
      )}
      {note}
    </div>
  );
}

function StoreLinks({ block }: { block: StoreLinkBlock }) {
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const { stillToCome } = useSettings();
  return (
    <div className="store-links">
      {(android || !ios) && (
        <a className="btn" href={block.android.url} target="_blank" rel="noreferrer">
          Google Play (Android)
        </a>
      )}
      {(ios || !android) && (
        <a className="btn" href={block.ios.url} target="_blank" rel="noreferrer">
          App Store (iPhone, iPad)
        </a>
      )}
      {stillToCome && (
        <AuthorNote>
          Both links are the ones in your plan ({block.src}). A phone is shown only its own store; a computer is shown both.
        </AuthorNote>
      )}
    </div>
  );
}

/** Recap: one screen, what was learned the day before. No questions, nothing about the assignment. */
function Recap({ day }: { day: number }) {
  const { stillToCome } = useSettings();
  const before = DAYS.find((d) => d.day === day - 1);
  const ids: string[] = [];
  const items: { id: string; times?: number }[] = [];
  for (const step of before?.steps ?? []) {
    if (step.tag !== 'salah') continue;
    for (const b of step.blocks) {
      if (b.type !== 'phrase') continue;
      for (const id of b.phrases) {
        if (ids.includes(id)) continue;
        ids.push(id);
        items.push({ id, times: b.times });
      }
    }
  }
  return (
    <div className="recap">
      <p className="recap-head">The words of Day {day - 1}</p>
      {items.length ? (
        items.map((it) => <PhraseCard key={it.id} id={it.id} compact times={it.times} />)
      ) : (
        <p className="muted">Day {day - 1} taught no new words.</p>
      )}
      {stillToCome && (
        <AuthorNote>
          Recap is worked out by the app: the words taught in the Salah steps of the day before, nothing else. It asks no questions and never mentions
          the assignment. Whether it stays, and where it sits, is still open (07 §10.1).
        </AuthorNote>
      )}
    </div>
  );
}

/** The day's small glossary: the Arabic-origin words first met that day. */
function NewWords({ day }: { day: number }) {
  const { stillToCome } = useSettings();
  const openTerm = useOpenTerm();
  const words = newWordsOn(day);
  return (
    <div className="new-words">
      {words.length ? (
        <ul className="word-list">
          {words.map((e) => (
            <li key={e.id}>
              <button type="button" className="term" onClick={() => openTerm(e.id)}>
                {e.term}
              </button>
              <EntryArabic entry={e} className="word-arabic" />
              <span className="word-meaning">{e.meaning ?? (stillToCome ? <ToCome>meaning to come</ToCome> : '')}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">No new words are met on Day {day}.</p>
      )}
      {stillToCome && (
        <AuthorNote>
          Worked out by the app: the Arabic-origin words first met on this day{day === 1 ? ' (and in the welcome)' : ''}, in the order of the glossary,
          with the meanings you approved on 2026-12-08. Each word will play your recording.
        </AuthorNote>
      )}
    </div>
  );
}
