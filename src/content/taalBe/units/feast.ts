import type { BeTaal } from '../types';

/**
 * The Belgian version of "Feestdagen en geloof" (u.feast, 21 December 2026): NOT WRITTEN YET. The
 * unit is B in ./inventory.ts: its first lesson (l.feastdays) names the Dutch public holidays
 * (Koningsdag, Bevrijdingsdag), and Belgium has others (1 May, 21 July, 11 July in Flanders, 11
 * November). The other three lessons hold in Flanders. Until this file is written, a learner in
 * Belgium plays the Dutch unit, and l.feastdays says "Dit gaat over Nederland. In België is het
 * anders." (src/content/taalBe/index.ts, BE_TAAL_TODO). Writing it: Belgian `lines` for the holiday
 * words, sentences and the chat of l.feastdays (with drawings for the new words), and their
 * translations in src/i18n/be/units/feast.ts.
 */
export const be: BeTaal | undefined = undefined;
