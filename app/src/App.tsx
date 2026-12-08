import { useCallback, useState } from 'react';
import { FirstRun, Splash, WelcomePages } from './components/FirstRun.tsx';
import { InstallPrompt } from './components/InstallPrompt.tsx';
import { BottomNav, Header } from './components/Shell.tsx';
import { TermSheetProvider } from './components/TermSheet.tsx';
import { href, useRoute } from './lib/router.ts';
import { useSettings } from './lib/settings.ts';
import { cameFromUpdate } from './lib/update.ts';
import { DayDonePage, DayPage } from './pages/DayPage.tsx';
import { GlossaryPage } from './pages/GlossaryPage.tsx';
import { LibraryPage } from './pages/LibraryPage.tsx';
import { PathPage } from './pages/PathPage.tsx';
import { PrayPage } from './pages/PrayPage.tsx';
import { SettingsPage } from './pages/SettingsPage.tsx';
import { TodayPage } from './pages/TodayPage.tsx';

/**
 * The shell: the motto, then (the first time) the first-opening pages, then
 * the app — Today · Path · Pray · Library along the bottom, the glossary and
 * Settings in the header of every screen.
 */
export default function App() {
  // The motto shows on every launch, but not when the app has only loaded
  // itself again to take an update: the learner did not open anything.
  const [splash, setSplash] = useState(!cameFromUpdate);
  const endSplash = useCallback(() => setSplash(false), []);
  const settings = useSettings();
  const route = useRoute();

  // The first opening: the motto stays until it is tapped, so it can be read.
  if (splash) return <Splash onDone={endSplash} wait={!settings.welcomed} />;

  // The first opening. The glossary stays reachable from it.
  if (!settings.welcomed) {
    return (
      <TermSheetProvider>
        <div className="app">
          <Header route={route} bare />
          <main>
            {route.name === 'glossary' ? (
              <>
                <GlossaryPage term={route.term} />
                <div className="foot">
                  <span />
                  <a className="btn primary" href={href('/')}>
                    Back to the welcome
                  </a>
                </div>
              </>
            ) : (
              <FirstRun />
            )}
          </main>
        </div>
      </TermSheetProvider>
    );
  }

  let page;
  switch (route.name) {
    case 'today':
      page = <TodayPage />;
      break;
    case 'path':
      page = <PathPage />;
      break;
    case 'day':
      page = route.done ? <DayDonePage day={route.day} /> : <DayPage day={route.day} step={route.step} />;
      break;
    case 'pray':
      page = <PrayPage />;
      break;
    case 'library':
      page = <LibraryPage />;
      break;
    case 'glossary':
      page = <GlossaryPage term={route.term} />;
      break;
    case 'settings':
      page = <SettingsPage />;
      break;
    case 'welcome':
      page = (
        <div className="page">
          <WelcomePages />
          <a className="btn" href={href('/library')}>
            Back to the Library
          </a>
        </div>
      );
      break;
    default:
      page = (
        <div className="page">
          <h1 className="page-title">Not found</h1>
          <a className="btn" href={href('/')}>
            Go to Today
          </a>
        </div>
      );
  }

  // A day has its own Back / Next along the bottom; everywhere else, the four tabs.
  const inDay = route.name === 'day' && !route.done;

  return (
    <TermSheetProvider>
      <div className={`app${inDay ? ' app-day' : ''}`}>
        <Header route={route} />
        <main>{page}</main>
        {!inDay && <BottomNav route={route} />}
        <InstallPrompt ready={settings.welcomed} />
      </div>
    </TermSheetProvider>
  );
}
