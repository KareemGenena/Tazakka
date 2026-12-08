import { useEffect, useMemo, useRef, useState } from 'react';
import { LABELS } from '../content/tags.ts';
import { PRAYERS, placeholderPhrase, prayerById, prayerStops, salahCount, stopStates, stopStatus } from '../lib/salah.ts';
import type { PrayStop } from '../lib/salah.ts';
import { href } from '../lib/router.ts';
import { setSetting, useSettings } from '../lib/settings.ts';
import { holdUpdates } from '../lib/update.ts';
import { AuthorNote, MediaBox } from './Bits.tsx';
import { PhraseCard, SlotWords } from './Phrase.tsx';
import { RichText } from './RichText.tsx';

/**
 * The whole Salah as a row of stations.
 *
 * Each station shows the placeholder until the day that teaches its words is
 * reached, then the real words. The five buttons set the number of rakaa, so
 * nobody has to guess 2, 3 or 4 ("You just pick Maghrib and it tells you 3").
 *
 * `throughDay` is the last day whose words are in place; `Infinity` shows the
 * complete prayer (the Library, and the opening of Day 1).
 */
export function SalahView({ throughDay }: { throughDay: number }) {
  const settings = useSettings();
  const prayer = prayerById(settings.prayer);
  const complete = throughDay === Infinity;

  const stops = useMemo(
    () => prayerStops(prayer.rakaat).filter((s) => stopStatus(s, throughDay) !== 'hidden'),
    [prayer.rakaat, throughDay],
  );
  const [index, setIndex] = useState(0);
  const at = Math.min(index, stops.length - 1);
  const stop = stops[at];

  // Someone may be praying with this screen in front of them: while it is
  // shown, the app never loads itself again to take an update.
  useEffect(() => holdUpdates(), []);

  // Keep the chosen station in view in the row.
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>('[aria-current="true"]');
    const box = strip.current;
    if (!el || !box) return;
    const target = el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2;
    box.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [at, prayer.id]);

  // Group the row by rakaa.
  const groups: { rakaa: number; stops: { stop: PrayStop; i: number }[] }[] = [];
  stops.forEach((s, i) => {
    const last = groups[groups.length - 1];
    if (last && last.rakaa === s.rakaa) last.stops.push({ stop: s, i });
    else groups.push({ rakaa: s.rakaa, stops: [{ stop: s, i }] });
  });

  const count = salahCount(throughDay);

  return (
    <div className="salah-view">
      <div className="prayer-chips" role="group" aria-label="Which prayer">
        {PRAYERS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`chip${p.id === prayer.id ? ' chip-on' : ''}`}
            aria-pressed={p.id === prayer.id}
            onClick={() => {
              setSetting('prayer', p.id);
              setIndex(0);
            }}
          >
            {p.name} <b>{p.rakaat}</b>
          </button>
        ))}
      </div>

      <div className="strip" ref={strip}>
        {groups.map((g) => (
          <div key={g.rakaa} className="strip-group">
            <div className="strip-rakaa">{g.rakaa === 0 ? 'After' : `Rakaa ${g.rakaa}`}</div>
            <div className="strip-tiles">
              {g.stops.map(({ stop: s, i }) => (
                <button
                  key={s.key}
                  type="button"
                  className={`tile tile-${stopStatus(s, throughDay)}`}
                  aria-current={i === at}
                  onClick={() => setIndex(i)}
                >
                  <span className="tile-mark" aria-hidden="true" />
                  <span className="tile-name">{s.station.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="legend">
        <span>
          <i className="dot dot-real" /> real words
        </span>
        <span>
          <i className="dot dot-partial" /> partly
        </span>
        <span>
          <i className="dot dot-placeholder" /> placeholder, for now
        </span>
      </div>

      <StopCard stop={stop} throughDay={throughDay} rakaat={prayer.rakaat} prayerName={prayer.name} />

      <div className="walk">
        <button type="button" className="btn btn-quiet" onClick={() => setIndex(Math.max(0, at - 1))} disabled={at === 0}>
          ‹ Previous
        </button>
        <span className="walk-count muted">
          {at + 1} of {stops.length}
        </span>
        <button type="button" className="btn btn-quiet" onClick={() => setIndex(Math.min(stops.length - 1, at + 1))} disabled={at === stops.length - 1}>
          Next station ›
        </button>
      </div>

      {!complete && (
        <div className="meter-block">
          <div className="meter-label">
            Your Salah: {count.real} of {count.total} parts in their real words
            {count.partial > 0 && <span className="muted"> · {count.partial} begun</span>}
          </div>
          <div className="meter" role="img" aria-label={`${count.real} of ${count.total}`}>
            <i style={{ width: `${(count.real / count.total) * 100}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

function StopCard({ stop, throughDay, rakaat, prayerName }: { stop: PrayStop; throughDay: number; rakaat: number; prayerName: string }) {
  const { stillToCome } = useSettings();
  const states = stopStates(stop, throughDay);
  const isAfter = stop.rakaa === 0;

  // One station, one thing to say. Until any of its words are learned, that
  // is the placeholder, said once. From the day its first words are learned
  // it is those words and nothing else: a part of the station not learned yet
  // adds no placeholder beside them. His rulings: while standing, "the
  // learner recites the ayat learned so far" (2026-12-07); in the sitting,
  // "the learner says the partly learned tashahhud until they learn the full
  // version" (2026-12-08).
  const begun = states.some((s) => s.learned.length > 0);
  const finished = states.every((s) => s.status === 'real');
  const nextDays = states.map((s) => s.nextDay).filter((d): d is number => d !== undefined);
  const firstDay = nextDays.length ? Math.min(...nextDays) : undefined;
  const named = (s: (typeof states)[number]) => states.length > 1 || s.slot.name !== stop.station.name;

  return (
    <div className="stop-card">
      <div className="stop-meta muted">{isAfter ? prayerName : `${prayerName} · rakaa ${stop.rakaa} of ${rakaat}`}</div>
      <h3 className="stop-name">
        <RichText text={stop.station.name} />
      </h3>
      {!isAfter && stillToCome && <MediaBox kind="picture" label={stop.station.picture} figure small />}
      {!begun && states.length > 1 ? (
        <div className="slot slot-placeholder">
          <PhraseCard id={placeholderPhrase().id} compact placeholder />
          {firstDay !== undefined && <p className="slot-next muted">Its real words begin on Day {firstDay}.</p>}
          {stillToCome && states.map((s) => (s.slot.gap ? <AuthorNote key={s.slot.id}>{s.slot.gap}</AuthorNote> : null))}
        </div>
      ) : (
        states.map((s) => <SlotWords key={s.slot.id} state={s} showName={named(s)} stationBegun={begun} />)
      )}
      {(stop.station.id === 'tashahhud' || stop.station.id === 'final-tashahhud') && begun && !finished && stillToCome && (
        <AuthorNote>
          Your ruling of 2026-12-08: the learner says the partly learned tashahhud until they learn the full version. So the sentences learned so far
          stand alone here, with no placeholder beside them.
        </AuthorNote>
      )}
    </div>
  );
}

/** The ten parts of the prayer as a small grid: the reward the learner can see filling. */
export function SalahMeter({ throughDay, link = true }: { throughDay: number; link?: boolean }) {
  const count = salahCount(throughDay);
  const body = (
    <>
      <div className="mini-strip" role="img" aria-label={`${count.real} of ${count.total} parts of your Salah are in their real words`}>
        {count.states.map((s) => (
          <span key={s.slot.id} className={`mini mini-${s.status}`} title={s.slot.name} />
        ))}
      </div>
      <div className="meter-label">
        {count.real} of {count.total} parts in their real words
        {count.partial > 0 && <span className="muted"> · {count.partial} begun</span>}
      </div>
    </>
  );
  return link ? (
    <a className="card card-link" href={href('/pray')}>
      <h2 className="card-title">Your Salah</h2>
      {body}
      <span className="card-go">Open {LABELS.pray} ›</span>
    </a>
  ) : (
    <div>{body}</div>
  );
}
