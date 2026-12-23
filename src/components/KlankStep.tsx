import { useCallback, useEffect, useState } from 'react';
import { ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { findKlank } from '../content/klankMond';
import type { Exercise } from '../lib/exercises';
import type { Answer } from './Exercises';
import { Bi } from './Bi';
import { KlankCard } from './KlankCard';
import { howShown, markShown } from './ShowHow';

/**
 * A sound card at the start of a Klanken lesson (lib/exercises.ts klankStepsFor; the owner's
 * request, 4 November 2026): "Hoe zeg je het?" with the card of one sound the lesson practises.
 * Not graded, as a tip's card, but Continue comes only after the learner played the sound or the
 * word (the owner's request, 5 November 2026: first listen, then go on). With the sound off there is
 * nothing to hear, so Continue is there at once. The card has the sound, its word's speaker and the
 * speed slider (no word slider here); with Continue three things to tap and one speaker.
 * On the first card ever a white hand points at the mouth's speaker, until the learner has listened
 * (the owner's request, 23 December 2026: show that this is the first tap).
 */
export function KlankStep({ ex, lang, onAnswer, soundOff = false }: { ex: Extract<Exercise, { kind: 'klank' }>; lang?: HelpLanguage; onAnswer: (a: Answer | null) => void; soundOff?: boolean }) {
  useEffect(() => { if (soundOff) onAnswer({ correct: true }); }, [ex, onAnswer, soundOff]);
  const [hand, setHand] = useState(() => !howShown('klank'));
  const heard = useCallback(() => {
    markShown('klank');
    setHand(false);
    onAnswer({ correct: true });
  }, [onAnswer]);
  const klank = findKlank(ex.klank);
  if (!klank) return null;
  return (
    <div className="exercise klank-step">
      <h2 className="prompt"><Bi text={ui('klankTitle', lang)} /></h2>
      <KlankCard klank={klank} lang={lang} compact hand={hand && !soundOff} onHeard={heard} />
    </div>
  );
}
