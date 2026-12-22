import { said, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { dutchUi } from '../lib/track';
import type { WorkTryLine } from '../lib/workTry';
import { CalendarIcon, CheckIcon, ChevronIcon } from './Icons';
import { NlPair } from './NlPair';

/**
 * "Weekopdracht" on the home (a small line under the next lesson, as "Gelukt?" has) and on the Hulp
 * tab (a row, the whole week). A file of its own: the page itself loads with its screen (Week.tsx).
 */
export function WeekLine({ line, done, lang, onOpen, row = false }: { line: WorkTryLine; done?: boolean; lang?: HelpLanguage; onOpen: () => void; row?: boolean }) {
  const title = ui('weekTask', lang);
  if (row) {
    return (
      <button type="button" className="hub-card hub-tips week-link" onClick={onOpen}>
        <span className="hub-icon" aria-hidden>{done ? <CheckIcon size={30} /> : <CalendarIcon size={30} />}</span>
        <span className="hub-text"><NlPair nlFirst nl="Weekopdracht" nlClass="hub-nl" text={title} /></span>
        <ChevronIcon size={24} />
      </button>
    );
  }
  return (
    <button
      type="button"
      className="home-line week-line"
      onClick={onOpen}
      dir={lang?.dir === 'rtl' ? 'rtl' : undefined}
      aria-label={`${dutchUi(lang) ? '' : 'Weekopdracht · '}${said(title)} · ${line.nl}`}
    >
      <span className="home-line-icon" aria-hidden><CalendarIcon size={22} /></span>
      <span className="home-line-text" aria-hidden>
        <NlPair nlFirst nl="Weekopdracht" nlClass="home-line-nl" className="home-line-help" text={title} />
        <span className="home-line-quote" lang="nl" dir="ltr">{line.nl}</span>
      </span>
      <ChevronIcon size={20} className="home-line-go" />
    </button>
  );
}
