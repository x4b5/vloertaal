/**
 * Word pictures of the sector Hotel en recreatie (u.hotel and u.recreation, 4 December 2026): one
 * file per word in ./hotel. The abstract words (later, de beschrijving) have no picture; "op" and
 * "groot genoeg" have a memory picture since 9 December 2026 (./groupBeeld.tsx).
 */
import buffet from './hotel/buffet';
import roerei from './hotel/roerei';
import servet from './hotel/servet';
import dekken from './hotel/dekken';
import koffiekan from './hotel/koffiekan';
import wasgoed from './hotel/wasgoed';
import linnenkamer from './hotel/linnenkamer';
import vouwen from './hotel/vouwen';
import vlek from './hotel/vlek';
import wasmachine from './hotel/wasmachine';
import droger from './hotel/droger';
import aankloppen from './hotel/aankloppen';
import nietstoren from './hotel/nietstoren';
import schoonmaakkar from './hotel/schoonmaakkar';
import minibar from './hotel/minibar';
import sleutelkaart from './hotel/sleutelkaart';
import gevonden from './hotel/gevonden';
import portemonnee from './hotel/portemonnee';
import afgeven from './hotel/afgeven';
import oplader from './hotel/oplader';
import sieraad from './hotel/sieraad';
import zonnebril from './hotel/zonnebril';
import camping from './hotel/camping';
import tent from './hotel/tent';
import caravan from './hotel/caravan';
import sanitairgebouw from './hotel/sanitairgebouw';
import standplaats from './hotel/standplaats';
import bungalow from './hotel/bungalow';
import attractie from './hotel/attractie';
import wachtrij from './hotel/wachtrij';
import beugel from './hotel/beugel';
import meetlat from './hotel/meetlat';
import draaimolen from './hotel/draaimolen';
import festival from './hotel/festival';
import podium from './hotel/podium';
import polsbandje from './hotel/polsbandje';
import afbouwen from './hotel/afbouwen';
import dranghek from './hotel/dranghek';
import menigte from './hotel/menigte';
import verdwaald from './hotel/verdwaald';
import ontmoetingspunt from './hotel/ontmoetingspunt';
import omroepen from './hotel/omroepen';
import jas from './hotel/jas';
import pet from './hotel/pet';
import type { JSX } from 'react';

export default {
  ...buffet,
  ...roerei,
  ...servet,
  ...dekken,
  ...koffiekan,
  ...wasgoed,
  ...linnenkamer,
  ...vouwen,
  ...vlek,
  ...wasmachine,
  ...droger,
  ...aankloppen,
  ...nietstoren,
  ...schoonmaakkar,
  ...minibar,
  ...sleutelkaart,
  ...gevonden,
  ...portemonnee,
  ...afgeven,
  ...oplader,
  ...sieraad,
  ...zonnebril,
  ...camping,
  ...tent,
  ...caravan,
  ...sanitairgebouw,
  ...standplaats,
  ...bungalow,
  ...attractie,
  ...wachtrij,
  ...beugel,
  ...meetlat,
  ...draaimolen,
  ...festival,
  ...podium,
  ...polsbandje,
  ...afbouwen,
  ...dranghek,
  ...menigte,
  ...verdwaald,
  ...ontmoetingspunt,
  ...omroepen,
  ...jas,
  ...pet,
} as Record<string, () => JSX.Element>;
