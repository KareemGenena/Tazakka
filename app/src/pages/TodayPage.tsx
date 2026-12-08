import { MediaBox } from '../components/Bits.tsx';
import { SalahMeter } from '../components/SalahView.tsx';
import { DAYS, getDay, stepLabel } from '../lib/course.ts';
import { LAST_DAY, completedThrough, currentDay, isDone, savedStep, useProgress } from '../lib/progress.ts';
import { href } from '../lib/router.ts';
import { useSettings } from '../lib/settings.ts';

/**
 * Today: the screen the app opens on. Its main card is the door back to the
 * exact step the learner left — one tap and they are in ("the initial screen
 * to show … the door of the lesson they were about to start", his plan p.6).
 *
 * "Today" is the learner's own today: the course is self-paced, so nothing
 * here depends on the calendar.
 */
export function TodayPage() {
  const progress = useProgress();
  const { stillToCome } = useSettings();
  const cur = currentDay(progress);
  const through = completedThrough(progress);
  const day = cur !== undefined ? getDay(cur) : undefined;

  const last = progress.last;
  const lastDay = last ? getDay(last.day) : undefined;
  const showLast = last && lastDay && last.day !== cur;

  return (
    <div className="page">
      {day ? (
        <Door day={day.day} />
      ) : (
        <div className="door door-done">
          <div className="door-kicker">All {DAYS.length} days completed</div>
          <div className="door-day">You have been through every day that exists so far.</div>
          <a className="btn primary" href={href('/path')}>
            Open the path
          </a>
        </div>
      )}

      {showLast && (
        <a className="last-link" href={href(`/day/${last.day}/${Math.min(last.step, lastDay.steps.length - 1) + 1}`)}>
          You were last looking at Day {last.day}, step {Math.min(last.step, lastDay.steps.length - 1) + 1}
          {isDone(progress, last.day) ? '' : ' (a preview)'}. Go back there ›
        </a>
      )}

      <SalahMeter throughDay={Math.max(1, through)} />

      {stillToCome && <MediaBox kind="tool" label="The next prayer time (a later session)" small />}

      <section className="card">
        <h2 className="card-title">The path</h2>
        <ul className="path-mini">
          {DAYS.filter((d) => Math.abs(d.day - (cur ?? LAST_DAY)) <= 1).map((d) => {
            const state = isDone(progress, d.day) ? 'done' : d.day === cur ? 'current' : 'later';
            return (
              <li key={d.day} className={`path-mini-row is-${state}`}>
                <span className={`mark mark-${state}`} aria-hidden="true">
                  {state === 'done' ? '✓' : ''}
                </span>
                <span>Day {d.day}</span>
                <span className="muted">{state === 'done' ? 'completed' : state === 'current' ? 'you are here' : 'later'}</span>
              </li>
            );
          })}
        </ul>
        <a className="card-go" href={href('/path')}>
          See all {DAYS.length} days ›
        </a>
      </section>
    </div>
  );
}

function Door({ day: n }: { day: number }) {
  const progress = useProgress();
  const day = getDay(n)!;
  const through = completedThrough(progress);
  const total = day.steps.length;
  const at = Math.min(savedStep(progress, n), total - 1);
  const started = !!progress.days[n]?.openedAt;
  const kicker = started ? 'Continue' : through > 0 ? 'Next up' : 'Start here';
  const step = day.steps[at];
  return (
    <a className="door" href={href(`/day/${n}/${at + 1}`)}>
      <div className="door-kicker">{kicker}</div>
      <div className="door-day">Day {n}</div>
      <div className="door-step">{stepLabel(step)}</div>
      <div className="door-progress">
        <div className="progress" role="img" aria-label={`Step ${at + 1} of ${total}`}>
          <i style={{ width: `${((at + (started ? 1 : 0)) / total) * 100}%` }} />
        </div>
        <span className="door-count">
          Step {at + 1} of {total}
        </span>
      </div>
      <span className="btn primary door-btn">{started ? 'Continue' : 'Begin'} ›</span>
    </a>
  );
}
