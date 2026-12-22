import { useState } from 'react';
import { WeekPage } from '../components/Week';
import { WeekMaker } from '../components/WeekMaker';
import { findLesson } from '../content/curriculum';
import { getHelpLanguage } from '../i18n';
import type { Gender, LangCode } from '../i18n/types';
import { workTryLine } from '../lib/workTry';

/**
 * "Weekopdracht" (src/components/Week.tsx) in a fixed state, for screenshots and the max-3 count:
 * /?shot=week&lang=pl&state=lesson|ask|said&id=l.payslip; &state=maker the coach's side.
 */
export function WeekShot({ lang, gender, q }: { lang: string | null; gender?: Gender; q: URLSearchParams }) {
  const state = q.get('state') ?? 'lesson';
  const [said, setSaid] = useState(state === 'said');
  if (state === 'maker') return <div className="screen coaches" lang="nl"><WeekMaker /></div>;
  const found = findLesson(q.get('id') ?? 'l.payslip', 'taal');
  const line = found && workTryLine(found.lesson.id);
  if (!found || !line) return null;
  return (
    <WeekPage
      task={{ ...found, line, said }} lessonDone={state !== 'lesson'} lang={getHelpLanguage(lang as LangCode, gender)}
      onBack={() => {}} onLesson={() => {}} onSaid={() => setSaid(true)}
    />
  );
}
