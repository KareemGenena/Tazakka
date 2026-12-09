import { useState } from 'react';
import { AuthorNote, MediaBox, QuranWord } from '../components/Bits.tsx';
import { FigureChoice, Motto, arabicName } from '../components/FirstRun.tsx';
import { OPEN_INSTALL_EVENT, runningInstalled } from '../components/InstallPrompt.tsx';
import { MOTTO } from '../content/firstRun.ts';
import { QURAN_SOURCE } from '../lib/mushaf.ts';
import { resetProgress } from '../lib/progress.ts';
import { href } from '../lib/router.ts';
import { resetSettings, setSetting, useSettings } from '../lib/settings.ts';
import { buildLabel, checkNow, useUpdateStatus } from '../lib/update.ts';

/**
 * Which version this device runs, as a date and an hour, and a button that
 * asks the server now. An installed app has no address bar and no way to
 * tell a stale copy from a current one; this answers it by looking at the
 * phone (IQRA 1447 and Ashuddahuma both ended up needing it).
 */
function VersionLine() {
  const status = useUpdateStatus();
  const said: Record<typeof status, string> = {
    idle: '',
    checking: 'Asking…',
    current: 'This is the newest version.',
    newer: 'A newer version is there. Loading it…',
    unreachable: 'No answer. Are you connected?',
  };
  return (
    <div className="version">
      <p className="muted build">Version of {buildLabel()}</p>
      <div className="set-row">
        <button type="button" className="btn btn-quiet" onClick={() => void checkNow()} disabled={status === 'checking'}>
          Check for a newer version
        </button>
        <span className="muted version-said" role="status">
          {said[status]}
        </span>
      </div>
    </div>
  );
}

/** Settings: the figure, the review view, installing, starting over, and what is still to be built. */
export function SettingsPage() {
  const settings = useSettings();
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="page">
      <h1 className="page-title">Settings</h1>

      <section className="set-section">
        <h2 className="section-title">Your figure</h2>
        <FigureChoice compact />
      </section>

      <section className="set-section">
        <h2 className="section-title">What is shown</h2>
        <label className="switch-row">
          <input type="checkbox" checked={settings.stillToCome} onChange={(e) => setSetting('stillToCome', e.target.checked)} />
          <span>
            <b>Show what is still to come</b>
            <span className="muted switch-help">
              On: every note of yours and every gap shows as a “still to come” card, with a labelled box for each picture, recording and tool. Off: only
              what is already there.
            </span>
          </span>
        </label>
      </section>

      <section className="set-section">
        <h2 className="section-title">The app</h2>
        <div className="set-row">
          <button type="button" className="btn" onClick={() => window.dispatchEvent(new Event(OPEN_INSTALL_EVENT))}>
            {runningInstalled() ? 'Tazakka is installed' : 'Install Tazakka as an app'}
          </button>
          <a className="btn" href={href('/welcome')}>
            Read the welcome again
          </a>
        </div>
        <VersionLine />
      </section>

      {settings.stillToCome && (
        <section className="set-section">
          <h2 className="section-title">Still to be built</h2>
          <div className="later-list">
            <MediaBox kind="tool" label="A daily reminder at the time you choose (a later session)" small />
            <MediaBox kind="tool" label="Prayer-time settings (a later session; you asked to see the details first)" small />
            <MediaBox kind="tool" label="Sign in, to keep your progress on a new phone (a later session)" small />
          </div>
        </section>
      )}

      <section className="set-section">
        <h2 className="section-title">Start over</h2>
        <p className="muted">Progress is kept on this device only. Clearing it also shows the first-opening pages again.</p>
        {confirming ? (
          <div className="set-row">
            <button
              type="button"
              className="btn danger"
              onClick={() => {
                resetProgress();
                resetSettings();
                setConfirming(false);
                window.location.hash = '#/';
              }}
            >
              Yes, clear everything
            </button>
            <button type="button" className="btn" onClick={() => setConfirming(false)}>
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setConfirming(true)}>
            Clear my progress on this device
          </button>
        )}
      </section>

      <section className="set-section about">
        <h2 className="section-title">About</h2>
        <p className="about-motto">
          {MOTTO.name} · <QuranWord text={arabicName()} />
        </p>
        <p className="about-ayat">
          <Motto />
        </p>
        {settings.stillToCome && (
          <AuthorNote>
            The name and the motto are your decision of 2026-12-08: Tazakka, and Al-Aala 87:14–17 with the translation, which you approved that day. The
            ayat are the Tanzil text. The motto stays until tapped the first time the app is opened, and about two seconds after that (“Fine for the motto
            for now. I can change later.”).
          </AuthorNote>
        )}
        <p className="muted credits">
          Quran text: Tanzil Project, Uthmani text (tanzil.net){QURAN_SOURCE.checkedAgainst ? `, checked against ${QURAN_SOURCE.checkedAgainst}` : ''}; fetched{' '}
          {QURAN_SOURCE.fetched}. Shown in KFGQPC Uthmanic Script HAFS, unmodified, © King Fahd Glorious Quran Printing Complex. Other Arabic in Noto Naskh
          Arabic (SIL Open Font License).
        </p>
      </section>
    </div>
  );
}
