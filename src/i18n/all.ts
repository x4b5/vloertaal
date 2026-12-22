import ar from './packs/ar';
import bg from './packs/bg';
import de from './packs/de';
import es from './packs/es';
import fa from './packs/fa';
import fr from './packs/fr';
import pl from './packs/pl';
import prs from './packs/prs';
import so from './packs/so';
import pt from './packs/pt';
import ro from './packs/ro';
import ti from './packs/ti';
import tr from './packs/tr';
import uk from './packs/uk';
import arRegio from './packs/regio-ar';
import bgRegio from './packs/regio-bg';
import deRegio from './packs/regio-de';
import esRegio from './packs/regio-es';
import faRegio from './packs/regio-fa';
import frRegio from './packs/regio-fr';
import plRegio from './packs/regio-pl';
import prsRegio from './packs/regio-prs';
import soRegio from './packs/regio-so';
import ptRegio from './packs/regio-pt';
import roRegio from './packs/regio-ro';
import tiRegio from './packs/regio-ti';
import trRegio from './packs/regio-tr';
import ukRegio from './packs/regio-uk';
import arVerhaal from './packs/verhaal-ar';
import tiVerhaal from './packs/verhaal-ti';
import faVerhaal from './packs/verhaal-fa';
import prsVerhaal from './packs/verhaal-prs';
import soVerhaal from './packs/verhaal-so';
import ukVerhaal from './packs/verhaal-uk';
import trVerhaal from './packs/verhaal-tr';
import plVerhaal from './packs/verhaal-pl';
import roVerhaal from './packs/verhaal-ro';
import bgVerhaal from './packs/verhaal-bg';
import esVerhaal from './packs/verhaal-es';
import ptVerhaal from './packs/verhaal-pt';
import frVerhaal from './packs/verhaal-fr';
import deVerhaal from './packs/verhaal-de';
import { getHelpLanguage, loadedSources, registerPack, registerRegionTexts, registerStoryTexts } from './index';
import type { HelpLanguage, HelpLanguageSource } from './types';

/**
 * Every help language loaded at once, with its region texts, for tests and checks (never imported
 * by the app, which loads one pack on demand: src/i18n/index.ts ensureLanguage).
 */
// With the region texts (in the app their own files, loaded only for a learner of a region). Those
// first: each pack is then merged once, with them (registerPack), not twice (every test file that
// imports this file pays for it).
for (const pack of [arRegio, tiRegio, faRegio, prsRegio, soRegio, ukRegio, trRegio, plRegio, roRegio, bgRegio, esRegio, ptRegio, frRegio, deRegio]) registerRegionTexts(pack);
for (const pack of [arVerhaal, tiVerhaal, faVerhaal, prsVerhaal, soVerhaal, ukVerhaal, trVerhaal, plVerhaal, roVerhaal, bgVerhaal, esVerhaal, ptVerhaal, frVerhaal, deVerhaal]) registerStoryTexts(pack);
for (const pack of [ar, ti, fa, prs, so, uk, tr, pl, ro, bg, es, pt, fr, de]) registerPack(pack);

export * from './index';

/** Every help language as written, texts by gender where they differ. */
export const helpLanguageSources: HelpLanguageSource[] = loadedSources();

/** The help languages with the default form (no gender chosen). */
export const helpLanguages: HelpLanguage[] = helpLanguageSources.map((src) => getHelpLanguage(src.code)!);
