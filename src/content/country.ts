/**
 * The learner's two countries, 'nl' or 'be' (docs/taal-belgie.md, "Wonen en werken"): the one they
 * work in (Progress.country, asked at the start) and the one they live in (Progress.home, asked just
 * before the first lesson about living). Someone can live in Zuid-Limburg and work in Belgium: the
 * lessons about work are then the Belgian ones, the lessons about living (LIVING_UNITS) the Dutch ones.
 * Both tracks follow them: the work rules (src/content/rulesCourse.ts) and the language track's
 * Belgian version (src/content/taalBe). App.tsx sets them on every render (setRulesCountry). Kept free
 * of imports, so every content file can read it without an import cycle.
 */
type Land = 'nl' | 'be';
let country: Land = 'nl';
let home: Land = 'nl';

const land = (c: Land | undefined): Land => (c === 'be' ? 'be' : 'nl');

/** The country the learner works in, and the one they live in (not given: the same one). */
export function setLearnerCountry(c: Land | undefined, livesIn: Land | undefined = c): void {
  country = land(c);
  home = land(livesIn);
}

/** The country the learner works in ('nl' when none). */
export const learnerCountry = (): Land => country;
/** The country the learner lives in. */
export const homeCountry = (): Land => home;
/** Lives in one country, works in the other. */
export const crossBorder = (): boolean => country !== home;

/**
 * Where a learner lives: what they said (Progress.home); not asked yet, the country they work in.
 * A region (Zuid-Limburg, src/content/regio) is in the Netherlands, whatever else is stored.
 */
export function homeOf(p: { country?: Land; home?: Land; region?: string }): Land {
  return p.region && p.region !== 'none' ? 'nl' : land(p.home ?? p.country);
}

/** Said where they live? If not, "Waar woon je?" comes before the first lesson about living. */
export const homeKnown = (p: { home?: Land; region?: string }): boolean => p.home !== undefined || Boolean(p.region && p.region !== 'none');

/**
 * The units about living somewhere, by Dutch id: they follow the country the learner lives in, every
 * other unit the country they work in. The theme "Leven in Nederland" (src/content/themes.ts, which
 * tests/homeCountry.test.ts compares), without the regions' own units: those are only Dutch.
 */
export const LIVING_UNITS: readonly string[] = [
  'u.papers', 'u.health', 'u.money', 'u.travel', 'u.society', 'u.parent', 'u.feast', 'u.caseworker',
  'u.groceries', 'u.doctor', 'u.findhome', 'u.digid', 'u.safehome', 'u.alert',
  'r.geld', 'r.digitaal', 'r.meedoen',
];

/** Is this unit (a Dutch or a Belgian id) about living, not about work? */
export const isLivingUnit = (unitId: string): boolean => LIVING_UNITS.includes(unitId.replace(/^r\.be\./, 'r.').replace(/^be\./, ''));

/** The country whose version of a unit this learner gets. A region's unit ("rg.") is Dutch. */
export const countryOfUnit = (unitId: string): Land => (unitId.startsWith('rg.') ? 'nl' : isLivingUnit(unitId) ? home : country);

/**
 * Lessons (by Dutch id) on insurance, tax, allowances and benefits: which country's rules hold is
 * different for who lives in one country and works in the other. The app gives no rule there: the
 * lesson starts with a line to the free advice of the GrensInfoPunt (ui `borderNote`).
 */
const BORDER_LESSONS: readonly string[] = [
  'l.insurance', 'l.dentist', 'l.letters', 'l.taxes', 'l.childmoney', 'l.ww',
  'r.l.geld.1', 'r.l.geld.2', 'r.l.geld.3', 'r.l.geld.5', 'r.l.geld.8',
];

/** Does this lesson (a Dutch or a Belgian id) get that line for this learner? */
export const borderLesson = (lessonId: string): boolean => crossBorder() && BORDER_LESSONS.includes(lessonId.replace(/^r\.be\./, 'r.').replace(/^be\./, ''));
