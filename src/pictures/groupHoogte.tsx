/**
 * Word pictures of "Werken op hoogte" (l.height, the fifth lesson of "Veiligheid op het werk",
 * 5 December 2026). One file per word in ./hoogte.
 */
import klimmen from './hoogte/klimmen';
import trede from './hoogte/trede';
import leuning from './hoogte/leuning';
import wiebelen from './hoogte/wiebelen';
import rand from './hoogte/rand';
import hoogwerker from './hoogte/hoogwerker';

export default {
  ...klimmen,
  ...trede,
  ...leuning,
  ...wiebelen,
  ...rand,
  ...hoogwerker,
};
