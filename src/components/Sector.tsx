import { useEffect, useRef, useState, type ReactNode } from 'react';
import { isSectorGroupId, LIFE, NOT_SURE, sectorGroupOf, sectorGroups, sectors, type SectorChoice, type SectorGroupId, type SectorId } from '../content/sectors';
import { ui, said } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { Bi } from './Bi';
import {
  BinIcon, CareIcon, CarIcon, CartIcon, CheckIcon, ChevronIcon, ConveyorIcon, CupIcon, DeskBellIcon, ForkliftIcon, HelmetIcon, LoafIcon, PawIcon, QuestionIcon, RattleIcon, ShieldIcon, HouseIcon, SproutIcon, SprayIcon, TentIcon, TreeIcon, WrenchIcon,
} from './Icons';
import { WordPicture } from '../pictures';
import { ChoiceCards, QuestionHead, type ChoiceOption } from './Choice';
import { ChromeHead } from './ChromeBack';
import { ModeSay } from './HelpSay';
import { readAloudNow } from '../lib/readAloud';
import { NlPair } from './NlPair';
import { useFreshCards } from './useFreshScreen';
import { pushSubStep } from '../lib/onbHistory';

const ICONS: Record<SectorChoice, typeof ForkliftIcon> = {
  logistics: ForkliftIcon,
  construction: HelmetIcon,
  production: ConveyorIcon,
  care: CareIcon,
  hospitality: CupIcon,
  cleaning: SprayIcon,
  horticulture: SproutIcon,
  technical: WrenchIcon,
  garage: CarIcon,
  retail: CartIcon,
  green: TreeIcon,
  facility: DeskBellIcon,
  security: ShieldIcon,
  food: LoafIcon,
  waste: BinIcon,
  childcare: RattleIcon,
  animals: PawIcon,
  recreation: TentIcon,
  none: QuestionIcon,
  life: HouseIcon,
};

export function SectorIcon({ id, size = 24 }: { id: SectorChoice; size?: number }) {
  const Icon = ICONS[id];
  return <Icon size={size} />;
}

/** The picture of each sector (the word pictures of its own unit's world). */
export const SECTOR_PICTURES: Record<SectorId, string> = {
  logistics: 'w.heftruck',
  // A yellow hard hat: the scaffold read as warehouse racking at card size.
  construction: 'w.helm',
  production: 'w.lopendeband',
  care: 'w.verpleegkundige',
  hospitality: 'w.pan',
  cleaning: 'w.dweil',
  horticulture: 'w.kas',
  // The drill of "In de werkplaats" (u.tech), and a car in front of a garage (u.garage).
  technical: 'w.boor',
  garage: 'w.garage',
  // The till of "In de winkel" (u.shop).
  retail: 'w.kassa',
  // Groen and Facilitair (23 November 2026): the lawnmower of "Maaien en snoeien" (a placeholder
  // until it is drawn) and the drawn reception desk of an earlier lesson.
  green: 'w.grasmaaier',
  facility: 'w.receptie',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026):
  // placeholders until drawn (the radio, the hair net of an earlier lesson, the wheelie bin and the
  // cuddly toy).
  security: 'w.portofoon',
  food: 'w.haarnetje',
  waste: 'w.kliko',
  childcare: 'w.knuffel',
  // Dieren (4 December 2026): the cow of "Werken met vee".
  animals: 'w.koe',
  // Hotel en recreatie (4 December 2026): the ride of "Recreatie en evenementen".
  recreation: 'w.attractie',
};

const sectorPicture = (id: SectorId, size: number) => <WordPicture id={SECTOR_PICTURES[id]} emoji="" size={size} />;

/**
 * The focus between the two steps: the second step's heading takes it when it opens, and going
 * back puts it on the row of the group that was open (not at the top of the page). A pick on the
 * second step leaves the choice, so there is nothing to go back to.
 */
const back = { group: null as SectorGroupId | null, at: 0, picked: false };
const BACK_MS = 2000;

/**
 * Step 1: one list of one kind of row (the list exception of max 3): the six kinds of work, each
 * shown by its sectors' pictures and leading on (›, mirrored right to left), then "Ik leer voor
 * het dagelijks leven" (the choice 'life' at once) and "Weet ik nog niet" (the choice 'none' at
 * once). Work comes first: the owner wants people to pick a sector (23 December 2026). The row
 * of the current choice is marked.
 */
export function SectorGroupList({ current, lang, onGroup, onNotSure, onLife }: {
  current?: SectorChoice;
  lang?: HelpLanguage;
  onGroup: (g: SectorGroupId) => void;
  onNotSure: () => void;
  /** "Ik leer voor het dagelijks leven": after the kinds of work (left out in the work-rules track). */
  onLife?: () => void;
}) {
  const list = useRef<HTMLUListElement>(null);
  // A double tap on the second step's back arrow must not open a group at once.
  const fresh = useFreshCards('sector-groups');
  useEffect(() => {
    const g = back.group;
    back.group = null;
    if (!g || performance.now() - back.at > BACK_MS) return;
    list.current?.querySelector<HTMLElement>(`[data-group="${g}"]`)?.focus({ preventScroll: true });
  }, []);
  const mine = current === 'none' || current === 'life' ? current : sectorGroupOf(current);
  const row = (id: SectorGroupId | 'none' | 'life', nl: string, text: ReturnType<typeof ui>, pic: ReactNode, onTap: () => void) => {
    const picked = mine === id;
    return (
      <li key={id}>
        <button
          type="button"
          className={`set-row sector-group-row ${picked ? 'picked' : ''}`}
          data-group={id}
          aria-current={picked ? 'true' : undefined}
          onClick={() => { if (!fresh()) onTap(); }}
        >
          <span className="set-row-icon sector-group-pic" aria-hidden>{pic}</span>
          <span className="set-row-names">
            <NlPair className="set-row-help" text={text} nl={nl} nlClass="set-row-nl" />
          </span>
          {id === 'none' || id === 'life'
            ? picked && <CheckIcon size={22} className="set-row-chev" />
            : <ChevronIcon size={22} className="set-row-chev" />}
        </button>
        {/* "Voorlezen": the kind of work can be heard in the help language (beside the row). */}
        <ModeSay text={text.help} lang={lang} />
      </li>
    );
  };
  return (
    <ul ref={list} className="set-rows sector-groups sector-step" aria-label={said(ui('chooseSector', lang))}>
      {sectorGroups.map((g) => row(
        g.id, g.nl, ui(g.key, lang),
        <span className="max3-trio">{g.sectors.map((s) => <span key={s}>{sectorPicture(s, 44)}</span>)}</span>,
        () => onGroup(g.id),
      ))}
      {onLife && row('life', LIFE.nl, ui(LIFE.key, lang), <span className="max3-trio">{['w.familie', 'w.boodschappen', 'w.huisarts'].map((w) => <span key={w}><WordPicture id={w} emoji="" size={44} /></span>)}</span>, onLife)}
      {row('none', NOT_SURE.nl, ui(NOT_SURE.key, lang), <QuestionIcon size={30} />, onNotSure)}
    </ul>
  );
}

/**
 * Step 2's heading: the group's name. It takes the focus when the step opens (a screen reader
 * says which group this is), and going back gives the focus to that group's row.
 */
export function SectorGroupHead({ group, lang, level = 3 }: { group: SectorGroupId; lang?: HelpLanguage; level?: 2 | 3 }) {
  const g = sectorGroups.find((x) => x.id === group)!;
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    return () => {
      back.group = back.picked ? null : group;
      back.at = performance.now();
      back.picked = false;
    };
  }, [group]);
  const H = level === 2 ? 'h2' : 'h3';
  return <H ref={ref} tabIndex={-1} className="max3-crumb sector-group-head"><Bi text={ui(g.key, lang)} /></H>;
}

/** Step 2: the sectors of a group (2 or 3, never more: max 3), each with its picture. */
export function SectorCards({ group, current, lang, onPick }: {
  group: SectorGroupId;
  current?: SectorChoice;
  lang?: HelpLanguage;
  onPick: (s: SectorChoice) => void;
}) {
  const g = sectorGroups.find((x) => x.id === group)!;
  const options: ChoiceOption<SectorChoice>[] = g.sectors.map((id) => {
    const s = sectors.find((x) => x.id === id)!;
    const text = ui(s.key, lang);
    return { id, nl: s.nl, text, picture: sectorPicture(id, 52), extra: readAloudNow() ? <ModeSay text={text.help} lang={lang} /> : undefined };
  });
  const pick = (s: SectorChoice) => {
    // The choice is made: no way back to step 1 to put the focus on.
    back.picked = true;
    onPick(s);
  };
  return <ChoiceCards options={options} current={current ?? null} onPick={pick} label={said(ui(g.key, lang))} className="sector-step sector-step-2" />;
}

/** The group whose second step this history entry is (a reload on the second step stays there). */
function openStep(): SectorGroupId | null {
  const g = (history.state as { sectorStep?: string } | null)?.sectorStep;
  return isSectorGroupId(g) ? g : null;
}

/**
 * First run, after the password (and the gender question): where do you work? In two steps: a
 * list of the kinds of work (and "Weet ik nog niet"), then the sector. The phone's Back button
 * goes from the second step to the first.
 */
export function SectorScreen({ lang, onDone, onBack, initialGroup }: {
  lang?: HelpLanguage;
  onDone: (s: SectorChoice) => void;
  /** The first step's back arrow: to the onboarding page before it (gender question or password). */
  onBack?: () => void;
  /** Open on the second step (screenshots). */
  initialGroup?: SectorGroupId;
}) {
  // After a reload on the second step, the history entry still says which group was open.
  const [group, setGroup] = useState<SectorGroupId | null>(() => initialGroup ?? openStep());
  useEffect(() => {
    if (!group) return;
    const onPop = () => setGroup(null);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [group]);
  const open = (g: SectorGroupId) => {
    pushSubStep({ sectorStep: g });
    setGroup(g);
    window.scrollTo(0, 0);
  };
  const g = group && sectorGroups.find((x) => x.id === group);
  return (
    <div className="screen onboarding sector-screen max3-page" dir={lang?.dir}>
      {g ? (
        <>
          {/* Back to the kind of work (the phone's Back button does the same). */}
          <ChromeHead lang={lang} onBack={() => (history.state?.sectorStep ? history.back() : setGroup(null))} />
          <QuestionHead nl="In welke sector werk je?" text={ui('chooseSector', lang)} say lang={lang} />
          <SectorGroupHead group={g.id} lang={lang} />
          <SectorCards group={g.id} lang={lang} onPick={onDone} />
        </>
      ) : (
        <>
          {onBack && <ChromeHead lang={lang} onBack={onBack} />}
          <QuestionHead nl="In welke sector werk je?" text={ui('chooseSector', lang)} hint={ui('sectorHint', lang)} say auto lang={lang} />
          <SectorGroupList lang={lang} onGroup={open} onNotSure={() => onDone('none')} onLife={lang?.code === 'nl' ? undefined : () => onDone('life')} />
        </>
      )}
    </div>
  );
}
