import { describe, expect, it } from 'vitest';
import { cultureTips } from '../src/content/culture';
import { workTips } from '../src/content/workTips';

/**
 * "What do you do?": not too much text at once (the owner's feedback, 2 November 2026). The
 * situation in at most 2 short sentences, each answer short. A first set of situations is
 * shortened (the longest, and the one from the owner's screenshot); the rest follows and joins
 * this list.
 */
const SHORT = ['c.translate', 'c.harvest', 'c.shelves', 'c.garage', 'c.illness', 'c.carjob', 'c.gethelp', 'c.council', 'c.handover', 'c.bsn', 'c.permit',
  // The new lessons of 4 November 2026 (fire alarm, numbers): short from the start.
  'c.alarm', 'c.counting',
  // Vervoer en bezorging and Voedselverwerking (5 November 2026): short from the start.
  'c.parcel', 'c.road', 'c.food',
  // And those of 5 November 2026 (feeling good at work, helping a new colleague).
  'c.feelwell', 'c.newcolleague',
  // "Feedback en overleg" (5 November 2026): short from the start.
  'c.getfeedback', 'c.givefeedback', 'c.meeting',
  // "Goed communiceren" (u.communicate, 5 November 2026): short from the start.
  'c.explain', 'c.listen', 'c.calm', 'c.talkintime', 'c.reachable',
  // Every sector unit at four lessons (14 November 2026): short from the start.
  'c.measure', 'c.siteday', 'c.shifts', 'c.signals', 'c.transfer', 'c.dishes', 'c.rush', 'c.rounds', 'c.colours', 'c.shophelp', 'c.shoptrouble',
  'c.plantcare', 'c.outdoors', 'c.drawing', 'c.weld', 'c.carparts', 'c.carsafe',
  // "Tegels, stuc en verf" (u.afbouw, 20 November 2026): short from the start.
  'c.tiletools', 'c.tiling', 'c.plaster',
  // l.paint, l.prep, "Metselen, hout en vastmaken" and the shapes of Rekenen (20 November 2026).
  'c.paint', 'c.prep', 'c.brick', 'c.wall', 'c.wood', 'c.square', 'c.screw', 'c.fix', 'c.shapes', 'c.angles', 'c.size',
  // Groen and Facilitair (23 November 2026): short from the start.
  'c.mowing', 'c.pruning', 'c.hedge', 'c.chainsaw', 'c.weeding', 'c.planting', 'c.roadside', 'c.litter',
  'c.reception', 'c.visitors', 'c.mailroom', 'c.meetingroom', 'c.faults', 'c.repairs', 'c.moving', 'c.closing',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026): short from the start.
  'c.patrol', 'c.access', 'c.cameras', 'c.report', 'c.evacuation', 'c.firstaid', 'c.shoplifting', 'c.aggression',
  'c.hygienelock', 'c.allergens', 'c.coldroom', 'c.foreignbody', 'c.cutting', 'c.labels', 'c.linecleaning', 'c.haccp',
  'c.binlorry', 'c.reversing', 'c.wastesorting', 'c.wastesafety', 'c.yard', 'c.hazardous', 'c.baler', 'c.shovel',
  'c.nappies', 'c.mealtime', 'c.naptime', 'c.playtime', 'c.pickup', 'c.childsafety', 'c.sickchild', 'c.grouprules',
  // The third own units of Techniek and Garage (6 December 2026): short from the start.
  'c.housecall', 'c.boiler', 'c.solar', 'c.roof', 'c.evcar', 'c.apk', 'c.carready', 'c.ebike'];
const SITUATION_MAX = 18; // words, without the question at the end
const ANSWER_MAX = 10;
const SCREEN_MAX = 42; // the situation and its three answers together

const words = (s: string) => s.trim().split(/\s+/).length;
const withoutAsk = (s: string) => s.replace(/\s*(What do you do|What can you do|What do you say|What is true)\?$/, '');

describe('situations are short', () => {
  const tips = [...cultureTips, ...workTips];
  for (const id of SHORT) {
    it(id, () => {
      const t = tips.find((x) => x.id === id);
      expect(t, id).toBeTruthy();
      const sit = words(withoutAsk(t!.situation.en));
      expect(sit, t!.situation.en).toBeLessThanOrEqual(SITUATION_MAX);
      for (const o of t!.options) expect(words(o.en), o.en).toBeLessThanOrEqual(ANSWER_MAX);
      expect(sit + t!.options.reduce((n, o) => n + words(o.en), 0)).toBeLessThanOrEqual(SCREEN_MAX);
    });
  }
});
