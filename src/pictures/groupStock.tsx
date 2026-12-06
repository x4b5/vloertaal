/**
 * Word pictures of "Voorraad, retouren en de koelcel" (u.stock), the third own unit of
 * Logistiek (6 December 2026): one file per word in ./stock, drawn in the house style
 * (docs/tekenstijl.md), with the shared scanner, screen, kettle, rack, jerrycan and hazard diamond in
 * ./stock/parts.tsx.
 */
import retourbon from './stock/retourbon';
import ongeopend from './stock/ongeopend';
import gebruikt from './stock/gebruikt';
import defect from './stock/defect';
import handleiding from './stock/handleiding';
import verzegeling from './stock/verzegeling';
import inventarisatie from './stock/inventarisatie';
import hertellen from './stock/hertellen';
import verschil from './stock/verschil';
import stuk from './stock/stuk';
import laag from './stock/laag';
import stapel from './stock/stapel';
import ringscanner from './stock/ringscanner';
import foutmelding from './stock/foutmelding';
import systeem from './stock/systeem';
import order from './stock/order';
import handmatig from './stock/handmatig';
import overslaan from './stock/overslaan';
import noodknop from './stock/noodknop';
import ijs from './stock/ijs';
import muts from './stock/muts';
import gevaarlijkestoffen from './stock/gevaarlijkestoffen';
import veiligheidskast from './stock/veiligheidskast';
import geur from './stock/geur';
import type { JSX } from 'react';

export default {
  ...retourbon,
  ...ongeopend,
  ...gebruikt,
  ...defect,
  ...handleiding,
  ...verzegeling,
  ...inventarisatie,
  ...hertellen,
  ...verschil,
  ...stuk,
  ...laag,
  ...stapel,
  ...ringscanner,
  ...foutmelding,
  ...systeem,
  ...order,
  ...handmatig,
  ...overslaan,
  ...noodknop,
  ...ijs,
  ...muts,
  ...gevaarlijkestoffen,
  ...veiligheidskast,
  ...geur,
} as Record<string, () => JSX.Element>;
