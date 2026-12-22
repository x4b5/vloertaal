import { gloss } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { ChevronIcon } from './Icons';
import { NlPair } from './NlPair';

/**
 * The row to "Het verhaal" on the Hulp tab, once the learner read a part (src/components/Verhaal.tsx
 * StoryList). A file of its own: the story itself loads with its screens.
 */
export function StoryLink({ lang, onOpen }: { lang?: HelpLanguage; onOpen: () => void }) {
  return (
    <button type="button" className="hub-card hub-tips story-link" onClick={onOpen}>
      <span className="hub-icon" aria-hidden>
        <svg viewBox="0 0 34 34" width="34" height="34" focusable="false">
          <path d="M5 7l22-3 3 23-22 3z" fill="#fffdf4" stroke="#8a7f68" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M10 13q3-2 6 0t6-1M11 19q3-2 6 0t6-1M12 25q3-2 6-1" fill="none" stroke="#2f5fb3" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="hub-text"><NlPair nlFirst nl="Het verhaal" nlClass="hub-nl" text={gloss('v.u.titel', 'The story', lang)} /></span>
      <ChevronIcon size={24} />
    </button>
  );
}
