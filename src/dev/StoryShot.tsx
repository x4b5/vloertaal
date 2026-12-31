import { useEffect, useState } from 'react';
import { StoryList, StoryScreen } from '../components/Verhaal';
import { ensureStoryTexts, getHelpLanguage, isStoryTextsLoaded } from '../i18n';
import type { Gender, LangCode } from '../i18n/types';

/**
 * "Het verhaal" (src/components/Verhaal.tsx) in a fixed state, for screenshots and the max-3 count:
 * /?shot=story&lang=pl&n=3&at=cover|0|1|...|end&pick=K&again=1; &at=list the parts read (n).
 */
export function StoryShot({ lang, gender, q }: { lang: string | null; gender?: Gender; q: URLSearchParams }) {
  const code = lang as LangCode;
  const [here, setHere] = useState(isStoryTextsLoaded(code));
  useEffect(() => { ensureStoryTexts(code).then(() => setHere(true), () => setHere(true)); }, [code]);
  if (!here) return null;
  const l = getHelpLanguage(code, gender);
  const n = Number(q.get('n') ?? 1);
  const at = q.get('at') ?? 'cover';
  const pick = q.get('pick');
  if (at === 'list') return <StoryList read={n} lang={l} onBack={() => {}} onOpen={() => {}} />;
  const again = q.get('again') === '1';
  return (
    <StoryScreen
      n={n} lang={l} again={again} onDone={() => {}} onLater={again ? undefined : () => {}} onBack={again ? () => {} : undefined}
      startAt={at === 'cover' || at === 'end' ? at : Number(at)} pickForShot={pick === null ? undefined : Number(pick)}
    />
  );
}
