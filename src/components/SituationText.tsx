import type { Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { splitQuote } from '../lib/dutch';
import { cutDutch } from '../lib/tips';
import { voiceFor } from '../lib/voices';
import { Bi, CoachLine, HelpText } from './Bi';
import type { CharacterId } from './Characters';
import { HelpSay } from './HelpSay';
import { SpeakButton } from './SpeakButton';
import { SpokenWords } from './SpokenWords';

/**
 * The situation's text, with the Dutch said in it once: in its own place, on a line of its own
 * with its speaker ('Przełożony mówi:' / [🔊 Morgen begin je om half negen.] / 'O której …?').
 * A text that does not quote the Dutch as it is keeps the Dutch line above it.
 * The Dutch lights up word by word while it is said, as every other Dutch line (the owner, 13
 * December 2026: "Zorg dat ook in deze opdrachten de woorden oplichten van de zin").
 */
export function SituationText({ text, said, who, lang }: { text: Bilingual; said: string; who: CharacterId; lang?: HelpLanguage }) {
  const main = text.help ?? text.en;
  const parts = splitQuote(main, said);
  const rtl = text.help && text.lang?.dir === 'rtl';
  const quote = (
    <span className="situation-quote" dir="ltr">
      <span lang="nl" className="situation-nl"><SpokenWords text={said} /></span>
      <SpeakButton glyph text={said} help={lang} voice={voiceFor(who)} />
    </span>
  );
  if (!parts) {
    return (
      <>
        {quote}
        <span className="help-say-row">
          <Bi text={text} />
          <HelpSay text={text.help} en={text.en} lang={lang} cut={cutDutch({ said })} />
        </span>
      </>
    );
  }
  // The coach's Dutch line (the "NL" button in a lesson) without the quote: it stands above, big.
  const nlParts = text.nl ? splitQuote(text.nl, said) : null;
  const coach = nlParts ? [nlParts.before, nlParts.after].filter(Boolean).join(' … ') : text.nl;
  const line = (t: string) => (text.help && text.lang ? <HelpText className="situation-line" text={t} lang={text.lang} /> : <span className="situation-line">{t}</span>);
  return (
    <span className="help-say-row">
      <span className={`bi situation-lines ${text.help ? 'bi-swap' : ''}`} dir={rtl ? 'rtl' : undefined}>
        <span className="bi-en">
          {parts.before && line(parts.before)}
          {quote}
          {parts.after && line(parts.after)}
        </span>
        {/* The English under it (hidden unless "Show English" is on), as in every pair. */}
        {text.help && <span className="bi-help" lang="en" dir={rtl ? 'ltr' : undefined}>{text.en}</span>}
        {text.lang?.code !== 'nl' && <CoachLine nl={coach || undefined} />}
      </span>
      <HelpSay text={text.help} en={text.en} lang={lang} cut={cutDutch({ said })} />
    </span>
  );
}

