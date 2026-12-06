/**
 * Word pictures of "Ontvangst, bakken en vlees" (u.foodintake), the third own unit of
 * Voedingsindustrie (6 December 2026): one file per word in ./foodintake. Placeholders for now
 * (src/pictures/placeholder.tsx) until they are drawn in the house style.
 */
import ontvangst from './foodintake/ontvangst';
import leverancier from './foodintake/leverancier';
import levering from './foodintake/levering';
import pakbon from './foodintake/pakbon';
import koelwagen from './foodintake/koelwagen';
import terugsturen from './foodintake/terugsturen';
import deeg from './foodintake/deeg';
import kneedmachine from './foodintake/kneedmachine';
import rijzen from './foodintake/rijzen';
import oven from './foodintake/oven';
import bakplaat from './foodintake/bakplaat';
import ovenwanten from './foodintake/ovenwanten';
import malienhandschoen from './foodintake/malienhandschoen';
import aanzetstaal from './foodintake/aanzetstaal';
import messenhouder from './foodintake/messenhouder';
import vleeshaak from './foodintake/vleeshaak';
import gehaktmolen from './foodintake/gehaktmolen';
import vleeszaag from './foodintake/vleeszaag';
import fifo from './foodintake/fifo';
import opslag from './foodintake/opslag';
import geopend from './foodintake/geopend';
import tgt from './foodintake/tgt';
import tht from './foodintake/tht';
import type { JSX } from 'react';

export default {
  ...ontvangst,
  ...leverancier,
  ...levering,
  ...pakbon,
  ...koelwagen,
  ...terugsturen,
  ...deeg,
  ...kneedmachine,
  ...rijzen,
  ...oven,
  ...bakplaat,
  ...ovenwanten,
  ...malienhandschoen,
  ...aanzetstaal,
  ...messenhouder,
  ...vleeshaak,
  ...gehaktmolen,
  ...vleeszaag,
  ...fifo,
  ...opslag,
  ...geopend,
  ...tgt,
  ...tht,
} as Record<string, () => JSX.Element>;
