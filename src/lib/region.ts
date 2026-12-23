import { ensureRegion, isRegionLoaded, regionWanted } from '../content/regio';
import { ensureRegionTexts, isRegionTextsLoaded } from '../i18n';
import type { UiCode } from '../i18n/types';

/**
 * The learner's region's files (src/content/regio ensureRegion) and its texts in the help language
 * (src/i18n/index.ts ensureRegionTexts), loaded only while the regions are on: for a learner who
 * chose a region.
 * With the regions off nothing here is ever fetched.
 */
export const regionTextsWanted = (choice: string | null | undefined): boolean => regionWanted(choice);

/** Is everything here for this region choice and help language (also: nothing needed)? */
export function regionReady(choice: string | null | undefined, helpLang: UiCode | null | undefined): boolean {
  return isRegionLoaded(choice) && (!regionTextsWanted(choice) || isRegionTextsLoaded(helpLang));
}

/** Loads what regionReady waits for (each file once; again after a failure). */
export function ensureRegionFor(choice: string | null | undefined, helpLang: UiCode | null | undefined): Promise<void> {
  return Promise.all([ensureRegion(choice), regionTextsWanted(choice) ? ensureRegionTexts(helpLang) : null]).then(() => {});
}
