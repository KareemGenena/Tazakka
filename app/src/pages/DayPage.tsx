import { useEffect } from 'react';
import { AuthorNote } from '../components/Bits.tsx';
import { BlockList } from '../components/Blocks.tsx';
import { PhraseCard } from '../components/Phrase.tsx';
import { SalahMeter } from '../components/SalahView.tsx';
import { getDay, tagName } from '../lib/course.ts';
import { TAGS } from '../content/tags.ts';
import { completeDay, completedThrough, currentDay, isDone, isOpen, savedStep, useProgress, visit } from '../lib/progress.ts';
import { go, href } from '../lib/router.ts';
import { taughtOn } from '../lib/salah.ts';
import { useSettings } from '../lib/settings.ts';

/**
 * A day: a run of steps, one screen each, with Back and Next and a progress
 * bar for the day. Every Back and Next is saved, by day and by step, so the
 * learner is led back to the exact place.
 */
export function DayPage({ day: n, step: stepParam }: { day: number; step?: number }) {
  const progress = useProgress();
  const { stillToCome } = useSettings();
  const day = getDay(n);
  const total = day?.steps.length ?? 0;
  const saved = Math.min(savedStep(progress, n), Math.max(0, total - 1));
  const index = stepParam ? Math.min(stepParam, total) - 1 : saved;

  // "#/day/3" opens Day 3 where it was left.
  useEffect(() => {
    if (!day) return;
    if (!stepParam || stepParam > total) go(`/day/${n}/${Math.min(stepParam ?? saved + 1, total)}`, { replace: true });
  }, [day, n, stepParam, saved, total]);

  // Remember the place.
  useEffect(() => {
    if (day && stepParam && stepParam <= total) visit(n, index);
  }, [day, n, index, stepParam, total]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [n, index]);

  if (!day) {
    return (
      <div className="page">
        <h1 className="page-title">Day {n}</h1>
        <p className="muted">This day does not exist yet.</p>
        <a className="btn" href={href('/path')}>
          Back to the path
        </a>
      </div>
    );
  }

  const step = day.steps[index];
  const done = isDone(progress, n);
  const open = isOpen(progress, n);
  const preview = !open && !done;
  const cur = currentDay(progress);
  const isLast = index === total - 1;
  const tag = TAGS.find((t) => t.id === step.tag);

  const next = () => {
    if (!isLast) return go(`/day/${n}/${index + 2}`);
    if (preview) return go('/path');
    if (!done) completeDay(n);
    go(`/day/${n}/done`);
  };
  const back = () => {
    if (index > 0) go(`/day/${n}/${index}`);
    else go('/path');
  };

  return (
    <div className="page day-page">
      <div className="day-bar">
        <a className="day-back" href={href('/path')} aria-label="Back to the path">
          ‹
        </a>
        <div className="day-bar-main">
          <div className="day-bar-top">
            <span className="day-name">Day {n}</span>
            <span className="day-count muted">
              {index + 1} of {total}
            </span>
          </div>
          <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label={`Step ${index + 1} of ${total}`}>
            <i style={{ width: `${((index + 1) / total) * 100}%` }} />
          </div>
        </div>
      </div>

      {preview && (
        <div className="preview-bar">
          <span>
            Preview. {cur !== undefined ? `You are on Day ${cur}.` : ''} Nothing here counts as progress.
          </span>
          {cur !== undefined && <a href={href(`/day/${cur}`)}>Back to my day</a>}
        </div>
      )}

      <div className="step-head">
        <span className={`step-tag step-tag-${step.tag}`}>{tagName(step.tag)}</span>
        {step.title && <h1 className="step-title">{step.title}</h1>}
      </div>
      {stillToCome && tag && !step.title && <p className="step-holds muted">{tag.holds}</p>}

      <div className="step-body">
        <BlockList blocks={step.blocks} ctx={{ day: n }} />
      </div>

      <div className="foot">
        <button type="button" className="btn" onClick={back}>
          {index === 0 ? 'The path' : 'Back'}
        </button>
        <button type="button" className="btn primary" onClick={next}>
          {!isLast ? 'Next' : preview ? 'End of the preview' : done ? 'Finish' : `Complete Day ${n}`}
        </button>
      </div>
    </div>
  );
}

/** The closing screen of a day: what it added to the learner's Salah, and the way on. */
export function DayDonePage({ day: n }: { day: number }) {
  const progress = useProgress();
  const { stillToCome } = useSettings();
  const day = getDay(n);
  const done = isDone(progress, n);

  useEffect(() => {
    if (day && !done) go(`/day/${n}`, { replace: true });
  }, [day, done, n]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [n]);

  if (!day || !done) return null;
  const added = taughtOn(n);
  const nextDay = getDay(n + 1);
  const bySlot = new Map<string, typeof added>();
  for (const a of added) bySlot.set(a.slot.id, [...(bySlot.get(a.slot.id) ?? []), a]);

  return (
    <div className="page done-page">
      <div className="done-mark" aria-hidden="true">
        ✓
      </div>
      <h1 className="page-title done-title">Day {n} completed</h1>

      <section className="card">
        <h2 className="card-title">Added to your Salah on Day {n}</h2>
        {added.length ? (
          [...bySlot.values()].map((parts) => (
            <div key={parts[0].slot.id} className="slot">
              <div className="slot-name">{parts[0].slot.name}</div>
              {parts.map((a) => (
                <PhraseCard key={a.part.phrase} id={a.part.phrase} compact times={a.part.times} />
              ))}
            </div>
          ))
        ) : (
          <p className="muted">No new words of the prayer on this day.</p>
        )}
        <SalahMeter throughDay={Math.max(1, completedThrough(progress))} link={false} />
      </section>

      {day.complete && <BlockList blocks={day.complete} ctx={{ day: n }} />}
      {stillToCome && <AuthorNote>Encouragement here is quiet on purpose: what was added to the prayer is the reward. The chime, in or out, is still open (07 §10.2).</AuthorNote>}

      <div className="done-actions">
        {nextDay && (
          <a className="btn primary" href={href(`/day/${nextDay.day}`)}>
            Go on to Day {nextDay.day}
          </a>
        )}
        <a className="btn" href={href('/')}>
          Back to Today
        </a>
      </div>
    </div>
  );
}
