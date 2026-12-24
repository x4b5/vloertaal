import { Gesprek, type GesprekAt } from '../components/Gesprek';
import { courseUnits } from '../content/courses';
import { getHelpLanguage } from '../i18n';
import type { Gender, LangCode } from '../i18n/types';
import { gesprekTurns } from '../lib/gesprekTurns';

/**
 * "Een gesprek" (src/components/Gesprek.tsx) in a fixed state, for screenshots and the max-3 count:
 * /?shot=gesprek&step=intro|turn|end&at=N&heart=1&cu=<unit id> (default u.help; heart: the round from memory).
 */
export function GesprekShot({ lang, gender, q }: { lang: string | null; gender?: Gender; q: URLSearchParams }) {
  const unit = q.get('cu') ?? 'u.help';
  const step = q.get('step') ?? 'intro';
  const start: GesprekAt = step === 'turn' ? Number(q.get('at') ?? 0) : step === 'end' ? 'end' : 'intro';
  return <Gesprek unitId={unit} turns={gesprekTurns(unit, courseUnits('taal'))} lang={getHelpLanguage(lang as LangCode, gender)} onBack={() => {}} onDone={() => {}} start={start} byHeart={q.get('heart') === '1'} />;
}
