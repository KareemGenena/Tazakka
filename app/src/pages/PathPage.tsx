import { useState } from 'react';
import { AuthorNote, Quoted } from '../components/Bits.tsx';
import { DAYS, dayLine, dayStats } from '../lib/course.ts';
import { currentDay, isDone, isOpen, useProgress } from '../lib/progress.ts';
import { go, href } from '../lib/router.ts';
import { useSettings } from '../lib/settings.ts';

/**
 * Path: every day of the course, in order. Done days are ticked, the
 * learner's day is marked, later days are visible and can be previewed —
 * graduated learning with nothing hidden.
 */
export function PathPage() {
  const progress = useProgress();
  const { stillToCome } = useSettings();
  const cur = currentDay(progress);
  const [asking, setAsking] = useState<number | null>(null);

  return (
    <div className="page">
      <h1 className="page-title">The path</h1>
      <p className="muted page-lead">Go at your own pace. A day opens when the one before it is completed; later days can be looked at ahead.</p>
      <ol className="path">
        {DAYS.map((d) => {
          const done = isDone(progress, d.day);
          const open = isOpen(progress, d.day);
          const state = done ? 'done' : d.day === cur ? 'current' : 'later';
          const stats = dayStats(d);
          const line = dayLine(d);
          const body = (
            <>
              <span className={`mark mark-${state}`} aria-hidden="true">
                {done ? '✓' : ''}
              </span>
              <span className="path-body">
                <span className="path-head">
                  <span className="path-day">Day {d.day}</span>
                  <span className={`pill pill-${state}`}>{done ? 'completed' : state === 'current' ? 'you are here' : 'later'}</span>
                </span>
                {line && (
                  <span className="path-line">
                    <Quoted text={line} />
                  </span>
                )}
                <span className="path-meta muted">
                  {stats.steps} steps
                  {stillToCome && (
                    <>
                      {' '}
                      · your words {stats.his} · your notes {stats.hints} · still to come {stats.gaps}
                    </>
                  )}
                </span>
              </span>
              <span className="path-go" aria-hidden="true">
                ›
              </span>
            </>
          );
          return (
            <li key={d.day} className={`path-row is-${state}`}>
              {open || done ? (
                <a className="path-link" href={href(`/day/${d.day}`)}>
                  {body}
                </a>
              ) : (
                <button type="button" className="path-link" onClick={() => setAsking(asking === d.day ? null : d.day)} aria-expanded={asking === d.day}>
                  {body}
                </button>
              )}
              {asking === d.day && (
                <div className="path-ask">
                  <span>
                    You are on Day {cur}. Preview Day {d.day}?
                  </span>
                  <span className="path-ask-actions">
                    <button type="button" className="btn" onClick={() => setAsking(null)}>
                      Not now
                    </button>
                    <button type="button" className="btn primary" onClick={() => go(`/day/${d.day}`)}>
                      Preview
                    </button>
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {stillToCome && (
        <AuthorNote>
          Days 1–11 are your skeleton. Thirty days is the target, “if we have enough content”. The line under each day is made only of your own headings and
          the words that day teaches; the days have no titles yet.
        </AuthorNote>
      )}
    </div>
  );
}
