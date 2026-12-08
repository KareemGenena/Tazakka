import { AuthorNote } from '../components/Bits.tsx';
import { SalahView } from '../components/SalahView.tsx';
import { LABELS } from '../content/tags.ts';
import { completedThrough, useProgress } from '../lib/progress.ts';
import { useSettings } from '../lib/settings.ts';

/**
 * Pray: the whole Salah, station by station, with the words the learner has
 * learned in place and the placeholder everywhere else.
 */
export function PrayPage() {
  const progress = useProgress();
  const { stillToCome } = useSettings();
  const through = completedThrough(progress);
  const day = Math.max(1, through);
  return (
    <div className="page">
      <h1 className="page-title">{LABELS.pray}</h1>
      <p className="muted page-lead">
        {through === 0
          ? 'The prayer as Day 1 teaches it. Pick the prayer; walk through its stations.'
          : `The prayer with the words of Day${through > 1 ? `s 1–${through}` : ' 1'} in place. Pick the prayer; walk through its stations.`}
      </p>
      <SalahView throughDay={day} />
      {stillToCome && (
        <AuthorNote>
          A station shows its real words once the day that teaches them is completed (the table is content/salah.ts, from 02 §3). The numbers on the five
          buttons need your confirmation: your plan gives Maghrib 3 and Fajr 2; Zuhr, Asr and Ishaa are entered as 4.
        </AuthorNote>
      )}
    </div>
  );
}
