import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/lexend';
import '@fontsource/big-shoulders-stencil-display/800';
import '../src/styles.css';
import '../src/cards.css';
import { LessonPlayer, setProefFlow } from '../src/components/LessonPlayer';
import type { ProefFlow } from '../src/components/Exercises';
import { findLesson, units } from '../src/content/curriculum';
import { ensureLanguage, getHelpLanguage } from '../src/i18n';
import { loadLessonTexts } from '../src/content/lessonTexts';
import { loadPictures } from '../src/pictures';
import { forgetGoHolds } from '../src/lib/goHold';
import { loadTips } from '../src/lib/tips';
import { applyEnglish } from '../src/lib/english';

const flow = (new URLSearchParams(location.search).get('flow') ?? 'nu') as ProefFlow;
const WHAT: Record<ProefFlow, [string, string]> = {
  nu: ['Zoals nu', 'Het Nederlandse woord en de stem komen terwijl het plaatje nog beweegt.'],
  vanzelf: ['Vanzelf in stappen', 'Eerst het plaatje en de betekenis. Is de beweging klaar, dan komen het woord en de stem vanzelf.'],
  knop: ['Met een knop', 'Eerst het plaatje en de betekenis. Jij tikt op de gele knop als je het woord wilt horen.'],
};
setProefFlow(flow);
applyEnglish('pl', false);

function Proef() {
  const [on, setOn] = useState(false);
  const [again, setAgain] = useState(false);
  if (!on) return (
    <main style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, padding: 20 }}>
      <h1 style={{ margin: 0, fontSize: '1.7rem' }}>{WHAT[flow][0]}</h1>
      <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.45 }}>{again ? 'Dat waren de drie woorden. Kies bovenaan een andere variant, of doe deze nog een keer.' : WHAT[flow][1]}</p>
      <p style={{ margin: 0 }}>Drie woorden: tillen, hamer en helm. De hulptaal is Pools, zodat je kijkt zoals een leerling.</p>
      <button type="button" className="btn btn-go btn-primary" onClick={() => { forgetGoHolds(); setOn(true); }}>{again ? 'Nog een keer' : 'Start'}</button>
    </main>
  );
  const all = units.flatMap((u) => u.lessons.flatMap((l) => (l.steps?.length ? [] : l.words ?? [])));
  const list = ['w.tillen', 'w.hamer', 'w.helm'].map((id) => ({ kind: 'intro' as const, word: all.find((w) => w.id === id)! }));
  const stop = () => { setAgain(true); setOn(false); };
  return <LessonPlayer quiet={false} onQuiet={() => {}} lesson={findLesson('l.gear')!.lesson} review={false} lang={getHelpLanguage('pl')} exercises={list} startAt={0} onQuit={stop} onFinish={stop} />;
}
void Promise.all([loadPictures(), loadTips(), loadLessonTexts(), ensureLanguage('pl')]).then(() => createRoot(document.getElementById('root')!).render(<Proef />));
