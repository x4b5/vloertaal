import { useEffect, useState } from 'react';
import { ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { Bi } from './Bi';
import { GoFill } from './GoFill';
import { ChromeHead } from './ChromeBack';
import { HelpSay } from './HelpSay';
import { WordPicture } from '../pictures';

/**
 * "Use this one phone": the last page of the first run, after the country (src/lib/onboarding.ts
 * 'phone'). Vloertaal has no back end, so what a learner does lives on this one device; on another
 * phone they would start again (or carry a file over: Settings > "Bewaar je voortgang"). It is a
 * page of its own with one button, not a line under a question: a line is read over, and nobody
 * should start without having seen this. In the help language, with its speaker.
 *
 * The button comes a little later (the owner, 12 December 2026): first the two sentences, so they
 * are read and not tapped away. Like Continue on a say-it card (src/lib/goHold.ts): it is there at
 * once, grey and `disabled`, and fills up like a progress bar until it can be tapped
 * (src/components/GoFill.tsx, the owner, 14 December 2026).
 */
/** How long the OK button waits (ms) before it shows. */
export const ONE_PHONE_OK_DELAY_MS = 2000;

export function OnePhoneScreen({ lang, onDone, onBack }: {
  lang?: HelpLanguage;
  /** The button: read, on to the lessons. */
  onDone: () => void;
  /** Back to the country. */
  onBack: () => void;
}) {
  const title = ui('onePhoneTitle', lang);
  const text = ui('onePhoneText', lang);
  const both = title.help && text.help ? `${title.help} ${text.help}` : undefined;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), ONE_PHONE_OK_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div className="screen onboarding one-phone" dir={lang?.dir}>
      <ChromeHead lang={lang} onBack={onBack} />
      <div className="one-phone-pic" aria-hidden><WordPicture id="w.telefoon" emoji="" size={140} /></div>
      <h2 className="onboarding-title one-phone-title"><Bi text={title} /></h2>
      <p className="one-phone-text"><Bi text={text} /></p>
      <div className="one-phone-say"><HelpSay text={both} lang={lang} /></div>
      <button
        type="button"
        className={`btn btn-primary one-phone-ok ${ready ? '' : 'btn-filling'}`}
        disabled={!ready}
        onClick={onDone}
      >
        <Bi text={ui('noticeOk', lang)} />
        {!ready && <GoFill ms={ONE_PHONE_OK_DELAY_MS} />}
      </button>
    </div>
  );
}
