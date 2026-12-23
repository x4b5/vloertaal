import type { BeTaal } from './types';
import { be as firstday } from './units/firstday';
import { be as tools } from './units/tools';
import { be as emergency } from './units/emergency';
import { be as warehouse } from './units/warehouse';
import { be as data } from './units/data';
import { be as time } from './units/time';
import { be as teamwork } from './units/teamwork';
import { be as contract } from './units/contract';
import { be as papers } from './units/papers';
import { be as pay } from './units/pay';
import { be as house } from './units/house';
import { be as sayings } from './units/sayings';
import { be as social } from './units/social';
import { be as rights } from './units/rights';
import { be as leave } from './units/leave';
import { be as sick } from './units/sick';
import { be as exploit } from './units/exploit';
import { be as grow } from './units/grow';
import { be as health } from './units/health';
import { be as money } from './units/money';
import { be as travel } from './units/travel';
import { be as lost } from './units/lost';
import { be as shop } from './units/shop';
import { be as ai } from './units/ai';
import { be as kas } from './units/kas';
import { be as stage } from './units/stage';
import { be as society } from './units/society';
import { be as online } from './units/online';
import { be as uitzend } from './units/uitzend';
import { be as evbike } from './units/evbike';
import { be as field } from './units/field';
import { be as feast } from './units/feast';
import { be as caseworker } from './units/caseworker';
import { be as doctor } from './units/doctor';
import { be as findhome } from './units/findhome';
import { be as digid } from './units/digid';
import { be as safehome } from './units/safehome';
import { be as alert } from './units/alert';

/**
 * The Belgian lessons and tips: a file of their own, loaded only for a learner in Belgium
 * (./index.ts loadBeTaal; the owner's choice of 6 December 2026). Only ./index.ts (and, in Node, the
 * build's and scripts' shortcut that registers the lesson texts) imports this file: anything else would put it back in the start file
 * (tests/beTaalApart.test.ts).
 */
/** Each Belgian file by the id of its Dutch unit. */
export const BY_NL: Record<string, BeTaal | undefined> = {
  'u.firstday': firstday, 'u.tools': tools, 'u.emergency': emergency, 'u.warehouse': warehouse, 'u.data': data,
  'u.time': time, 'u.teamwork': teamwork, 'u.contract': contract, 'u.papers': papers, 'u.pay': pay,
  'u.house': house, 'u.social': social, 'u.sayings': sayings, 'u.rights': rights, 'u.leave': leave, 'u.sick': sick, 'u.exploit': exploit,
  'u.grow': grow, 'u.health': health, 'u.money': money, 'u.travel': travel, 'u.lost': lost, 'u.shop': shop,
  'u.ai': ai, 'u.kas': kas, 'u.stage': stage, 'u.society': society, 'u.online': online,
  'u.uitzend': uitzend, 'u.evbike': evbike, 'u.field': field, 'u.feast': feast, 'u.caseworker': caseworker,
  'u.doctor': doctor, 'u.findhome': findhome, 'u.digid': digid, 'u.safehome': safehome, 'u.alert': alert,
};

/** Where this file was loaded from (saved with the app for offline use). */
export const url: string = import.meta.url;
