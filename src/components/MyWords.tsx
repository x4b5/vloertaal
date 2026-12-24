import type { ReactNode } from 'react';
import type { Unit, Word } from '../content/types';
import { gloss, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { myWords, strengthCounts, type MyWordsTopic, type Strength } from '../lib/myWords';
import type { Cards } from '../lib/spaced';
import { introPicture } from '../lib/wordPicture';
import { searchWords } from '../lib/wordSearch';
import { WordPicture } from '../pictures';
import { Bi } from './Bi';
import { ChromeBack } from './ChromeBack';
import { NlPair } from './NlPair';
import { SpeakButton } from './SpeakButton';

/** Each strength: its Dutch word and its text key. */
const STRENGTH: Record<Strength, { nl: string; key: 'wordNew' | 'wordAlmost' | 'wordSure' }> = {
  new: { nl: 'Nieuw', key: 'wordNew' },
  almost: { nl: 'Bijna', key: 'wordAlmost' },
  sure: { nl: 'Zeker', key: 'wordSure' },
};

/**
 * How sure the learner is of a word, as a small circle: empty (new), half (almost), full (sure).
 * The shape says it, not a colour (no green and red: those mean an answer). Its name is said.
 */
function StrengthDot({ strength, lang }: { strength: Strength; lang?: HelpLanguage }) {
  const t = ui(STRENGTH[strength].key, lang);
  return (
    <span className={`mw-dot mw-dot-${strength}`} role="img" aria-label={t.help ?? t.en}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
        {strength === 'almost' && <path d="M8 1.5A6.5 6.5 0 0 1 8 14.5Z" fill="currentColor" />}
        {strength === 'sure' && <circle cx="8" cy="8" r="6.5" fill="currentColor" />}
      </svg>
    </span>
  );
}

/**
 * "Mijn woorden" (the UX round, 19 December 2026, R7): a tap on "N woorden" at the top of the home
 * opens the words of the finished lessons, per topic: the picture, the meaning, the Dutch word,
 * its speaker, and how sure the learner is of it (src/lib/myWords.ts). Read only; a way to look
 * something up, or to practise together with a coach ("welke woorden ken je al?").
 */
export function MyWords({ completed, cards, lang, onBack }: { completed: Record<string, unknown>; cards?: Cards; lang?: HelpLanguage; onBack: () => void }) {
  const topics = myWords(completed, cards);
  const counts = strengthCounts(topics);
  const total = counts.new + counts.almost + counts.sure;
  const rtl = lang?.dir === 'rtl';
  return (
    <div className="screen my-words" dir={rtl ? 'rtl' : undefined}>
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1><NlPair nlFirst nl="Mijn woorden" text={ui('myWordsTitle', lang)} /></h1>
      </div>
      {total === 0 ? (
        <p className="muted"><Bi text={ui('myWordsEmpty', lang)} /></p>
      ) : (
        <>
          <ul className="mw-legend">
            {(['new', 'almost', 'sure'] as const).map((s) => (
              <li key={s}>
                <StrengthDot strength={s} lang={lang} />
                <span className="mw-legend-n" dir="ltr">{counts[s]}</span>
                <NlPair nlFirst nl={STRENGTH[s].nl} nlClass="mw-legend-nl" className="mw-legend-help" text={ui(STRENGTH[s].key, lang)} />
              </li>
            ))}
          </ul>
          {topics.map((t) => <Topic key={t.unit.id} topic={t} lang={lang} />)}
        </>
      )}
    </div>
  );
}

function Topic({ topic, lang }: { topic: MyWordsTopic; lang?: HelpLanguage }) {
  return (
    <section className="mw-topic" aria-labelledby={`mw-${topic.unit.id}`}>
      <h2 id={`mw-${topic.unit.id}`} className="mw-topic-title">
        <span aria-hidden className="mw-topic-emoji"><WordPicture id="" emoji={topic.unit.emoji} size={22} /></span>
        <NlPair nlFirst nl={topic.unit.titleNl} nlClass="mw-topic-nl" text={gloss(topic.unit.id, topic.unit.title, lang)} />
      </h2>
      <ul className="mw-list">
        {topic.words.map(({ word, strength }) => (
          <WordRow key={word.id} word={word} lang={lang}><StrengthDot strength={strength} lang={lang} /></WordRow>
        ))}
      </ul>
    </section>
  );
}

/** One word to look at and hear ("Mijn woorden" and the search): picture, Dutch, meaning, speaker. */
function WordRow({ word, lang, children }: { word: Word; lang?: HelpLanguage; children?: ReactNode }) {
  return (
    <li className={children ? 'mw-row' : 'mw-row mw-row-3'}>
      <span className="mw-pic" aria-hidden>{introPicture(word) && <WordPicture id={word.id} emoji={word.emoji} size={44} />}</span>
      <span className="mw-text">
        <span className="mw-nl" lang="nl" dir="ltr">{word.nl}</span>
        <Bi className="mw-help" text={gloss(word.id, word.en, lang)} />
      </span>
      {children}
      <SpeakButton text={word.nl} glyph help={lang} />
    </li>
  );
}

/**
 * Looking a word up (24 December 2026, the owner's choice): the search on "Alle onderwerpen" shows
 * the words themselves above the topics that have them, each with its picture, meaning and speaker.
 */
export function FoundWords({ units, query, lang }: { units: readonly Unit[]; query: string; lang?: HelpLanguage }) {
  const words = searchWords(units, query, lang);
  if (!words.length) return null;
  return (
    <ul className="mw-list topics-words" data-list="words" aria-live="polite">
      {words.map((word) => <WordRow key={word.id} word={word} lang={lang} />)}
    </ul>
  );
}
