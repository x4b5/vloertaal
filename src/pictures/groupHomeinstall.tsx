/**
 * Word pictures of "Bij de klant: verwarming en zonnepanelen" (u.homeinstall), the third own unit of
 * Techniek (6 December 2026): one file per word in ./homeinstall. Drawn in the house style
 * (docs/tekenstijl.md) on 6 December 2026; the parts they share (./homeinstall/parts.tsx) keep the same
 * drawing in every picture of the unit.
 */
import deurbel from './homeinstall/deurbel';
import bedrijfspas from './homeinstall/bedrijfspas';
import afdekfolie from './homeinstall/afdekfolie';
import tapijt from './homeinstall/tapijt';
import meubels from './homeinstall/meubels';
import kruipruimte from './homeinstall/kruipruimte';
import cvketel from './homeinstall/cvketel';
import radiator from './homeinstall/radiator';
import waterdruk from './homeinstall/waterdruk';
import ontluchten from './homeinstall/ontluchten';
import thermostaat from './homeinstall/thermostaat';
import gasleiding from './homeinstall/gasleiding';
import zonnepaneel from './homeinstall/zonnepaneel';
import omvormer from './homeinstall/omvormer';
import zolder from './homeinstall/zolder';
import ventilatiebox from './homeinstall/ventilatiebox';
import filter from './homeinstall/filter';
import schaduw from './homeinstall/schaduw';
import dak from './homeinstall/dak';
import dakpan from './homeinstall/dakpan';
import dakgoot from './homeinstall/dakgoot';
import ankerpunt from './homeinstall/ankerpunt';
import harnas from './homeinstall/harnas';
import wind from './homeinstall/wind';
import type { JSX } from 'react';

export default {
  ...deurbel,
  ...bedrijfspas,
  ...afdekfolie,
  ...tapijt,
  ...meubels,
  ...kruipruimte,
  ...cvketel,
  ...radiator,
  ...waterdruk,
  ...ontluchten,
  ...thermostaat,
  ...gasleiding,
  ...zonnepaneel,
  ...omvormer,
  ...zolder,
  ...ventilatiebox,
  ...filter,
  ...schaduw,
  ...dak,
  ...dakpan,
  ...dakgoot,
  ...ankerpunt,
  ...harnas,
  ...wind,
} as Record<string, () => JSX.Element>;
