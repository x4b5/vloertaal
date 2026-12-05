import { useEffect } from 'react';
import { said, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeakHelp } from '../lib/audio';
import { ChoiceCards, QuestionHead, type ChoiceOption } from './Choice';
import { ChromeHead } from './ChromeBack';
import { HelpSay } from './HelpSay';
import { HelpVoiceIcon } from './Icons';

/** The two answers: "yes" leaves the app as it is, "no" turns "Voorlezen" on (src/lib/readAloud.ts). */
export type ReadEasy = 'yes' | 'no';

/** An open book: reading by yourself. */
const BookIcon = ({ size = 28 }: { size?: number }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
    <path d="M12 6.2C9.9 4.8 7 4.3 3 4.6v13.6c4-.3 6.9.2 9 1.6 2.1-1.4 5-1.9 9-1.6V4.6c-4-.3-6.9.2-9 1.6z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M12 6.2v13.6M6 8.6h3.2M6 11.6h3.2M14.8 8.6H18M14.8 11.6H18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * The two cards of "Lees je makkelijk in je eigen taal?" (the first run and Settings): the same
 * everywhere. Each answer can be heard in the help language beside its card (HelpSay): the
 * learner this question is for may not be able to read the answers.
 */
export const readEasyOptions = (lang?: HelpLanguage): ChoiceOption<ReadEasy>[] => (['yes', 'no'] as const).map((id) => {
  const text = ui(id === 'yes' ? 'readEasyYes' : 'readEasyNo', lang);
  return {
    id,
    nl: id === 'yes' ? 'Ja, ik lees makkelijk' : 'Nee, lees het me voor',
    text,
    picture: id === 'yes' ? <BookIcon size={30} /> : <HelpVoiceIcon size={30} />,
    extra: <HelpSay text={text.help} lang={lang} />,
  };
});

/**
 * "Lees je makkelijk in je eigen taal?" on a page of its own, in the first run after the language
 * (and "Vrouw of man?"), for a help language only (src/lib/onboarding.ts 'read'). The question is
 * said in the help language by itself once (its recording, else the phone's voice), and each
 * answer has its own listen button. "Nee" turns "Voorlezen" on; Settings › Lessen can change it.
 */
export function ReadEasyScreen({ lang, onDone, onBack }: {
  lang?: HelpLanguage;
  /** true: the learner reads easily (the mode stays off). */
  onDone: (readsEasily: boolean) => void;
  /** Back to the language (or "Vrouw of man?"). */
  onBack?: () => void;
}) {
  const title = ui('readEasyTitle', lang);
  // Said by itself once on arrival (after any Dutch that is still playing): this learner may not
  // be able to read the question at all.
  useEffect(() => {
    if (!title.help || !lang) return;
    return autoSpeakHelp(title.help, lang.code);
  }, [title.help, lang]);
  return (
    <div className="screen onboarding sector-screen read-easy-screen max3-page" dir={lang?.dir}>
      {onBack && <ChromeHead lang={lang} onBack={onBack} />}
      <QuestionHead nl="Lees je makkelijk in je eigen taal?" text={title} hint={ui('readEasyHint', lang)} say lang={lang} />
      <ChoiceCards label={said(title)} onPick={(id) => onDone(id === 'yes')} options={readEasyOptions(lang)} dir={lang?.dir} />
    </div>
  );
}
