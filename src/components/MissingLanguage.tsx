import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL } from '../content/about';
import { MISSING_MAX, missingLangMail, missingName } from '../lib/missingLang';
import { ChromeHead } from './ChromeBack';
import { CheckIcon, MailIcon } from './Icons';

/**
 * The first run's "Is your language missing?" page (src/lib/missingLang.ts): one field, one
 * button that opens the mail app, and the address as text for a phone without one. In English,
 * like the language list: no help language is chosen yet. After the tap: thanks, it says the
 * language is not there yet, and one button goes on in English. Until 23 December 2026 the only
 * way on was the same list again (a test with a beginner: "thanks, and back in the queue"); the
 * list is still there, as the second choice.
 */
export function MissingLanguage({ onBack, onEnglish }: { onBack: () => void; onEnglish: () => void }) {
  const [typed, setTyped] = useState('');
  const [sent, setSent] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { field.current?.focus({ preventScroll: true }); }, []);
  const name = missingName(typed);
  return (
    <div className="screen onboarding max3-page missing-lang" lang="en">
      <ChromeHead onBack={onBack} />
      <h2 className="onboarding-title">Is your language missing?</h2>
      {sent ? (
        <>
          <p className="missing-thanks"><CheckIcon size={24} /> Thank you!</p>
          <p className="missing-note"><strong dir="auto">{name}</strong> is not in Vloertaal yet. Send the mail, then start in English.</p>
          <button type="button" className="btn btn-primary missing-go" onClick={onEnglish}>Start in English</button>
          <button type="button" className="btn btn-ghost missing-go" onClick={onBack}>Other language</button>
        </>
      ) : (
        <>
          <p className="muted missing-note">Tell us which language you speak. We use it to choose the next languages.</p>
          <label className="missing-label" htmlFor="missing-name">Your language</label>
          <input
            id="missing-name" ref={field} className="pw-input missing-input" type="text" dir="auto"
            maxLength={MISSING_MAX} autoComplete="off" enterKeyHint="send" value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
          {name
            ? <a className="btn btn-dark missing-go" href={missingLangMail(name)} onClick={() => setSent(true)}><MailIcon size={22} /> Send</a>
            : <button type="button" className="btn btn-dark missing-go" disabled><MailIcon size={22} /> Send</button>}
          <p className="muted missing-small">This opens your mail app. No mail app? Write to <span className="missing-mail">{CONTACT_EMAIL}</span>.</p>
        </>
      )}
    </div>
  );
}
