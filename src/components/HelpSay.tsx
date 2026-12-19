import { useEffect, useState, type ReactNode } from 'react';
import { said, saidLang, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeakHelp, helpVoice, speakHelp } from '../lib/audio';
import { helpClipUrl, helpSource, loadHelpIndex, onHelpIndex, type HelpSource } from '../lib/helpAudio';
import { readAloudNow } from '../lib/readAloud';
import { GlobeIcon, HelpVoiceIcon } from './Icons';

const sourceFor = (lang?: HelpLanguage, text?: string): HelpSource =>
  lang ? helpSource(Boolean(helpClipUrl(lang.code, text)), Boolean(helpVoice(lang.code))) : null;

/**
 * Where this text can be heard in the help language: its recording, else the device's voice for that
 * language, else nowhere (null). Voices load late on some phones, and the recordings' list too.
 */
export function useHelpSource(lang?: HelpLanguage, text?: string): HelpSource {
  const [source, setSource] = useState<HelpSource>(() => sourceFor(lang, text));
  useEffect(() => {
    if (!lang) { setSource(null); return; }
    const update = () => setSource(sourceFor(lang, text));
    update();
    void loadHelpIndex();
    const off = onHelpIndex(update);
    const speech = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined;
    speech?.addEventListener?.('voiceschanged', update);
    return () => { off(); speech?.removeEventListener?.('voiceschanged', update); };
  }, [lang, text]);
  return source;
}

/**
 * "Read aloud" for a help-language text (a question, a hint, a tip): its recording in that language
 * when there is one (public/audio-help, src/lib/helpAudio.ts), else the device's own voice for it.
 * Neither: no button.
 */
export function HelpSay({ text, lang }: { text?: string; lang?: HelpLanguage }) {
  const source = useHelpSource(lang, text);
  // The work-rules track: every text is Dutch and has its own Dutch speaker; no second one.
  if (!source || !text || !lang || lang.code === 'nl') return null;
  const label = ui('readAloud', lang);
  return (
    <button
      type="button"
      className="help-say"
      aria-label={said(label)}
      lang={saidLang(label)}
      title={said(label)}
      data-source={source}
      onClick={() => speakHelp(text, lang.code)}
    >
      {/* A globe and a speech bubble (no flag): never the Dutch speaker's look. */}
      <GlobeIcon size={18} />
      <HelpVoiceIcon size={22} />
    </button>
  );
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
