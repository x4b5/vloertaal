import type { CultureTranslation } from '../culture/types';
import type { HelpLanguageSource } from '../types';

/** One help language's files: the main texts plus the culture, work, About, learning and sayings texts. The
 *  region texts are a file of their own (RegionTextPack), loaded only for a learner of a region. */
export interface LanguagePack {
  base: HelpLanguageSource;
  culture: CultureTranslation;
  /** The work translations (src/i18n/work/<lang>.ts). In the build only their core: each sector's own texts are a file of
   *  their own that the core names (scripts/workSectors.ts, src/i18n/workSectors.ts, ensureWorkSectors). */
  work: CultureTranslation;
  about: CultureTranslation;
  learn: CultureTranslation;
  /** Sayings and expressions (src/content/sayings.ts). */
  sayings: CultureTranslation;
  /** Dutch sounds (src/content/sounds.ts). */
  sounds: CultureTranslation;
  /** "Wat kun je nu?" (src/content/kunJeNu.ts): the can-do sentences and their screen texts. */
  kunJeNu: CultureTranslation;
  /** The language track in Belgium (src/i18n/be: docs/taal-belgie.md): its shared texts and units. */
  be: CultureTranslation;
  /** "Er is iets veranderd" (src/content/updates.ts notices): the card's texts and each notice (src/i18n/notices). */
  notices: CultureTranslation;
  /** Where the pack's file was loaded from (saved with the app for offline use). */
  url: string;
}

/**
 * One help language's region texts (src/i18n/regio/<lang>.ts): the Settings row "Waar woon je?",
 * the Sociale kaart's categories and the regions' lessons and tips. Its own file, loaded only
 * while the regions are on and needed (src/i18n/index.ts ensureRegionTexts).
 */
export interface RegionTextPack {
  code: HelpLanguageSource['code'];
  texts: CultureTranslation;
  /** Where the file was loaded from (saved with the app for offline use). */
  url: string;
}
