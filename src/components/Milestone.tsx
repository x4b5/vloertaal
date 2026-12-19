import { KEYS } from '../lib/storageKeys';
import { WordPicture } from '../pictures';
import { stillMotion } from '../lib/calm';
import { useEffect, useState } from 'react';
import { fillCount, ui, uiCount, said, type Bilingual } from '../i18n';
import type { HelpLanguage, UiKey } from '../i18n/types';
import { STREAK_TIERS, dayKey, emptyProgress, workWeek, type WeekDayState } from '../lib/progress';
import { Bi, HelpText } from './Bi';
import { StreakHero } from './Celebrate';
import { Character } from './Characters';
import { StreakFlame } from './StreakArt';
import { CheckIcon, ChevronIcon, CupIcon } from './Icons';
import { KeepFlow } from './Keep';
import { ModeSay } from './HelpSay';
import { NlPair } from './NlPair';
import { MILESTONE_FACTS } from '../content/facts';
import { useTapGuard } from './useFreshScreen';


/** The unit under the streak number: the help language's word ("days"), or the Dutch one
 *  for English only. Never a bare Dutch "DAG" for a learner who can't read it. */
function DaysUnit({ n, lang }: { n: number; lang?: HelpLanguage }) {
  const help = uiCount('daysUnit', n, lang).help;
  if (help && lang) return <HelpText className="streak-unit streak-unit-help" text={help} lang={lang} />;
  return <span className="streak-unit" lang="nl" aria-hidden>{n === 1 ? 'dag' : 'dagen'}</span>;
}

/** Enter continues, as on every other screen in the lesson flow. Not a key still held from the
 *  screen before (a repeat), and not in the first moment (as a tap: useTapGuard). */
function useEnter(onDone: () => void) {
  const ready = useTapGuard();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || !ready.current) return;
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement) && !(e.target instanceof HTMLInputElement)) onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);
}

/** The streak tiers, each with its Dutch stamp and the help-language gloss. */
const TIERS: Record<(typeof STREAK_TIERS)[number], { nl: string; key: UiKey }> = {
  // "dagen" is already on the board: the first tier says "op rij" (in a row).
  3: { nl: '3 op rij', key: 'tier3' },
  7: { nl: '1 week', key: 'tier7' },
  14: { nl: '2 weken', key: 'tier14' },
  30: { nl: '1 maand', key: 'tier30' },
};

/** Monday to Sunday in Dutch: said in each day's spoken label. */
const NL_DAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
/** English initials, for English only and help languages Intl has no weekday names for. */
const EN_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
/** Locales Intl knows the weekday names of (Dari is written with the Afghan Persian names). */
const INTL_LOCALE: Partial<Record<string, string>> = { prs: 'fa-AF' };

/**
 * Weekday letters (Monday first) for help languages a browser may have no weekday names for
 * (Chrome has none for Tigrinya; Dari falls back to the Persian letters it shares).
 */
const FALLBACK_DAYS: Partial<Record<string, string[]>> = {
  // Two letters: one letter would give ሰ three times (Monday, Tuesday, Sunday).
  ti: ['ሰኑ', 'ሰሉ', 'ረቡ', 'ሓሙ', 'ዓር', 'ቀዳ', 'ሰን'],
  prs: ['د', 'س', 'چ', 'پ', 'ج', 'ش', 'ی'],
};

/** Short weekday letters (Monday first) in the help language, or null when there are none. */
export function weekdayLetters(lang?: HelpLanguage): string[] | null {
  if (!lang) return null;
  const fallback = FALLBACK_DAYS[lang.code] ?? null;
  if (typeof Intl === 'undefined') return fallback;
  const locale = INTL_LOCALE[lang.code] ?? lang.code;
  try {
    if (!Intl.DateTimeFormat.supportedLocalesOf([locale]).length) return fallback;
    // 5 January 2026 is a Monday.
    const week = (weekday: 'narrow' | 'short') => {
      const f = new Intl.DateTimeFormat(locale, { weekday });
      return Array.from({ length: 7 }, (_, i) => f.format(new Date(2026, 0, 5 + i)).replace(/\.$/, ''));
    };
    // One letter, unless two days share it (Turkish P S Ç P C C P, Polish, Ukrainian,
    // Bulgarian, Romanian): then the short names ("Pzt", "пн"), so every day can be told apart.
    const narrow = week('narrow');
    if (new Set(narrow).size === 7) return narrow;
    // At most three characters, so they fit the tile ("niedz" → "nie"), as long as they stay apart.
    const short = week('short');
    const cut = short.map((d) => Array.from(d).slice(0, 3).join(''));
    return new Set(cut).size === 7 ? cut : short;
  } catch {
    return fallback;
  }
}

/**
 * The work week: seven tiles, Monday to Sunday (right to left in a right-to-left language).
 * Done days get a yellow check stamp, free days are grey. One row of labels: the weekday
 * initials in the help language (English without one); the Dutch day is in the spoken label.
 */
export function WeekRow({ days, lang }: {
  days: { key: string; state: WeekDayState; today: boolean }[];
  lang?: HelpLanguage;
}) {
  const own = weekdayLetters(lang);
  // A help language with no weekday letters at all (neither the browser's nor our own, see
  // FALLBACK_DAYS): no English letters, but a dot per day, today's ringed. English only keeps
  // the English initials.
  const dots = !own && Boolean(lang);
  const letters = own ?? EN_DAYS;
  const anyRest = days.some((d) => d.state === 'rest');
  return (
    <section className="week" aria-label={`Werkweek · ${said(ui('workWeek', lang))}`}>
      <ol className="week-row" dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
        {days.map((d, i) => (
          <li
            key={d.key}
            className={`week-day week-${d.state} ${d.today ? 'week-today' : ''}`}
            aria-label={`${NL_DAYS[i]}${d.state === 'done' ? ' ✓' : d.state === 'rest' ? ` · ${said(ui('restDay', lang))}` : ''}`}
          >
            <span className="week-tile" aria-hidden>
              {d.state === 'done' && <span className="week-stamp"><CheckIcon size={20} /></span>}
              {d.state === 'rest' && <CupIcon size={20} />}
            </span>
            {dots
              ? <span className="week-dot" aria-hidden />
              : <span className="week-letter" lang={own ? lang?.code : 'en'} aria-hidden>{letters[i]}</span>}
          </li>
        ))}
      </ol>
      {anyRest && (
        <p className="week-legend">
          <span className="week-legend-tile" aria-hidden><CupIcon size={16} /></span>
          <Bi className="week-gloss" text={ui('restDay', lang)} />
        </p>
      )}
    </section>
  );
}

/** The reminder and home-screen cards are offered once, after the first day's milestone. */
const KEEP_OFFERED = KEYS.keepOffered;
export function keepOffered(): boolean {
  try { return localStorage.getItem(KEEP_OFFERED) === '1'; } catch { return false; }
}
function markKeepOffered() {
  try { localStorage.setItem(KEEP_OFFERED, '1'); } catch { /* private mode: offered again next time */ }
}

/** The bilingual Continue at the foot of these screens (it points left in right-to-left text). */
function ContinueButton({ lang, onClick }: { lang?: HelpLanguage; onClick: () => void }) {
  // Shown at once, but a tap meant for the screen before is ignored for a moment.
  const ready = useTapGuard();
  return (
    <footer className="player-foot milestone-foot">
      <div className="foot-inner">
        <div className="foot-actions">
          <button type="button" className="btn btn-go btn-primary" onClick={() => { if (ready.current) onClick(); }} dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
            <Bi className="btn-label" text={ui('continue', lang)} />
            <span className="btn-block" aria-hidden><ChevronIcon size={26} /></span>
          </button>
        </div>
      </div>
    </footer>
  );
}

/**
 * With the first day's milestone, once (or, for a learner who tried lesson 1.1 before the code,
 * after the first lesson finished with the code: App.tsx): the reminder and the home-screen offer, a few small
 * pages with at most 3 choices each (KeepFlow in Keep.tsx; both also in Settings). `head`: above
 * the question, in Bram's place (the first day's streak, FirstDayHead).
 */
export function KeepScreen({ lang, onDone, head }: { lang?: HelpLanguage; onDone: () => void; head?: React.ReactNode }) {
  useEffect(() => { markKeepOffered(); window.scrollTo(0, 0); }, []);
  return <KeepFlow lang={lang} onDone={onDone} head={head} />;
}

/**
 * The first day's streak as the head of the reminder's question: the board with the flame and
 * "1 dag" and "Je reeks is begonnen!", without the podium and the week (one stamped day says
 * little). After the first lesson the milestone and the reminder were two screens before the home;
 * now they are one (verbeterplan fase 2, 4 November 2026): "Come back tomorrow" and "Remind you
 * every day?" belong together.
 */
export function FirstDayHead({ lang }: { lang?: HelpLanguage }) {
  return (
    <div className="keep-streak">
      <div className="streak-count streak-lit keep-streak-count" role="img" aria-label={`1 ${said(uiCount('dayStreak', 1, lang))}`}>
        <span className="streak-flame-wrap"><StreakFlame size={60} /></span>
        <span className="streak-num" aria-hidden>1</span>
        <span className="streak-unit-col"><DaysUnit n={1} lang={lang} /></span>
      </div>
      <p className="streak-line keep-streak-line"><Bi text={ui('streakStarted', lang)} /></p>
    </div>
  );
}

/**
 * Day-streak milestone ("Mijlpaal"), shown after the lesson-complete screen on the first
 * lesson of a day: the worker on a podium, the flame with the new streak (a tier stamp at 3, 7,
 * 14 and 30 days), one sentence in the help language, the work week and the record.
 * On the very first day (once): the streak and the reminder's question in one screen (KeepScreen
 * with FirstDayHead), then its later pages (a time, the home screen), then on.
 */
export function Milestone({ streak, lang, onDone, days, best, freezes = 0, keep = true }: {
  streak: number;
  lang?: HelpLanguage;
  onDone: () => void;
  /** The work week (from workWeek); when absent, the streak's days back from today. */
  days?: { key: string; state: WeekDayState; today: boolean }[];
  /** The record (best streak); shown once it is above 1. */
  best?: number;
  /** Free days in hand. */
  freezes?: number;
  /** Offer the reminder and home-screen cards on day 1 (once, with the streak on one screen). */
  keep?: boolean;
}) {
  const [offer] = useState(() => keep && streak === 1 && !keepOffered());
  const still = stillMotion();
  // The number ticks up from yesterday's count, like a counter flipping over; on the first
  // day it shows 1 from the start (never "0"), and only the flame lights up.
  const [shown, setShown] = useState(still || streak <= 1 ? streak : streak - 1);
  const [lit, setLit] = useState(still);
  useEffect(() => {
    if (still) { setShown(streak); setLit(true); return; }
    const t = window.setTimeout(() => { setShown(streak); setLit(true); }, 600);
    return () => window.clearTimeout(t);
  }, [streak, still]);
  // With the reminder's question its own buttons answer (Enter does not skip it).
  useEnter(offer ? noop : onDone);

  // Counted strings take the help language's plural form (Polish 2 dni, 5 dni; Arabic يومان، أيام، يوماً).
  // The number stands big above the line, so the line says only the cheer ("Ga zo door.").
  const line = streak > 1 ? withoutCount(fillCount('streakGrew', streak, lang)) : ui('streakStarted', lang);
  const label = uiCount('dayStreak', streak, lang);
  const tier = (STREAK_TIERS as readonly number[]).includes(streak) ? TIERS[streak as keyof typeof TIERS] : null;
  // Without the real week (dev screenshots), the streak's days are counted back from today.
  const week = days ?? workWeek({ ...emptyProgress, streak, lastDay: dayKey(new Date()) }, new Date());
  const record = Math.max(best ?? 0, streak);
  // The record only when it says something new: never the same number as the streak above it.
  const showRecord = record > 1 && record > streak;

  if (offer) return <KeepScreen lang={lang} onDone={onDone} head={<FirstDayHead lang={lang} />} />;
  return (
    <div className="player milestone-screen">
      <div className="player-body milestone">
        <StreakHero lit={lit} />
        <div className={`streak-count ${lit ? 'streak-lit' : ''}`} role="img" aria-label={`${streak} ${said(label)}${tier ? ` · ${said(ui(tier.key, lang))}` : ''}`}>
          <span className="streak-flame-wrap">
            <StreakFlame />
          </span>
          <span key={`${shown}-${lit}`} className={`streak-num ${lit ? 'streak-num-new' : ''}`} aria-hidden>
            {shown}
          </span>
          {/* The tier stamp sits inside the board, over the unit: never over its edge. */}
          <span className="streak-unit-col">
            {tier && (
              <span className="tier-stamp" lang="nl" aria-hidden>
                <span className="tier-stamp-word">{tier.nl}</span>
                {/* The stamp in the help language too (English without one). */}
                <TierSub text={ui(tier.key, lang)} lang={lang} />
              </span>
            )}
            <DaysUnit n={streak} lang={lang} />
          </span>
        </div>
        <h1 className="streak-line">
          <Bi text={line} />
        </h1>
        <WeekRow days={week} lang={lang} />
        {(showRecord || freezes > 0) && (
          <div className="streak-facts">
            {/* The record and free days: a small icon tag, the help language large. */}
            {showRecord && (
              <p className="streak-fact">
                <span className="fact-tag" lang="nl" aria-hidden><TrophyGlyph /> {record}</span>
                <Bi className="fact-gloss" text={fillCount('recordN', record, lang)} />
              </p>
            )}
            {freezes > 0 && (
              <p className="streak-fact">
                <span className="fact-tag fact-free" aria-hidden>
                  {Array.from({ length: freezes }, (_, i) => <CupIcon key={i} size={18} />)}
                </span>
                <Bi className="fact-gloss" text={fillCount('freeDaysN', freezes, lang)} />
              </p>
            )}
          </div>
        )}
        <MilestoneFact streak={streak} lang={lang} />
      </div>
      <ContinueButton lang={lang} onClick={onDone} />
    </div>
  );
}

const noop = () => {};

/**
 * "7 dagen op rij! Ga zo door." → "Ga zo door.": the streak's number stands big above the line,
 * with its days, so the line does not say it again (feedback of the maker, 2 November 2026: say
 * it once). Every language's line is the count, "!", then the cheer (tests/streakLine.test.ts).
 */
export function withoutCount(t: Bilingual): Bilingual {
  const cut = (s: string | undefined) => (s && /!\s*\S/.test(s) ? s.replace(/^[^!]*!\s*/, '') : s);
  return { ...t, en: cut(t.en) ?? t.en, help: cut(t.help), nl: cut(t.nl) };
}

/**
 * "Wist je dat?" (src/content/facts.ts): one calm fact on the milestones 3, 7, 14 and 30, in the
 * help language. Text only: nothing to tap. Not in the work-rules track (its learners already
 * speak Dutch: the facts are about learning it).
 */
function MilestoneFact({ streak, lang }: { streak: number; lang?: HelpLanguage }) {
  const key = MILESTONE_FACTS[streak];
  if (!key || lang?.code === 'nl') return null;
  return (
    <aside className="milestone-fact">
      <p className="milestone-fact-title">
        <span aria-hidden><WordPicture id="" emoji="💡" size={22} /></span>
        <NlPair nlFirst nl="Wist je dat?" nlClass="milestone-fact-nl" className="milestone-fact-help" text={ui('factTitle', lang)} />
      </p>
      <Bi className="milestone-fact-text" text={ui(key, lang)} />
    </aside>
  );
}

/** The tier stamp's line in the help language, under the Dutch (English without one). */
function TierSub({ text, lang }: { text: ReturnType<typeof ui>; lang?: HelpLanguage }) {
  // The work-rules track: the Dutch stamp says it already.
  if (lang?.code === 'nl') return null;
  if (text.help && lang) return <HelpText className="tier-stamp-sub" text={text.help} lang={lang} />;
  return <span className="tier-stamp-sub" lang="en">{text.en}</span>;
}

/** A small cup-shaped trophy for the record. */
function TrophyGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
      <path d="M7 4h10v5a5 5 0 0 1-10 0z M7 6H4.5a2.5 2.5 0 0 0 2.6 4.2 M17 6h2.5a2.5 2.5 0 0 1-2.6 4.2 M12 14v3.5 M8.5 20h7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Back after a real break (lib/progress.ts stoppedToTell: the streak stopped, and not with 3 times
 * a week). Shown once, calmly, on the next open. Since the UX round of 19 December 2026 a welcome,
 * not a loss (principles 5 and 6: "laten merken dat het blijft", "een gemiste dag is geen ramp"):
 * Bram waving, "Welkom terug!", "Fijn dat je er weer bent. Wat je geleerd hebt, ben je niet
 * kwijt.", what is learned so far (`words`, none: left out) and the record. The streak that
 * stopped is not shown. No confetti and no red. In "Voorlezen" the welcome is said by itself.
 */
export function StreakStopped({ best, words, lang, onDone }: {
  /** The streak that stopped (kept for the caller; not shown any more). */
  streak: number;
  best: number;
  /** Words (rules in Werkregels) learned so far: src/content/courses.ts learnedItems. */
  words?: number;
  lang?: HelpLanguage;
  onDone: () => void;
}) {
  useEnter(onDone);
  const title = ui('welcomeBack', lang);
  const line = ui('welcomeBackLine', lang);
  return (
    <div className="player milestone-screen streak-stopped welcome-back">
      <div className="player-body milestone">
        <div className="stopped-hero" aria-hidden>
          {/* Bram waves (welcome back), no thumb up: rude in some countries (30 October 2026). */}
          <Character who="bram" mood="wave" size={170} />
        </div>
        <h1 className="streak-line welcome-title">
          {lang?.code !== 'nl' && <span className="sr-only" lang="nl">Welkom terug! </span>}
          <Bi text={title} />
        </h1>
        <p className="welcome-line">
          <NlPair nlFirst nl="Fijn dat je er weer bent. Wat je geleerd hebt, ben je niet kwijt." nlClass="welcome-line-nl" text={line} />
        </p>
        <ModeSay text={[title.help, line.help].filter(Boolean).join(' ')} lang={lang} auto wrap="say-title" />
        <div className="streak-facts">
          {words ? (
            <p className="streak-fact">
              <span className="fact-tag" lang="nl" aria-hidden><CheckIcon size={16} /> {words}</span>
              <Bi className="fact-gloss" text={fillCount('wordsLearnedN', words, lang)} />
            </p>
          ) : null}
          <p className="streak-fact">
            <span className="fact-tag" lang="nl" aria-hidden><TrophyGlyph /> {best}</span>
            <Bi className="fact-gloss" text={fillCount('recordN', best, lang)} />
          </p>
        </div>
      </div>
      <ContinueButton lang={lang} onClick={onDone} />
    </div>
  );
}
