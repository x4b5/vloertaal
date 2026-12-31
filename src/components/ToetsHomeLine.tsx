import { said, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import type { ToetsMoment } from '../lib/toets';
import { dutchUi } from '../lib/track';
import { ChevronIcon, HourglassIcon } from './Icons';
import { NlPair } from './NlPair';
import '../toets.css';

// Apart from Toets.tsx, which only loads when the test opens (src/lazyScreens.tsx): the home shows this line.

/**
 * "Wat ken je al?" on the home since 4 November 2026 (verbeterplan fase 2): one small line under
 * the next lesson, not a card in its place (src/components/Route.tsx `lines`). After the first
 * lesson the yellow card is lesson 1.2; the line leads to ToetsOfferPage with the explanation,
 * [Doe de toets] and [Later]. Only while the home has room for it (at most 3 things to tap).
 */
export function ToetsHomeLine({ moment, lang, onOpen }: { moment: ToetsMoment; lang?: HelpLanguage; onOpen: () => void }) {
  const rtl = lang?.dir === 'rtl';
  const title = ui('toetsTitle', lang);
  return (
    <button
      type="button"
      className={`home-line toets-line-home toets-line-${moment}`}
      onClick={onOpen}
      dir={rtl ? 'rtl' : undefined}
      aria-label={`${dutchUi(lang) ? '' : 'Wat ken je al? · '}${said(title)} · 10 min`}
    >
      <span className="home-line-icon" aria-hidden><BarsGlyph size={22} /></span>
      <span className="home-line-text" aria-hidden>
        {/* "10 min" beside the small Dutch, so the help language keeps the whole width. */}
        <NlPair nlFirst nl={<>Wat ken je al? <span className="toets-time home-line-time"><HourglassIcon size={14} /><bdi dir="ltr">10 min</bdi></span></>} nlClass="home-line-nl home-line-nl-row" className="home-line-help" text={title} />
      </span>
      <ChevronIcon size={20} className="home-line-go" />
    </button>
  );
}

/** Three bars of different height: the test (also its row in Settings). */
export function BarsGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
      <path d="M5 20v-6M12 20V5M19 20v-9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}
