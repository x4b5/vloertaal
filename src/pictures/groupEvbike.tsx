/**
 * Word pictures of "Elektrisch, APK en de fiets" (u.evbike), the third own unit of
 * Garage (6 December 2026): one file per word in ./evbike. Drawn in the house style
 * (docs/tekenstijl.md) on 6 December 2026; the parts they share (./evbike/parts.tsx) keep the same
 * drawing in every picture of the unit.
 */
import laadpaal from './evbike/laadpaal';
import laadkabel from './evbike/laadkabel';
import hybride from './evbike/hybride';
import bevoegd from './evbike/bevoegd';
import isolatiehandschoen from './evbike/isolatiehandschoen';
import waarschuwingsbord from './evbike/waarschuwingsbord';
import apk from './evbike/apk';
import keurmeester from './evbike/keurmeester';
import goedgekeurd from './evbike/goedgekeurd';
import afgekeurd from './evbike/afgekeurd';
import knipperlicht from './evbike/knipperlicht';
import wasstraat from './evbike/wasstraat';
import vloermat from './evbike/vloermat';
import beschermhoes from './evbike/beschermhoes';
import ruit from './evbike/ruit';
import sleutelkast from './evbike/sleutelkast';
import kilometerstand from './evbike/kilometerstand';
import ebike from './evbike/ebike';
import binnenband from './evbike/binnenband';
import plakken from './evbike/plakken';
import fietspomp from './evbike/fietspomp';
import bandenlichter from './evbike/bandenlichter';
import type { JSX } from 'react';

export default {
  ...laadpaal,
  ...laadkabel,
  ...hybride,
  ...bevoegd,
  ...isolatiehandschoen,
  ...waarschuwingsbord,
  ...apk,
  ...keurmeester,
  ...goedgekeurd,
  ...afgekeurd,
  ...knipperlicht,
  ...wasstraat,
  ...vloermat,
  ...beschermhoes,
  ...ruit,
  ...sleutelkast,
  ...kilometerstand,
  ...ebike,
  ...binnenband,
  ...plakken,
  ...fietspomp,
  ...bandenlichter,
} as Record<string, () => JSX.Element>;
