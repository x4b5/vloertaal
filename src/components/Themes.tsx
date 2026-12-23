import { WordPicture } from '../pictures';
import { gloss, said, ui, uiCount, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import type { SectorBlock, Theme, ThemeGroup } from '../content/themes';
import { sectors, type SectorGroup, type SectorId } from '../content/sectors';
import { SECTOR_PICTURES } from './Sector';
import type { Unit } from '../content/types';
import { unitDone } from '../lib/certificate';
import { dutchUi } from '../lib/track';
import { CheckIcon, ChevronDownIcon } from './Icons';
import { NlPair } from './NlPair';
import { HelpText } from './Bi';
import { BeNote } from './BeNote';
import { lifeThemeHere } from '../content/taalBe';
import { learnerCountry } from '../content/country';

/**
 * Theme headers ("hoofdstukken", src/content/themes.ts): a plain, non-tappable row above a
 * theme's topics in a list (All topics, the certificates, the coaches page), and the small label
 * on the home's current block. Never a button: the lists keep one kind of tappable row.
 */

/** A theme's name: the help language (English only: the English); the work-rules track: the Dutch. */
export function themeText(theme: Theme, lang?: HelpLanguage): Bilingual {
  // "Leven in België" in Belgium (docs/taal-belgie.md). The work-rules track kept "Leven in
  // Nederland" until 19 December 2026, over a list with "Meedoen in België" (the fresh-eyes round).
  if (theme.id === 'theme.life' && dutchUi(lang) && learnerCountry() === 'be') return { en: BE_LIFE.titleNl, lang };
  if (theme.id === 'theme.life' && !dutchUi(lang) && lifeThemeHere() === 'be') return gloss('be.theme.life', BE_LIFE.title, lang);
  return dutchUi(lang) ? { en: theme.titleNl, lang } : gloss(theme.id, theme.title, lang);
}

/** The theme "Leven in Nederland" in the Belgian language course. */
export const BE_LIFE = { title: 'Life in Belgium', titleNl: 'Leven in België' } as const;

/** A theme's Dutch name, as the learner's course has it ("Leven in België" in Belgium). */
export function themeNl(theme: Theme, lang?: HelpLanguage): string {
  return theme.id === 'theme.life' && !dutchUi(lang) && lifeThemeHere() === 'be' ? BE_LIFE.titleNl : theme.titleNl;
}

/** A sector's Dutch name and its help-language name. */
export function sectorNames(id: SectorId, lang?: HelpLanguage): { nl: string; text: Bilingual } {
  const s = sectors.find((x) => x.id === id)!;
  return { nl: s.nl, text: dutchUi(lang) ? { en: s.nl, lang } : ui(s.key, lang) };
}

/** A group's Dutch name and its help-language name ("Andere sectoren" for the other sectors;
 *  "Jouw sector · Bouw" for the learner's own sector). */
function groupNames(group: ThemeGroup, lang?: HelpLanguage): { nl: string; text: Bilingual } {
  if (!group.theme) return { nl: 'Andere sectoren', text: ui('otherSectors', lang) };
  const nl = themeNl(group.theme, lang);
  const text = themeText(group.theme, lang);
  if (!group.sector) return { nl, text };
  const s = sectorNames(group.sector, lang);
  // Both halves in the help language, or both in English (never half and half).
  const help = text.help && s.text.help ? `${text.help} · ${s.text.help}` : undefined;
  const en = dutchUi(lang) ? `${text.en} · ${s.nl}` : `${text.en} · ${s.text.en}`;
  return { nl: `${nl} · ${s.nl}`, text: { en, help, lang: text.lang ?? lang } };
}

/** How many of these topics are finished. */
export function groupDone(units: readonly Unit[], completed: Record<string, unknown>): number {
  return units.filter((u) => unitDone(u, completed)).length;
}

/**
 * The header row of a group, as an <li> of the list it heads (so the list stays one list with
 * one kind of tappable row). `completed`: a calm ✓ once every topic of the group is finished
 * (nothing before that: the rows under it show their own progress); the count ("3 / 5
 * topics") is for screen readers only. `counted`: the topics that count (default: all of the
 * group; see countedUnits in src/content/themes.ts).
 */
export function ThemeHeadRow({ group, lang, completed, counted = group.units, dutchOnly = false }: {
  group: ThemeGroup;
  lang?: HelpLanguage;
  completed?: Record<string, unknown>;
  counted?: readonly Unit[];
  /** A Dutch-only page (the coaches page): the Dutch name only. */
  dutchOnly?: boolean;
}) {
  const { nl, text } = groupNames(group, lang);
  const of = counted.length;
  const n = completed ? groupDone(counted, completed) : 0;
  const done = Boolean(completed) && of > 0 && n === of;
  const word = uiCount('topicsUnit', of, lang);
  const rtl = !dutchOnly && lang?.dir === 'rtl';
  const spoken = `${dutchOnly || dutchUi(lang) ? nl : `${said(text)} · ${nl}`}${completed && of ? ` · ${n} / ${of} ${dutchOnly ? '' : said(word)}`.trimEnd() : ''}`;
  return (
    <li className={`theme-head ${done ? 'theme-head-done' : ''}`} data-theme={group.key}>
      <h2 className="theme-title" aria-label={spoken} dir={rtl ? 'rtl' : undefined}>
        {group.theme && <span className="theme-emoji" aria-hidden><WordPicture id="" emoji={group.theme.emoji} size={28} /></span>}
        <span className="theme-names" aria-hidden>
          {dutchOnly ? <span className="theme-nl-only" lang="nl">{nl}</span> : <NlPair nlFirst nl={nl} nlClass="theme-nl" dir={rtl ? 'ltr' : undefined} className="theme-help" text={text} />}
        </span>
        {done && <span className="theme-check" aria-hidden><CheckIcon size={16} /></span>}
      </h2>
      {/* In Belgium with the Belgian course off: "Leven in Nederland" says it is about the Netherlands. */}
      {group.key === 'theme.life' && !dutchOnly && !dutchUi(lang) && lifeThemeHere() === 'nl-marked' && <BeNote lang={lang} className="theme-be-note" />}
    </li>
  );
}


/**
 * One sector inside "Andere sectoren" (or inside "Jouw sector" with no sector chosen): a row that
 * opens and closes that sector's topics (the owner's choice, 6 December 2026: each sector a theme
 * of its own, closed until tapped, so the list is 18 short rows instead of 37 cards). Its picture
 * is the sector's own (as on "Kies je sector"), its names Dutch and help language, then how many
 * topics, and a calm check once all of them are finished.
 */
export function SectorBlockRow({ block, lang, completed, open, onToggle }: {
  block: SectorBlock;
  lang?: HelpLanguage;
  completed: Record<string, unknown>;
  open: boolean;
  onToggle: () => void;
}) {
  const { nl, text } = sectorNames(block.sector, lang);
  const of = block.units.length;
  const n = groupDone(block.units, completed);
  const done = of > 0 && n === of;
  const word = uiCount('topicsUnit', of, lang);
  const rtl = lang?.dir === 'rtl';
  const spoken = `${dutchUi(lang) ? nl : `${said(text)} · ${nl}`} · ${n} / ${of} ${said(word)}`;
  return (
    <li className={`sector-block ${open ? 'is-open' : ''}`} data-sector={block.sector}>
      <button type="button" className={`sector-row ${done ? 'sector-row-done' : ''}`} aria-expanded={open} aria-controls={`sector-${block.sector}`} aria-label={spoken} onClick={onToggle}>
        <WordPicture className="sector-pic" id={SECTOR_PICTURES[block.sector]} emoji="" size={36} />
        <span className="sector-names" dir={rtl ? 'rtl' : undefined} aria-hidden>
          {/* The work-rules track (all Dutch): the Dutch name alone, as big as in the language course. */}
          {dutchUi(lang) ? <span className="sector-nl" lang="nl">{nl}</span> : <NlPair nlFirst nl={nl} nlClass="sector-nl" dir={rtl ? 'ltr' : undefined} className="sector-help" text={text} />}
          <span className="rb-count sector-count">
            <b className="rb-count-n" dir="ltr">{n > 0 ? `${n} / ${of}` : of}</b>
            {word.help && lang ? <HelpText className="rb-count-word" text={word.help} lang={lang} /> : <span className="rb-count-word" lang="en">{word.en}</span>}
          </span>
        </span>
        <span className="sector-end" aria-hidden>
          {done && <span className="theme-check"><CheckIcon size={14} /></span>}
          <ChevronDownIcon size={20} className="sector-chev" />
        </span>
      </button>
    </li>
  );
}

/**
 * A kind of work ("soort werk") above its sectors: the six kinds of work of "In welke sector werk je?"
 * ("Bouw en techniek" above Bouw, Techniek and Garage; the owner's choice and name, 6 December
 * 2026). A plain header like a theme's, never a button: it costs no tap, it only shows which
 * sectors belong together.
 */
export function WorkKindHeadRow({ kind, lang }: { kind: SectorGroup; lang?: HelpLanguage }) {
  const text = ui(kind.key, lang);
  const rtl = lang?.dir === 'rtl';
  return (
    <li className="work-kind-head" data-kind={kind.id}>
      <h3 className="work-kind-title" aria-label={dutchUi(lang) ? kind.nl : `${said(text)} · ${kind.nl}`} dir={rtl ? 'rtl' : undefined}>
        <span className="work-kind-names" aria-hidden>
          {dutchUi(lang) ? <span className="work-kind-nl" lang="nl">{kind.nl}</span> : <NlPair nlFirst nl={kind.nl} nlClass="work-kind-nl" dir={rtl ? 'ltr' : undefined} className="work-kind-help" text={text} />}
        </span>
      </h3>
    </li>
  );
}
