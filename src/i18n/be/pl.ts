import type { CultureTranslation } from '../culture/types';
import { pl as base } from './base';
import { pl as firstday } from './units/firstday';
import { pl as tools } from './units/tools';
import { pl as emergency } from './units/emergency';
import { pl as warehouse } from './units/warehouse';
import { pl as data } from './units/data';
import { pl as time } from './units/time';
import { pl as teamwork } from './units/teamwork';
import { pl as contract } from './units/contract';
import { pl as papers } from './units/papers';
import { pl as pay } from './units/pay';
import { pl as house } from './units/house';
import { pl as sayings } from './units/sayings';
import { pl as social } from './units/social';
import { pl as rights } from './units/rights';
import { pl as leave } from './units/leave';
import { pl as sick } from './units/sick';
import { pl as exploit } from './units/exploit';
import { pl as grow } from './units/grow';
import { pl as health } from './units/health';
import { pl as money } from './units/money';
import { pl as travel } from './units/travel';
import { pl as lost } from './units/lost';
import { pl as shop } from './units/shop';
import { pl as ai } from './units/ai';
import { pl as kas } from './units/kas';
import { pl as stage } from './units/stage';
import { pl as society } from './units/society';
import { pl as online } from './units/online';
import { pl as evbike } from './units/evbike';
import { pl as field } from './units/field';

/**
 * The Belgian language track in this help language (docs/taal-belgie.md): the shared texts
 * (./base.ts) and every unit's own file (./units). Loaded with the language's pack. A content
 * agent changes only its own unit files, never this one.
 */
const texts: CultureTranslation = { ui: base.ui, gloss: { ...base.gloss, ...firstday, ...tools, ...emergency, ...warehouse, ...data, ...time, ...teamwork, ...contract, ...papers, ...pay, ...house, ...social, ...sayings, ...rights, ...leave, ...sick, ...exploit, ...grow, ...health, ...money, ...travel, ...lost, ...shop, ...ai, ...kas, ...stage, ...society, ...online, ...evbike, ...field } };
export default texts;
