import '../../src/content/lessonTextsNode';
import { units } from '../../src/content/curriculum';
import { sectors } from '../../src/content/sectors';
import { unitIcons } from '../../src/content/unitIcons';
import type { LangCode } from '../../src/i18n/types';
import { SECTOR_PAGES } from '../../src/lib/sectorPages';
import icons from '../../src/pictures/icons';
import words from '../../src/pictures/words';
import { posterTexts, type PosterTexts } from './texts';

/**
 * Which posters a language gets, and everything on them: one general poster, one per sector, one
 * per topic (as the Dutch and English sets of November 2026). Data only: gen.tsx draws them,
 * check-text.ts reads the `shown` strings back out of the PDFs.
 */

const SITE = 'https://vloertaal.nl/';
const pictures = { ...icons, ...words } as Record<string, unknown>;

/** A Dutch word on a topic poster, its meaning in the poster's language, and its picture. */
export interface PosterWord {
  nl: string;
  gloss: string;
  picture: string;
}

export interface Poster {
  lang: LangCode;
  kind: 'general' | 'sector' | 'topic';
  /** The PDF's name: the Dutch set's name, with the language (… - Bouw (AR)). */
  file: string;
  /** For the coach, in Dutch, top right: which poster this is ("Sector Bouw") and its language. */
  label: string;
  language: string;
  /** The QR code's file name in out/qr, and the link it holds. */
  qr: string;
  target: string;
  /** Small over the title ("Learn Dutch"), on sector and topic posters. */
  kicker?: string;
  title: string;
  /** The round picture beside the title (a picture id). */
  hero?: string;
  /** The card: a heading, and units (with their pictures) or words. */
  card: string;
  topics: { label: string; picture: string }[];
  words: PosterWord[];
  /** Every app string on the poster, to read back out of the PDF. */
  shown: string[];
}

/** The general poster's eight topics; a sector poster's six; a topic poster's eight words. */
const GENERAL_TOPICS = ['u.firstday', 'u.time', 'u.help', 'u.pay', 'u.safety', 'u.house', 'u.teamwork', 'u.leave'];
const SECTOR_FILL = ['u.help', 'u.firstday', 'u.time', 'u.pay'];
const SECTOR_TOPICS = 6;
export const TOPICS = ['u.safety', 'u.teamwork', 'u.do', 'u.help', 'u.emergency'];
const WORDS_PER_POSTER = 8;

/** The language's Dutch name ("Arabisch"), from the platform, so nothing is translated here. */
export const dutchName = (lang: LangCode): string => new Intl.DisplayNames('nl', { type: 'language' }).of(lang) ?? lang;

/** The app opens in this language (?taal=), at this unit if one is given (?unit=). */
export function qrTarget(lang: LangCode, unitSlug?: string): string {
  const q = new URLSearchParams();
  if (unitSlug) q.set('unit', unitSlug);
  q.set('taal', lang);
  return `${SITE}?${q.toString()}`;
}

const unitById = (id: string) => {
  const u = units.find((x) => x.id === id);
  if (!u) throw new Error(`posters: no unit ${id}`);
  return u;
};

const unitPicture = (id: string): string => {
  const pic = unitIcons[id];
  if (!pic || !pictures[pic]) throw new Error(`posters: no picture for ${id}`);
  return pic;
};

/** A meaning, short as on the English posters: "to put (something that stands)" → "to put". */
export const shortGloss = (g: string): string => g.split(' (')[0].split(/[,،፣]/)[0].trim();

/** Eight drawn words, taking turns from each lesson, so the whole topic shows. */
function pickWords(unitId: string, t: PosterTexts): PosterWord[] {
  const lists = unitById(unitId)
    .lessons.filter((l) => !l.id.includes('.mix'))
    .map((l) => l.words.filter((w) => pictures[w.id]));
  const out: PosterWord[] = [];
  for (let i = 0; out.length < WORDS_PER_POSTER && lists.some((l) => l.length > i); i++) {
    for (const w of lists.map((l) => l[i])) {
      if (w && out.length < WORDS_PER_POSTER) out.push({ nl: w.nl, gloss: shortGloss(t.gloss(w.id)), picture: w.id });
    }
  }
  return out;
}

const unitTopics = (ids: string[], t: PosterTexts) => ids.map((id) => ({ label: t.gloss(id), picture: unitPicture(id) }));

function general(lang: LangCode, t: PosterTexts, tag: string): Poster {
  const topics = unitTopics(GENERAL_TOPICS, t);
  return {
    lang, kind: 'general', file: `Vloertaal poster - Algemeen (${tag})`, label: 'Algemeen', language: dutchName(lang), qr: `algemeen-${lang}`, target: qrTarget(lang),
    title: t.title, card: t.learn, topics, words: [],
    shown: ['Algemeen', t.title, t.sub, ...t.points, t.scan, t.learn, ...topics.map((x) => x.label)],
  };
}

function sectorPosters(lang: LangCode, t: PosterTexts, tag: string): Poster[] {
  return SECTOR_PAGES.map((sp) => {
    const s = sectors.find((x) => x.id === sp.id);
    if (!s) throw new Error(`posters: no sector ${sp.id}`);
    const topics = unitTopics([...new Set([...s.units, ...s.focus, ...SECTOR_FILL])].slice(0, SECTOR_TOPICS), t);
    const title = t.ui(s.key);
    return {
      lang, kind: 'sector', file: `Vloertaal poster - ${sp.name} (${tag})`, label: `Sector ${sp.name}`, language: dutchName(lang), qr: `${s.id}-${lang}`, target: qrTarget(lang, s.units[0].slice(2)),
      kicker: t.kicker, title, hero: unitPicture(s.units[0]), card: t.learn, topics, words: [],
      shown: [`Sector ${sp.name}`, t.kicker, title, t.sub, ...t.points, t.scan, t.learn, ...topics.map((x) => x.label)],
    };
  });
}

function topicPosters(lang: LangCode, t: PosterTexts, tag: string): Poster[] {
  return TOPICS.map((id) => {
    const slug = id.slice(2);
    const words = pickWords(id, t);
    const title = t.gloss(id);
    return {
      lang, kind: 'topic', file: `Vloertaal poster - Onderwerp ${unitById(id).titleNl} (${tag})`, label: `Onderwerp ${unitById(id).titleNl}`, language: dutchName(lang), qr: `unit-${slug}-${lang}`, target: qrTarget(lang, slug),
      kicker: t.kicker, title, hero: unitPicture(id), card: t.newWords, topics: [], words,
      shown: [`Onderwerp ${unitById(id).titleNl}`, t.kicker, title, t.sub, ...t.points, t.scan, t.newWords, ...words.map((w) => w.gloss)],
    };
  });
}

/** All posters of one language, in the order of the Dutch set. */
export function postersFor(lang: LangCode): Poster[] {
  const t = posterTexts(lang);
  const tag = lang.toUpperCase();
  return [general(lang, t, tag), ...sectorPosters(lang, t, tag), ...topicPosters(lang, t, tag)];
}
