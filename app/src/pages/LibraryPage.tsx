import { AuthorNote, MediaBox } from '../components/Bits.tsx';
import { BlockList } from '../components/Blocks.tsx';
import { SalahView } from '../components/SalahView.tsx';
import { NOT_YET_PLACED } from '../content/firstRun.ts';
import { SPELLINGS_KEPT, SPELLING_RULINGS, TYPO_FIXES, TYPO_NOTE, WORDING_CHANGES } from '../content/typoFixes.ts';
import { href } from '../lib/router.ts';
import { useSettings } from '../lib/settings.ts';

const LATER = ['Wudu, step by step', 'The Foundations lessons', 'The ayat and hadith seen so far', 'Qibla', 'Prayer times', 'Quran memorization'];

/**
 * Library: everything, open at any time. The complete Salah is here from the
 * first minute — "what the finished product is, what to look forward to".
 */
export function LibraryPage() {
  const { stillToCome } = useSettings();
  return (
    <div className="page">
      <h1 className="page-title">Library</h1>

      <section className="lib-section">
        <h2 className="section-title">The complete Salah</h2>
        <p className="muted page-lead">Every station with all its words, always open.</p>
        <SalahView throughDay={Infinity} />
        {stillToCome && (
          <AuthorNote>
            Every line shows its Arabic, its transliteration and its translation, as in the table you approved on 2026-12-08
            (docs/review/01-ayat-and-azkar.md).
          </AuthorNote>
        )}
      </section>

      <section className="lib-section">
        <h2 className="section-title">Welcome</h2>
        <a className="card card-link" href={href('/welcome')}>
          <span>Read the welcome and the Virtue of Salah again</span>
          <span className="card-go">Open ›</span>
        </a>
      </section>

      {stillToCome && (
        <>
          <section className="lib-section">
            <h2 className="section-title">Later in the Library</h2>
            <div className="later-list">
              {LATER.map((label) => (
                <MediaBox key={label} kind="tool" label={label} small />
              ))}
            </div>
          </section>

          <section className="lib-section">
            <h2 className="section-title">From your plan, not yet placed</h2>
            <BlockList blocks={NOT_YET_PLACED} ctx={{ day: 0 }} />
          </section>

          <section className="lib-section">
            <h2 className="section-title">The only changes to your words</h2>
            <p className="muted page-lead">The typo fixes you approved on 2026-12-07:</p>
            <ul className="fix-list">
              {TYPO_FIXES.map((f) => (
                <li key={f.from}>
                  <span className="fix-from">{f.from}</span> <span aria-hidden="true">→</span> <span className="fix-to">{f.to}</span>
                  <span className="muted">
                    {' '}
                    · {f.page} · {f.where}
                  </span>
                </li>
              ))}
            </ul>
            <p className="muted">{TYPO_NOTE}</p>
            <p className="muted page-lead">The changes of wording you decided, made on 2026-12-08:</p>
            <ul className="fix-list">
              {WORDING_CHANGES.map((f) => (
                <li key={f.from}>
                  <span className="fix-from">{f.from}</span> <span aria-hidden="true">→</span> <span className="fix-to">{f.to}</span>
                  <span className="muted">
                    {' '}
                    · {f.page} · {f.where} · your ruling: {f.ruling}
                  </span>
                </li>
              ))}
            </ul>
            <p className="muted page-lead">And the spellings you settled on 2026-12-08, one style everywhere:</p>
            <ul className="fix-list">
              {SPELLING_RULINGS.map((f) => (
                <li key={f.from}>
                  <span className="fix-from">{f.from}</span> <span aria-hidden="true">→</span> <span className="fix-to">{f.to}</span>
                  <span className="muted">
                    {' '}
                    · {f.page} · {f.where} · your ruling: {f.ruling}
                  </span>
                </li>
              ))}
            </ul>
            <p className="muted">Kept as you wrote them:</p>
            <ul className="fix-list">
              {SPELLINGS_KEPT.map((line) => (
                <li key={line} className="muted">
                  {line}
                </li>
              ))}
            </ul>
            <p className="muted">
              The second part of the tashahhud is in the wording you chose (al-Bukhari 3370). Your own typed Arabic stays in your notes on Days 7 and 8;
              the cards show the chosen wording.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
