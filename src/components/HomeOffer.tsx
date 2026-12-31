import type { ReactNode } from 'react';
import { said, ui } from '../i18n';
import type { HelpLanguage, UiKey } from '../i18n/types';
import type { HomeCard } from '../lib/momentOrder';
import { dutchUi } from '../lib/track';
import { ChromeBack } from './ChromeBack';
import { BubblesIcon, ChevronIcon, CrateIcon, InfoIcon } from './Icons';
import { NlPair } from './NlPair';
import { WordPicture } from '../pictures';

/**
 * The home's own questions ("Er is iets veranderd", "De werkregels", "Bewaar je voortgang",
 * "Waarom leer jij Nederlands?") as one small line under the next lesson, like "Wat ken je al?"
 * (ToetsHomeLine). Until 23 December 2026 each was a card in the lesson's place: after lesson 3 two
 * of them came one after the other and the next lesson was gone (the owner). Now the lesson always
 * stays, the line opens the card on its own page (HomeOfferPage), and there is at most one a day
 * (src/lib/momentOrder.ts askedToday).
 */
const LINES: Record<HomeCard, { nl: string; key: UiKey; icon: ReactNode }> = {
  notice: { nl: 'Er is iets veranderd', key: 'noticeTitle', icon: <InfoIcon size={22} /> },
  bridge: { nl: 'De werkregels', key: 'bridgeTitle', icon: <WordPicture id="w.contract" emoji="📘" size={26} /> },
  nudge: { nl: 'Bewaar je voortgang', key: 'backupTitle', icon: <CrateIcon size={22} /> },
  reason: { nl: 'Waarom leer jij Nederlands?', key: 'reasonTitle', icon: <BubblesIcon size={22} /> },
};

export function HomeOfferLine({ card, lang, onOpen }: { card: HomeCard; lang?: HelpLanguage; onOpen: () => void }) {
  const { nl, key, icon } = LINES[card];
  const text = ui(key, lang);
  return (
    <button
      type="button"
      className={`home-line offer-line offer-line-${card}`}
      onClick={onOpen}
      dir={lang?.dir === 'rtl' ? 'rtl' : undefined}
      aria-label={`${dutchUi(lang) ? '' : `${nl} · `}${said(text)}`}
    >
      <span className="home-line-icon" aria-hidden>{icon}</span>
      <span className="home-line-text" aria-hidden>
        <NlPair nlFirst nl={nl} nlClass="home-line-nl" className="home-line-help" text={text} />
      </span>
      <ChevronIcon size={20} className="home-line-go" />
    </button>
  );
}

/** The card on its own page, under a back arrow; Back leaves the question open. */
export function HomeOfferPage({ lang, onBack, children }: { lang?: HelpLanguage; onBack: () => void; children: ReactNode }) {
  return (
    <div className="screen offer-page" dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      <div className="screen-head max3-head">
        <ChromeBack lang={lang} onBack={onBack} />
      </div>
      {children}
    </div>
  );
}
