/** The addresses of the plain pages that other pages link to (kept apart so the pages do not import each other). */
export const RULES_PATH = '/werkregels/';
export const COACH_PATH = '/voor-begeleiders/';
/** The short page a poster points to: the question, what Vloertaal is and why (noindex, not in the sitemap). */
export const ASK_PATH = '/meekijken/';
export const TOPICS_PATH = '/onderwerpen/';
/** Learn or improve Dutch, for work or not (src/lib/learnPages.ts); in the other languages /pl/learn-dutch/ … */
export const LEARN_PATH = '/nederlands-leren/';

/** The app's link to a topic (src/lib/unitLink.ts): "?unit=pay" for u.pay. */
export const appLink = (unitId: string) => `/?unit=${encodeURIComponent(unitId.slice(2))}`;
/** Werken in België (Vlaanderen): the Belgian version of the app in one page (src/lib/geoPages.ts). */
export const BELGIUM_PATH = '/belgie/';
/** The privacy statement (src/lib/privacyPage.ts). */
export const PRIVACY_PATH = '/privacy/';
/** The same in short, in a help language (src/lib/privacyShortPage.ts). */
export const privacyShortPath = (code: string) => `/${code}/privacy/`;
/** The group overview for coaches (src/lib/groepPage.ts): totals from the coach cards, nothing sent (noindex, not in the sitemap). */
export const GROEP_PATH = '/groep/';
/** The printed note for day 1 (src/lib/briefjePage.ts): a page per language, for coaches to print (noindex, not in the sitemap). */
export const BRIEFJE_PATH = '/briefje/';
/** Language training at work, for employers (src/lib/trainingPages.ts): one page for all, and one for these sectors. */
export const TRAINING_PATH = '/taaltraining/';
export const TRAINING_SECTOR_PATHS = {
  technical: `${TRAINING_PATH}techniek/`,
  care: `${TRAINING_PATH}zorg/`,
  construction: `${TRAINING_PATH}bouw/`,
  logistics: `${TRAINING_PATH}logistiek/`,
} as const;
