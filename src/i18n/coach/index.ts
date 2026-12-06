import { closingsNl } from './closings';
import { basisNl } from './basis';
import { workNl } from './sectorTips';
import { talkNl } from './talk';

/**
 * The tips in Dutch for the coach's line, by gloss id: one file, fetched with the Dutch screen
 * texts the first time the "NL" button is on (src/lib/coachDutch.ts loadCoachDutch): the tips of
 * the first topics, of the work topics and the sectors, of the Belgian course and of the regions;
 * the sayings' questions and meanings, and the reasons after a chat answer (talk.ts).
 */
const coachTips: Readonly<Record<string, string>> = { ...closingsNl, ...basisNl, ...workNl, ...talkNl };
export default coachTips;
