import { closingsNl } from './closings';
import { basisNl } from './basis';

/**
 * The tips in Dutch for the coach's line, by gloss id: one file, fetched with the Dutch screen
 * texts the first time the "NL" button is on (src/lib/coachDutch.ts loadCoachDutch). So far the
 * tips of the first topics; the work topics and the sectors follow.
 */
const coachTips: Readonly<Record<string, string>> = { ...closingsNl, ...basisNl };
export default coachTips;
