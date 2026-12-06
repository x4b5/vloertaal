import { useEffect, useState } from 'react';
import { applyCoachDutch, loadCoachDutch, setWantsCoachDutch, wantsCoachDutch } from '../lib/coachDutch';

interface CoachNlProps {
  /** The help language's code (undefined: English only). */
  langCode: string | undefined;
  /** The Dutch texts just arrived: the lesson renders again, so its texts get their Dutch line. */
  onLoaded: () => void;
}

/** How long the note "no connection" stays (ms). */
const NOTE_MS = 5000;

/**
 * The "NL" button in the lesson's header, for the coach who sits next to the learner: on, every
 * question and button of the lesson has its Dutch in a line underneath (src/lib/coachDutch.ts).
 * The label is Dutch: it is the coach's button. Off by default, remembered on this phone. The
 * Dutch shows in the lesson only: `nl-on` goes off again when the lesson does (the result and
 * the milestone after it have no button to switch it off).
 */
export function CoachNl({ langCode, onLoaded }: CoachNlProps) {
  const [on, setOn] = useState(wantsCoachDutch);
  /** The Dutch texts could not be fetched (offline, and never on this phone before). */
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    applyCoachDutch(langCode, on);
    if (!on) return () => applyCoachDutch(langCode, false);
    let gone = false;
    loadCoachDutch().then(
      () => { if (!gone) onLoaded(); },
      // The button goes back to off (it never says "on" over a screen without Dutch) and a short
      // note says why. The stored choice goes off too, so the note does not come back with every
      // lesson while offline; the coach's next tap tries again.
      () => {
        if (gone) return;
        setWantsCoachDutch(false);
        setOn(false);
        setFailed(true);
      },
    );
    return () => {
      gone = true;
      applyCoachDutch(langCode, false);
    };
  }, [on, langCode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!failed) return;
    const t = window.setTimeout(() => setFailed(false), NOTE_MS);
    return () => window.clearTimeout(t);
  }, [failed]);

  const flip = () => {
    setFailed(false);
    setWantsCoachDutch(!on);
    setOn(!on);
  };
  const label = 'Nederlandse tekst tonen, om mee te lezen';
  return (
    <>
      <button type="button" className="lesson-nl" aria-pressed={on} aria-label={`NL · ${label}`} title={label} onClick={flip} lang="nl" dir="ltr">
        <span aria-hidden>NL</span>
      </button>
      {failed && <span className="report-hint nl-hint" role="status" lang="nl" dir="ltr">Geen verbinding. De Nederlandse tekst komt zodra er weer internet is.</span>}
    </>
  );
}
