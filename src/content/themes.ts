import { nlId } from './regels/be/ids';
import { hasSector, sectorGroups, unitSector, type SectorChoice, type SectorId } from './sectors';
import type { Track } from '../lib/track';
import type { Unit } from './types';

/**
 * Themes ("hoofdstukken"): the topics grouped for overview, in both tracks. Only an overview:
 * the guided path (src/lib/route.ts routeOrder) and Bram's next lesson stay exactly as they are.
 * All topics, the certificates list and the coaches page show the topics under these headers;
 * the home names the current topic's theme in a small label.
 *
 * A theme's id is also its gloss id: its name in a help language is `lang.gloss[theme.id]`
 * (src/i18n/<lang>.ts), like a unit's title. The work-rules track shows `titleNl` only.
 *
 * A new unit belongs in exactly one theme below (tests/themes.test.ts fails until it is there).
 */
export type ThemeId =
  | 'theme.start'
  | 'theme.safe'
  | 'theme.find'
  | 'theme.job'
  | 'theme.together'
  | 'theme.rights'
  | 'theme.life'
  | 'theme.sector';

export interface Theme {
  id: ThemeId;
  emoji: string;
  /** The English name (English only, and the fallback). */
  title: string;
  /** The Dutch name, shown next to the help language (and alone in the work-rules track). */
  titleNl: string;
}

/** The themes, in the order they are shown. */
export const THEMES: Theme[] = [
  { id: 'theme.start', emoji: '👋', title: 'Getting started', titleNl: 'Starten' },
  { id: 'theme.safe', emoji: '🦺', title: 'Working safely', titleNl: 'Veilig werken' },
  { id: 'theme.find', emoji: '💼', title: 'Finding work', titleNl: 'Werk vinden' },
  { id: 'theme.job', emoji: '🗓️', title: 'Your job', titleNl: 'Je baan' },
  { id: 'theme.together', emoji: '🤝', title: 'Working together', titleNl: 'Samenwerken' },
  { id: 'theme.rights', emoji: '⚖️', title: 'Your rights', titleNl: 'Je rechten' },
  { id: 'theme.life', emoji: '🏠', title: 'Life in the Netherlands', titleNl: 'Leven in Nederland' },
  { id: 'theme.sector', emoji: '🏭', title: 'Your sector', titleNl: 'Jouw sector' },
];

/**
 * The units of each theme, per track. Within a theme the screens keep the course order, so the
 * order here does not matter.
 */
export const THEME_UNITS: Record<ThemeId, Record<Track, string[]>> = {
  'theme.start': {
    // "Basis" (u.basis, 5 December 2026): the small words and the numbers 1 to 20, after "Hulp vragen".
    // "Jezelf en je familie" (u.family) and "Tijd, maanden en getallen" (u.clock), 23 December 2026: after "Basis".
    taal: ['u.firstday', 'u.help', 'u.basis', 'u.family', 'u.clock', 'u.peoplebody', 'u.dayandtown', 'u.do', 'u.tools', 'u.data', 'u.sounds'],
    regels: ['r.start'],
  },
  'theme.safe': {
    // "Veiligheid op het werk" (u.safework, 23 November 2026): after "Als het misgaat".
    taal: ['u.safety', 'u.emergency', 'u.safework', 'u.weather'],
    regels: ['r.veilig'],
  },
  'theme.find': {
    // "Werken via een uitzendbureau" (u.uitzend, 23 November 2026): right after "Werk en contract".
    taal: ['u.apply', 'u.contract', 'u.uitzend', 'u.grow', 'u.lost', 'u.stage'],
    regels: ['r.zoeken', 'r.contract', 'r.stage', 'r.loopbaan'],
  },
  'theme.job': {
    taal: ['u.time', 'u.pay', 'u.leave', 'u.sick', 'u.contact', 'u.house', 'u.numbers', 'u.ai', 'u.finish', 'u.past', 'u.online', 'u.future'],
    regels: ['r.loon', 'r.tijd', 'r.ziek', 'r.rekenen', 'r.afronden', 'r.duurzaam', 'r.schrijven'],
  },
  'theme.together': {
    // "Goed communiceren" and "Feedback en overleg" (5 November 2026) right after Samenwerken.
    taal: ['u.teamwork', 'u.communicate', 'u.reason', 'u.customers', 'u.feedback', 'u.social', 'u.sayings'],
    regels: ['r.samen'],
  },
  'theme.rights': {
    taal: ['u.rights', 'u.exploit'],
    regels: ['r.rechten'],
  },
  'theme.life': {
    // With the regions' units (src/content/regio): only in the path of a learner of that region.
    // "Ouder en werk" (u.parent, 21 December 2026): after "Meedoen" (school, sports, volunteering).
    // "Feestdagen en geloof" (u.feast, 21 December 2026): after "Ouder en werk".
    // "De klantmanager" (u.caseworker, 21 December 2026): after "Feestdagen en geloof".
    // Daily life (docs/dagelijks-leven.md, 23 December 2026): the shop first, then the doctor, the home,
    // DigiD, a safe home and emergencies, after "De klantmanager".
    taal: ['u.papers', 'u.health', 'u.money', 'u.travel', 'u.society', 'u.parent', 'u.feast', 'u.caseworker', 'u.groceries', 'u.doctor', 'u.findhome', 'u.digid', 'u.safehome', 'u.alert', 'rg.zl.u'],
    regels: ['r.geld', 'r.digitaal', 'r.meedoen', 'rg.zl.r'],
  },
  'theme.sector': {
    // "In de werkplaats" and "In de garage": the own units of Techniek and Garage (30 October 2026).
    // "In de winkel": a sector of its own since 31 October 2026 (before, a basis unit under "Je baan").
    // "Vervoer en bezorging": the second own unit of Logistiek (5 November 2026).
    // "Tegels, stuc en verf" and "Metselen, hout en vastmaken": own units of Bouw (20 November 2026).
    // "Machines en gereedschap": the second own unit of Productie (21 November 2026).
    // "Elektra, leidingen en metaal": the second own unit of Techniek (21 November 2026).
    // "Assemblage en montage": the third own unit of Productie (21 November 2026).
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen": own units of Tuinbouw and Garage (22 November 2026).
    // The own units of the new sectors Groen and Facilitair (23 November 2026), and of Beveiliging,
    // Voedingsindustrie, Afval en recycling and Kinderopvang (the same day).
    // The second own units of Schoonmaak, Horeca, Zorg and Winkel (23 November 2026).
    // "Operator in de procesindustrie": the fourth own unit of Productie (23 November 2026).
    // The own units of the new sectors Dieren and Hotel en recreatie (4 December 2026).
    // "Bij de klant: verwarming en zonnepanelen" and "Elektrisch, APK en de fiets": the third own units of Techniek and Garage (6 December 2026).
    // "Ontvangst, bakken en vlees" and "Voorraad, retouren en de koelcel": the third own units of Voedingsindustrie and Logistiek (6 December 2026).
    // "Op het land": the third own unit of Tuinbouw (19 December 2026).
    // "Op de vrachtwagen": the fourth own unit of Logistiek (19 December 2026).
    taal: ['u.warehouse', 'u.build', 'u.factory', 'u.care', 'u.horeca', 'u.clean', 'u.kas', 'u.tech', 'u.garage', 'u.shop', 'u.delivery', 'u.afbouw', 'u.ruwbouw', 'u.machines', 'u.install', 'u.montage', 'u.kweek', 'u.carservice', 'u.mowing', 'u.planting', 'u.frontdesk', 'u.maintenance', 'u.guarding', 'u.incidents', 'u.foodhygiene', 'u.foodline', 'u.collection', 'u.recycling', 'u.toddlers', 'u.daycare', 'u.housekeeping', 'u.cooking', 'u.carework', 'u.shopfloor', 'u.process', 'u.livestock', 'u.animalcare', 'u.hotel', 'u.recreation', 'u.homeinstall', 'u.evbike', 'u.foodintake', 'u.stock', 'u.field', 'u.truck'],
    // The rules units of the six sectors of 23 November 2026 (curriculum, deel 9), and of Dieren and Hotel en recreatie (4 December 2026).
    regels: ['r.warehouse', 'r.build', 'r.factory', 'r.care', 'r.horeca', 'r.clean', 'r.kas', 'r.techniek', 'r.werkplaats', 'r.winkel', 'r.groen', 'r.facilitair', 'r.beveiliging', 'r.voeding', 'r.afval', 'r.kinderopvang', 'r.dieren', 'r.recreatie'],
  },
};

/**
 * Themes left empty in a track on purpose (none now). A theme of a track that is not listed
 * here must have at least one unit (tests/themes.test.ts).
 */
export const EMPTY_ON_PURPOSE: Partial<Record<ThemeId, Track[]>> = {};

const themeById = new Map(THEMES.map((t) => [t.id, t] as const));
const themeOfUnit = new Map<string, ThemeId>();
for (const t of THEMES) for (const track of ['taal', 'regels'] as const) for (const id of THEME_UNITS[t.id][track]) if (!themeOfUnit.has(id)) themeOfUnit.set(id, t.id);

/** The theme a unit belongs to (either track; ids never clash), or undefined for one not mapped yet. */
export function themeOf(unitId: string): Theme | undefined {
  const id = themeOfUnit.get(nlId(unitId));
  return id ? themeById.get(id) : undefined;
}

/** The unit ids of a theme in one track. */
export function themeUnitIds(theme: ThemeId, track: Track): string[] {
  return THEME_UNITS[theme][track];
}

/** One sector's topics inside a group (All topics: a row that opens and closes them). */
export interface SectorBlock {
  sector: SectorId;
  units: Unit[];
}

/** One group of a list: a theme (or the other sectors, `theme` undefined) and its units. */
export interface ThemeGroup {
  /** 'other' for "Andere sectoren", else the theme's id. */
  key: ThemeId | 'other';
  theme?: Theme;
  units: Unit[];
  /** "Jouw sector" with a sector chosen: that sector, named in the header ("Jouw sector · Bouw"). */
  sector?: SectorId;
  /** Many sectors' topics (the other sectors, or every sector with none chosen): split per sector,
   *  each sector a theme of its own (the owner's choice, 6 December 2026). */
  blocks?: SectorBlock[];
}

/** The sectors in the order of the sector choice ("Kies je sector": Bouw, Techniek, Garage, ...). */
export const SECTOR_ORDER: SectorId[] = sectorGroups.flatMap((g) => g.sectors);

/**
 * Units split per sector, in SECTOR_ORDER, each sector's units in the order given; sectors with no
 * unit left out. A unit of no sector (none should be here) goes in a block of the last sector it
 * follows, so it is never lost.
 */
export function sectorBlocks(list: Unit[]): SectorBlock[] {
  const blocks: SectorBlock[] = SECTOR_ORDER.map((sector) => ({ sector, units: list.filter((u) => unitSector(u.id) === sector) }));
  const loose = list.filter((u) => unitSector(u.id) === undefined);
  const kept = blocks.filter((b) => b.units.length > 0);
  if (loose.length && kept.length) kept[kept.length - 1].units.push(...loose);
  return kept;
}

/**
 * Units grouped by theme: the themes in THEMES order, the units of each in the order given (the
 * course or route order), empty themes left out. A unit with no theme yet (a new one, before
 * tests/themes.test.ts is satisfied) goes to the end, after the last theme, so it is never lost.
 */
export function groupByTheme(list: Unit[]): ThemeGroup[] {
  // A Belgian rules unit ("r.be.loon") is in the theme of its Dutch twin.
  const groups: ThemeGroup[] = THEMES.map((theme) => ({ key: theme.id, theme, units: list.filter((u) => themeOfUnit.get(nlId(u.id)) === theme.id) }));
  const loose = list.filter((u) => !themeOfUnit.has(nlId(u.id)));
  if (loose.length) groups[groups.length - 1].units.push(...loose);
  return groups.filter((g) => g.units.length > 0);
}

/**
 * The groups of All topics: the learner's own course (`main`, in route order) by theme, then the
 * other sectors' units as one group of their own ("Andere sectoren"). So "Jouw sector" holds the
 * learner's own sector unit(s), and the others stay apart at the foot. Since 6 December 2026 (the
 * owner's choice) each sector there is a theme of its own: the group's `blocks`, one per sector,
 * in the order of the sector choice; a learner with no sector gets the same blocks under "Jouw
 * sector". With `sector` given, "Jouw sector" names it.
 */
export function planGroups(plan: { main: Unit[]; other: Unit[] }, sector?: SectorChoice): ThemeGroup[] {
  const groups = groupByTheme(plan.main).map((g): ThemeGroup => {
    if (g.key !== 'theme.sector') return g;
    // With a sector: "Jouw sector · Bouw". With none ("Weet ik nog niet"): every sector a block of its own.
    if (hasSector(sector)) return { ...g, sector };
    return { ...g, blocks: sectorBlocks(g.units) };
  });
  if (plan.other.length) groups.push({ key: 'other', units: plan.other, blocks: sectorBlocks(plan.other) });
  return groups;
}

/** The group of a unit in the plan's groups (the home's small theme label), if any. */
export function groupOf(groups: ThemeGroup[], unitId: string): ThemeGroup | undefined {
  return groups.find((g) => g.units.some((u) => u.id === unitId));
}

/**
 * The topics of a group that count for its ✓ (and its screen-reader count) in All topics: all
 * of them, except in "Jouw sector" for a learner without a sector ("not sure yet"), whose course
 * holds all six sector topics: there only the ones they started count, so a learner who did one
 * sector topic is not held to all six. (A learner with a sector has only their own one there.)
 */
export function countedUnits(group: ThemeGroup, sector: SectorChoice | undefined, completed: Record<string, unknown>): Unit[] {
  if (group.key !== 'theme.sector' || hasSector(sector)) return group.units;
  return group.units.filter((u) => u.lessons.some((l) => completed[l.id]));
}
