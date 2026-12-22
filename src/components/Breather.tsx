import type { Word } from '../content/types';
import { fillCount, said, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { WordPicture } from '../pictures';
import { Bi } from './Bi';
import { BramSays } from './BramSays';
import { Character } from './Characters';
import { ModeSay, SayRow } from './HelpSay';
import { CheckIcon, ChevronIcon } from './Icons';

/**
 * The rest halfway "Herhaal vandaag" (src/lib/breather.ts): Bram, and the words just repeated as
 * their pictures. A word that was right has a green check; one that was wrong has no mark (it comes
 * back tomorrow by itself). The pictures are not buttons: the two choices are in the footer
 * (BreatherChoices).
 */
export function BreatherCard({ words, right, lang }: { words: readonly Word[]; right: Record<string, boolean>; lang?: HelpLanguage }) {
  const line = ui('bramReview', lang);
  return (
    <section className="breather" dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      <div className="breather-top">
        <Character who="bram" mood="happy" size={92} className="breather-bram" />
        <BramSays text={line} tail="start" />
      </div>
      <ModeSay text={line.help} lang={lang} auto />
      <h2 className="breather-title" data-prompt>
        <b className="breather-n">{words.length}</b>{' '}
        <Bi className="breather-label" text={ui('wordsPractised', lang)} />
      </h2>
      <ul className="breather-words" aria-hidden>
        {words.map((w) => (
          <li key={w.id} className={`breather-word ${right[w.id] ? 'breather-right' : ''}`}>
            <WordPicture id={w.id} emoji={w.emoji} size={52} />
            {right[w.id] && <span className="breather-check"><CheckIcon size={14} /></span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Go on (with about how many minutes), or done for today: both are fine. */
export function BreatherChoices({ minutes, lang, onGo, onDone }: { minutes: number; lang?: HelpLanguage; onGo: () => void; onDone: () => void }) {
  const go = ui('keepGoing', lang);
  const done = ui('reviewDone', lang);
  const time = fillCount('nextMinutesN', minutes, lang);
  return (
    <div className="foot-actions breather-actions">
      <SayRow text={go.help} lang={lang}>
        <button type="button" className="btn btn-go btn-primary breather-go" onClick={onGo} aria-label={`${said(go)}, ${said(time)}`}>
          <span className="breather-go-text">
            <Bi className="btn-label" text={go} />
            <Bi className="breather-time" text={time} />
          </span>
          <span className="btn-block" aria-hidden><ChevronIcon size={26} /></span>
        </button>
      </SayRow>
      <SayRow text={done.help} lang={lang}>
        <button type="button" className="btn btn-ghost breather-done" onClick={onDone}>
          <CheckIcon size={22} />
          <Bi text={done} />
        </button>
      </SayRow>
    </div>
  );
}
