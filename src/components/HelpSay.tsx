import { useEffect, useState, type ReactNode } from 'react';
import { said, saidLang, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeakHelp, helpVoice, speakHelp, type HelpCut } from '../lib/audio';
import { hasHelpClips, helpClipUrl, helpSource, loadHelpIndex, onHelpIndex, type HelpSource } from '../lib/helpAudio';
import { readAloudNow } from '../lib/readAloud';
import { KEYS } from '../lib/storageKeys';
import { Bi } from './Bi';
import { GlobeIcon, HelpVoiceIcon } from './Icons';

const sourceFor = (code?: string, text?: string): HelpSource =>
  code ? helpSource(Boolean(helpClipUrl(code, text)), Boolean(helpVoice(code))) : null;

/**
 * Where this text can be heard in the help language: its recording, else the device's voice for that
 * language, else nowhere (null). Voices load late on some phones, and the recordings' list too.
 */
export function useHelpSource(code?: string, text?: string): HelpSource {
  const [source, setSource] = useState<HelpSource>(() => sourceFor(code, text));
  useEffect(() => {
    if (!code) { setSource(null); return; }
    const update = () => setSource(sourceFor(code, text));
    update();
    void loadHelpIndex();
    const off = onHelpIndex(update);
    const speech = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined;
    speech?.addEventListener?.('voiceschanged', update);
    return () => { off(); speech?.removeEventListener?.('voiceschanged', update); };
  }, [code, text]);
  return source;
}

/** A button named "Read aloud" in the help language. */
const readAloudName = (lang?: HelpLanguage) => {
  const label = ui('readAloud', lang);
  return { type: 'button', 'aria-label': said(label), lang: saidLang(label), title: said(label) } as const;
};

/**
 * "Read aloud" for a help-language text (a question, a hint, a tip): its recording in that language
 * when there is one (public/audio-help, src/lib/helpAudio.ts), else the device's own voice for it.
 * Neither: no button.
 *
 * `en`: the same text in English, for the learner without a help language ("English only"): the
 * tips ("Zo werkt het hier") pass it, so they can be heard in English too (the owner, 23 December
 * 2026). `cut`: finds the Dutch in the text (cutDutch, src/lib/tips.ts), said by the
 * phone's Dutch voice. `onSay`: tapped,
 * and where the sound comes from.
 */
export function HelpSay({ text: help, en, lang, cut, onSay }: { text?: string; en?: string; lang?: HelpLanguage; cut?: HelpCut; onSay?: (source: HelpSource) => void }) {
  const text = lang ? help : en;
  const code = lang ? lang.code : en ? 'en' : undefined;
  const source = useHelpSource(code, text);
  // The work-rules track: every text is Dutch and has its own Dutch speaker; no second one.
  if (!source || !text || !code || code === 'nl') return null;
  return (
    <button
      {...readAloudName(lang)}
      className="help-say"
      data-source={source}
      onClick={() => { speakHelp(text, code, cut); onSay?.(source); }}
    >
      {/* A globe and a speech bubble (no flag): never the Dutch speaker's look. */}
      <GlobeIcon size={18} />
      <HelpVoiceIcon size={22} />
    </button>
  );
}

/** The learner switched the listen buttons off (kept on this phone; in private mode for this visit). */
let sayHidden = false;

/** Shows or hides every HelpSay at once: `no-help-say` on <html> (styles.css). */
export function setSayHidden(off: boolean): void {
  sayHidden = off;
  document.documentElement.classList.toggle('no-help-say', off);
  try {
    localStorage.setItem(KEYS.sayOff, off ? '1' : '');
  } catch { /* Private mode. */ }
}

try {
  if (localStorage.getItem(KEYS.sayOff)) setSayHidden(true);
} catch { /* Private mode, or no browser (tests): they show. */ }

/**
 * The button at the top of a lesson, a test and the tips that shows or hides all the listen buttons
 * for the help language at once (the owner, 23 December 2026). They show until the learner
 * switches them off. No button where there is nothing to switch: no voice for the language on
 * this phone, or the work-rules track (all Dutch).
 */
export function SayToggle({ lang }: { lang?: HelpLanguage }) {
  const [on, setOn] = useState(!sayHidden);
  const code = lang?.code ?? 'en';
  if ((!useHelpSource(code) && !hasHelpClips(code)) || code === 'nl') return null;
  return (
    <button {...readAloudName(lang)} className="lesson-nl" aria-pressed={on} onClick={() => { setSayHidden(on); setOn(!on); }}>
      <HelpVoiceIcon size={24} />
    </button>
  );
}

/** (Not isAndroid of src/lib/reminder.ts: that file is not in the start file.) */
const onAndroid = (): boolean => typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);

/** The line of useVoiceTip was shown on this visit (once is enough). */
let voiceTipShown = false;

/**
 * On Android the browser also lists languages whose voice is not on the phone yet, and then says
 * the text in an English voice, or not at all; the app cannot see which. So the first time a
 * learner taps a tip's listen button there, a line under the tip says where to get the voice (the
 * owner, 23 December 2026). Not for English, nor for a recording. `onSay`: for HelpSay.
 */
export function useVoiceTip(lang?: HelpLanguage): { onSay: (source: HelpSource) => void; line: ReactNode } {
  const [shown, setShown] = useState(false);
  return {
    onSay: (source) => {
      if (source !== 'voice' || !lang || voiceTipShown || !onAndroid()) return;
      voiceTipShown = true;
      setShown(true);
    },
    line: shown ? <p className="tips-note voice-tip" role="status"><Bi text={ui('voiceTip', lang)} /></p> : null,
  };
}

/**
 * "Voorlezen" outside a lesson (the UX round, 19 December 2026): in the mode (src/lib/readAloud.ts
 * readAloudNow), a listen button for a help-language text, and with `auto` the text said by itself
 * once when the screen opens (after any Dutch that plays first), as "Lees je makkelijk?" does.
 * Out of the mode: nothing.
 */
export function ModeSay({ text, lang, auto = false, wrap }: { text?: string; lang?: HelpLanguage; auto?: boolean; wrap?: string }) {
  useModeAutoSay(auto ? text : undefined, lang);
  if (!readAloudNow()) return null;
  return wrap ? <div className={wrap}><HelpSay text={text} lang={lang} /></div> : <HelpSay text={text} lang={lang} />;
}

/** In the mode: `text` said by itself once when the screen opens (none: nothing). */
export function useModeAutoSay(text?: string, lang?: HelpLanguage): void {
  const on = readAloudNow();
  useEffect(() => {
    if (!on || !text || !lang || lang.code === 'nl') return;
    return autoSpeakHelp(text, lang.code);
  }, [on, text, lang]);
}

/**
 * An answer button with its listen button beside it, in the mode only (a button cannot hold
 * another button). Out of the mode: the answer button alone, as before.
 */
export function SayRow({ text, lang, children, className }: { text?: string; lang?: HelpLanguage; children: ReactNode; className?: string }) {
  if (!readAloudNow()) return <>{children}</>;
  return <div className={`say-row ${className ?? ''}`} dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>{children}<HelpSay text={text} lang={lang} /></div>;
}
