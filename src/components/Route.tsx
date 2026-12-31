import { ThemeScene } from './ThemeScene';
import { Fragment, useEffect, useRef, useState } from 'react';
import { stillMotion } from '../lib/calm';
import { BeNote } from './BeNote';
import { COMMUNICATION_LESSONS } from '../content/communication';
import { lessonNlOnly, unitNlOnly } from '../content/taalBe';
import { Character } from './Characters';
import { unitIcon } from '../content/unitIcons';
import { coursePlan, sectorGroupOf, sectorGroups, unitSector, type SectorId } from '../content/sectors';
import type { Unit } from '../content/types';
import { fillCount, gloss, said, saidLang, ui, uiCount, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { type Access, lessonAllowed, unitAllowed } from '../lib/access';
import { hasCertificate, hasCheck, lessonViaCheck, unitDone, unitEarned } from '../lib/certificate';
import { checkOffered } from '../lib/instapCheck';
import { isUnlocked } from '../lib/exercises';
import type { DailyCard } from '../lib/spaced';
import type { Progress } from '../lib/progress';
import { blockDoneCount, blockNext, blockPlayable, currentBlock, homeLessonState, homeSuggestions, ownWorkEarly, routeOrder } from '../lib/route';
import { loadSaves } from '../lib/resume';
import { lessonIcon } from '../lib/lessonIcon';
import { WordPicture } from '../pictures';
import { Bi, HelpText } from './Bi';
import { CertBadge } from './CertBadge';
import { CheckIcon, ChevronIcon, CrownIcon, EarIcon, HourglassIcon, LockIcon, SearchIcon } from './Icons';
import { useScenesAfter } from './useScenes';
import { ChromeBack } from './ChromeBack';
import { NlPair } from './NlPair';
import { dutchUi, trackOf } from '../lib/track';
import { learnsDutch } from '../lib/learner';
import { RestartButton, ResumeChip, resumeLabel } from './Resume';
import { DailyReview } from './Screens';
import { lessonPace, reviewFirst } from '../lib/pace';
import { lessonMinutes } from '../lib/lessonTime';
import { speakingOn } from '../lib/speaking';
import { countedUnits, planGroups, type ThemeGroup } from '../content/themes';
import { WorkKindHeadRow, SectorBlockRow, ThemeHeadRow } from './Themes';
import { loadTopicsOrder, saveTopicsOrder, type TopicsOrder } from '../lib/topicsOrder';
import { SEARCH_MIN, searchKey, searchTopics } from '../lib/topicSearch';
import { FoundWords } from '../lazyScreens';

/**
 * The home ("Route"): at most 3 things to tap (src/lib/route.ts).
 *  - Working in a block: [Start] on its next lesson and [Other topic], plus [Herhaal vandaag]
 *    when words are due. Done lessons are a calm tick, not a button (practising again lives in
 *    "Herhaal vandaag" and All topics).
 *    The titles of the other lessons fold out under the card (`.rb-more`): closed it is one quiet
 *    row, left out of the three (the owner chose the sketch with it, 24 December 2026).
 *  - A lesson stopped halfway: [Continue] [Start again] [Other topic]. With words due as well:
 *    [Herhaal vandaag] [Continue] [Other topic], and "Start again" moves to the topic page (Other
 *    topic > the topic), so spaced repetition never waits for a half-done lesson.
 *  - The block finished: 2 suggested next blocks and [Other topic]; with words due, only the
 *    recommended one, [Herhaal vandaag] and [Other topic].
 * Tapping a suggestion makes it the current block and shows it with its Start button, so the
 * learner first sees what the topic is before a lesson begins. "Other topic" opens All topics: a
 * list of every topic, each leading to its topic page (lessons, certificate).
 *
 * Review first (src/lib/pace.ts reviewFirst): today's review done and many words still due, then
 * "Extra ronde" is the first, yellow card and the next lesson the second (a calm card, still with
 * Start: it never locks).
 *
 * Under the lesson, small `lines` (one tap each: "Gelukt?", "Wat ken je al?", in the work-rules
 * track "Over deze regels") fill what is left of the three, most important first; one that does
 * not fit waits for a home with room. They never take the lesson's place: the yellow card is the
 * next step on the path (verbeterplan fase 2, 4 November 2026).
 */

/** How much of the current lesson's card (one button) must be above the bottom bar on opening, in px. */
const CARD_IN_SIGHT = 88;
export function Route({ progress, lang, access = 'full', daily, onDaily, onStart, onRestart, onPick, onAll, onUpgrade, arrived, onArrived, focusUnit, onFocused, lockedLink, note, lines, unlocked = false, offer, offerWaits = false }: {
  progress: Progress;
  /** The home's one question of the day (src/components/HomeOffer.tsx), as a line under the lesson.
   *  Unlike `lines` it always shows: with no room left it takes the place of "Other topic" (unless
   *  `offerWaits`). */
  offer?: React.ReactNode;
  /** With no room left this question waits for a home with room (the review done), so "Other topic"
   *  stays: every question but a notice and a warning about lost progress. */
  offerWaits?: boolean;
  /** Small things to tap under the lesson, most important first, each one of the three; only those
   *  that fit show. */
  lines?: { id: string; node: React.ReactNode }[];
  /** A calm line above "Other topic", nothing to tap (the work-rules track: no Dutch voice on this phone). */
  note?: React.ReactNode;
  /** The full version was unlocked a moment ago: a short line says the code was right. */
  unlocked?: boolean;
  lang?: HelpLanguage;
  access?: Access;
  /** "Herhaal vandaag": shown here only when words are due. */
  daily?: DailyCard | null;
  onDaily?: () => void;
  onStart: (lessonId: string, review: boolean) => void;
  /** "Start again": the lesson stopped halfway, from the top (its saved place is thrown away). */
  onRestart?: (lessonId: string) => void;
  /** Makes this unit the current block (stored in progress.currentUnit). */
  onPick: (unitId: string) => void;
  /** "Other topic": opens All topics. */
  onAll: () => void;
  /** Opens the unlock card (preview). */
  onUpgrade?: () => void;
  /** Back from a finished lesson: the next lesson (or the choice) in view, stamp the done one. */
  arrived?: string | null;
  onArrived?: () => void;
  /** A coach link to a topic outside the preview: the home stays on its block (1.1) and offers
   *  that topic's unlock below it (when there is room for a third thing to tap). */
  lockedLink?: string | null;
  /** From a coach link: the block to mark for a moment (App made it the current block). */
  focusUnit?: string | null;
  onFocused?: () => void;
}) {
  const { sector, completed, region } = progress;
  const track = trackOf(progress);
  const dutch = dutchUi(lang);
  const rtl = lang?.dir === 'rtl';
  const block = currentBlock(progress, undefined, access);
  const [marked, setMarked] = useState<string | null>(focusUnit ?? null);
  // The lesson just finished: kept for this visit, for its one-time stamp.
  const [justDone] = useState<string | null>(arrived ?? null);
  const [saves] = useState(() => loadSaves());
  // The block's next lesson, when it was stopped halfway: Continue and Start again.
  const resumeId = block?.lessons.find((l) => homeLessonState(block, l.id, completed, access) === 'now' && saves[l.id]?.review === false)?.id;
  // "Herhaal vandaag" counts as one of the three: next to Continue it takes the place of Start
  // again (that one is then on the topic page), and next to only the recommended topic when the
  // block is finished.
  const dailyDue = daily?.state === 'due';
  // Today's review done with words still waiting: a small card with "Extra ronde" (only then: a
  // home with nothing to do there shows no card).
  const dailyExtra = daily?.state === 'done' && daily.extra > 0;
  // Either card is one of the three (as above).
  const dailyShown = dailyDue || dailyExtra;
  // Many words still due after today's review: "Extra ronde" first (yellow), the lesson second.
  const first = dailyExtra && reviewFirst(daily, track) && Boolean(onDaily);
  const choices = block ? [] : homeSuggestions(sector, completed, track, region).slice(0, dailyShown ? 1 : 2);
  const ref = useRef<HTMLDivElement>(null);
  const order = routeOrder(sector, track, region);
  const unitIndex = (unit: Unit) => order.findIndex((u) => u.id === unit.id);

  // After a lesson or a coach link: the next step in view (the next lesson or the choice),
  // between the sticky top bar and the bottom bar.
  useEffect(() => {
    if (!focusUnit && !arrived) return;
    const still = stillMotion();
    const t = window.setTimeout(() => {
      const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
      const foot = document.querySelector('.bottom-nav')?.getBoundingClientRect().top ?? window.innerHeight;
      const target = ref.current?.querySelector<HTMLElement>(block ? '.bay-now' : '.rb-choose') ?? null;
      if (target) {
        const r = target.getBoundingClientRect();
        // Fully in view already: nothing moves. Otherwise its top just under the top bar.
        if (r.top < top + 4 || r.bottom > foot - 8) {
          window.scrollBy({ top: r.top - top - 12, behavior: still ? 'auto' : 'smooth' });
        }
      }
      if (focusUnit) onFocused?.();
      else onArrived?.();
    }, 80);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusUnit, arrived]);
  // Opening the app: the current lesson's card (its Start or Continue) above the bottom bar. On a
  // small phone with the largest text it began under the bar, and no button was in sight (the
  // fresh-eyes round, 19 December 2026). Only from the top of the page, and without motion.
  useEffect(() => {
    if (focusUnit || arrived) return;
    const t = window.setTimeout(() => {
      if (window.scrollY > 0) return;
      const top = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
      const foot = document.querySelector('.bottom-nav')?.getBoundingClientRect().top ?? window.innerHeight;
      const target = ref.current?.querySelector<HTMLElement>(block ? '.bay-now .bay-card' : '.rb-choose') ?? null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      // The whole card is the button: enough of it in sight is enough (the UX round, 19 December
      // 2026: on a 320 px phone the scroll took the level and the day's goal half out of view).
      if (r.bottom <= foot - 8 || r.top + CARD_IN_SIGHT <= foot - 8) return;
      // Its bottom just above the bar, but never its top under the top bar.
      const by = Math.min(r.bottom - foot + 12, r.top - top - 12);
      if (by > 0) window.scrollBy({ top: by, behavior: 'auto' });
    }, 80);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!marked) return;
    const off = window.setTimeout(() => setMarked(null), 4000);
    return () => window.clearTimeout(off);
  }, [marked]);

  // A coach link to a locked topic (preview): its unlock card, only as a third thing to tap.
  const linked = lockedLink && !unitAllowed(lockedLink, access) ? order.find((u) => u.id === lockedLink) : undefined;
  const restartShown = Boolean(resumeId && onRestart && !dailyShown);
  const taps = (dailyShown ? 1 : 0) + (block ? 1 + (restartShown ? 1 : 0) + (blockPlayable(block, completed, access) ? 0 : 1) : choices.length) + 1;
  // What is left of the three: the coach's locked topic first (this visit only), then the lines.
  // The learner's own work, early (after two lessons of the first topic): before the other lines.
  const ownWork = ownWorkEarly(progress, block);
  const ownShown = ownWork && blockPlayable(ownWork, completed, access) ? ownWork : undefined;
  const offerFits = taps < 3;
  const extras = [
    ...(offer && offerFits ? [{ id: 'offer', node: offer }] : []),
    ...(linked ? [{ id: 'linked', node: <LinkedLocked unit={linked} lang={lang} onUpgrade={onUpgrade} /> }] : []),
    ...(lines ?? []),
  ].slice(0, Math.max(0, 3 - taps));

  const pick = (unit: Unit) => {
    if (!blockPlayable(unit, completed, access)) { onUpgrade?.(); return; }
    onPick(unit.id);
    window.scrollTo({ top: 0 });
  };

  /**
   * The block's lessons (the owner, 24 December 2026: "too busy"): only the next one in sight, the
   * big yellow card. "6 lessons" under it folds out every lesson with its title, as calm rows, in
   * the colours of the bar above: green done, yellow now, grey later.
   */
  const lessons = (unit: Unit) => {
    const u = unitIndex(unit);
    const rows = unit.lessons.map((lesson, i) => ({ lesson, n: i + 1, state: homeLessonState(unit, lesson.id, completed, access), title: gloss(lesson.titleId ?? lesson.id, lesson.title, lang) }));
    const now = rows.find((r) => r.state === 'now');
    const card = now && (() => {
      const { lesson, n, title } = now;
      const icon = lessonIcon(lesson);
      const saved = saves[lesson.id]?.review === false ? saves[lesson.id] : undefined;
      return (
        <div className={`bay-now ${saved ? 'bay-saved' : ''} ${justDone ? 'bay-pop' : ''} ${first ? '' : 'bay-with-char'}`}>
          <button
            type="button"
            className="bay-card"
            onClick={() => onStart(lesson.id, false)}
            aria-label={`${u + 1}.${n} ${said(title)} · ${saved ? resumeLabel(saved, lang) : said(ui('start', lang))}`}
          >
            {icon && <WordPicture className="bay-pic" id={icon.id} emoji={icon.emoji} size={48} />}
            <span className="bay-text" dir={rtl ? 'rtl' : undefined}>
              <span className="bay-head">
                {rows.length > 1 && <span className="bay-n" aria-hidden>{n}</span>}
                <Bi className="bay-title" text={title} />
              </span>
              {/* About how long it takes ("± 6 min", src/lib/lessonTime.ts; the owner's request,
                  5 November 2026): not for a lesson stopped halfway (its chip says what is left),
                  and not in the compact block under "Herhaal vandaag". */}
              {!saved && !first && !dailyDue && (
                <Bi className="bay-goal bay-time" text={fillCount('nextMinutesN', lessonMinutes(lesson, { quiet: Boolean(progress.quiet), sector, speak: learnsDutch(progress) && speakingOn(), ...(learnsDutch(progress) ? lessonPace(progress) : {}) }), lang)} />
              )}
              {/* In Belgium: a Dutch lesson that differs there (docs/taal-belgie.md). */}
              {lessonNlOnly(lesson.id) && <BeNote lang={lang} inline className="bay-goal bay-note" />}
              {saved ? <ResumeChip save={saved} lang={lang} count={false} /> : (
                <span className="bay-start">
                  <Bi className="bay-start-label" text={ui('start', lang)} />
                  <ChevronIcon size={22} />
                </span>
              )}
            </span>
            {/* Bram stands by the yellow card only (not by a lesson that comes second). */}
            {!first && <span className="bay-char" aria-hidden><Character who="bram" mood="idle" size={118} /></span>}
          </button>
          {/* (Not next to either daily card, "Herhaal vandaag" or "Extra ronde": as counted in `taps`.) */}
          {saved && onRestart && lesson.id === resumeId && restartShown && <RestartButton lang={lang} onRestart={() => onRestart(lesson.id)} />}
        </div>
      );
    })();
    return (
      <>
        {card}
        {rows.length > 1 && (
          <details className="rb-more">
            <summary>
              <span className="rb-more-label">
                <span dir="ltr">{rows.length}</span> <Bi text={uiCount('lessonsUnit', rows.length, lang)} />
                <ChevronIcon size={18} />
              </span>
            </summary>
            <ol className="bays rb-lessons">
              {rows.map(({ lesson, n, state, title }) => {
                const icon = lessonIcon(lesson);
                // What a screen reader hears beside the title: done, or not yet to start (after the
                // lesson before it, or only in the full version), as on the topic page.
                const note = state === 'now' ? undefined : ui(state === 'done' ? 'stampDone' : unitAllowed(unit.id, access) && lessonAllowed(lesson.id, access) ? 'locked' : 'fullVersion', lang);
                return (
                  <li key={lesson.id} className={`bay bay-${state === 'later' ? 'locked' : state === 'now' ? 'here' : state}`} aria-current={state === 'now' ? 'step' : undefined}>
                    <span className="bay-marker" aria-hidden>{state === 'done' ? <CheckIcon size={18} /> : n}</span>
                    <div className="bay-card bay-still">
                      {icon && <WordPicture className="bay-pic" id={icon.id} emoji={icon.emoji} size={48} />}
                      <span className="bay-text" dir={rtl ? 'rtl' : undefined}>
                        <Bi className="bay-title" text={title} />
                        {lessonNlOnly(lesson.id) && <BeNote lang={lang} inline className="bay-goal bay-note" />}
                      </span>
                      {note && <span className="sr-only" lang={saidLang(note)}>{` · ${said(note)}`}</span>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </details>
        )}
      </>
    );
  };

  const otherTopic = (
    <button type="button" className="rb-all rb-other" onClick={onAll}>
      {!dutch && <span className="sr-only" lang="nl">Ander onderwerp. </span>}
      <Bi text={ui('otherTopicLink', lang)} />
      <ChevronIcon size={18} />
    </button>
  );
  return (
    <div className="path route home3" ref={ref} dir={rtl ? 'rtl' : undefined}>
      {unlocked && <UnlockedNote lang={lang} />}
      {dailyShown && daily && <DailyReview card={daily} lang={lang} onDaily={onDaily} lead={first} />}

      {block && (
        // With "Herhaal vandaag" above it, the block is compact, so
        // its Start stays in view on a small phone. After "Extra ronde" as the first choice, the
        // next lesson is the second: a calm card (rb-second), not the yellow one.
        <section className={`rb-current ${dailyDue || first ? 'rb-tight' : ''} ${first ? 'rb-second' : ''}`} aria-label={`${unitIndex(block) + 1}. ${said(unitTitle(block, lang))}`}>
          <div id={`unit-${block.id.slice(2)}`} className={`rb-block ${marked === block.id ? 'rb-marked' : ''}`}>
            <UnitTitle unit={block} lang={lang} heading />
            {unitNlOnly(block.id) && <BeNote lang={lang} className="rb-be-note" />}
            <BlockProgress unit={block} completed={completed} lang={lang} count={false} fresh={Boolean(justDone)} states={block.lessons.map((l) => homeLessonState(block, l.id, completed, access))} />
          </div>
          {!blockPlayable(block, completed, access) && <FullOnly lang={lang} onUpgrade={onUpgrade} big />}
          {lessons(block)}
        </section>
      )}

      {!block && (
        <section className="rb-choose" aria-labelledby="rb-choose-title">
          {choices.length > 0 ? (
            <>
              <h2 id="rb-choose-title" className="rb-choose-title">
                {!dutch && <span className="sr-only" lang="nl">Kies je volgende onderwerp. </span>}
                <Bi text={ui('chooseNext', lang)} />
              </h2>
              <ul className="rb-choices">
                {choices.map((unit, i) => {
                  const allowed = blockPlayable(unit, completed, access);
                  const n = blockDoneCount(unit, completed);
                  // "Recommended" only among more than one choice (with one, there is nothing to recommend).
                  const rec = i === 0 && allowed && choices.length > 1;
                  const t = unitTitle(unit, lang);
                  return (
                    <li key={unit.id}>
                      <button
                        type="button"
                        className={`rb-choice ${rec ? 'rb-rec' : ''} ${allowed ? '' : 'rb-choice-locked'}`}
                        onClick={() => pick(unit)}
                        aria-label={`${said(t)}${dutch ? '' : ` · ${unit.titleNl}`}${rec ? ` · ${dutch ? '' : 'Aanbevolen · '}${said(ui('recommended', lang))}` : ''} · ${n ? `${n} / ` : ''}${unit.lessons.length} ${said(uiCount('lessonsUnit', unit.lessons.length, lang))}${allowed ? '' : ` · ${said(ui('fullVersion', lang))}`}`}
                      >
                        <WordPicture className="rb-choice-pic" id={unitIcon(unit.id)} emoji={unit.emoji} size={52} />
                        <span className="rb-choice-text" dir={rtl ? 'rtl' : undefined}>
                          {rec && (
                            <span className="rb-rec-chip" aria-hidden>
                              {lang?.ui.recommended ? <HelpText className="rb-rec-word" text={lang.ui.recommended} lang={lang} /> : <span className="rb-rec-word" lang="en">{ui('recommended').en}</span>}
                            </span>
                          )}
                          <Bi className="rb-choice-title" text={t} />
                          {allowed ? <LessonCount unit={unit} completed={completed} lang={lang} /> : <span className="rb-count"><Bi text={ui('fullVersion', lang)} /></span>}
                        </span>
                        {allowed ? <ChevronIcon size={24} className="rb-choice-go" /> : <LockIcon size={20} className="rb-choice-go" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="rb-all-done">
              <span className="rb-all-done-icon" aria-hidden><CheckIcon size={26} /></span>
              <Bi text={ui('allTopicsDone', lang)} />
            </p>
          )}
        </section>
      )}

      {extras.map((x) => <Fragment key={x.id}>{x.node}</Fragment>)}

      {note}

      {/* One link for every other topic: All topics (it replaces "choose another topic"). While the
          learner's own work is offered early, that topic takes its place: it is the other topic
          that matters most then, and the three things to tap stay three. The link to All topics
          comes back once that topic is started or the first topic is finished. A notice or a warning
          about lost progress takes the same place when the three are full, until it is answered; the
          other questions wait (offerWaits, 24 December 2026: with a review and a question on the
          home there was no way to another topic). */}
      {offer && !offerFits && !offerWaits ? offer : ownShown ? <OwnWorkLine unit={ownShown} lang={lang} onOpen={() => pick(ownShown)} /> : otherTopic}
    </div>
  );
}

/**
 * A coach sent a topic outside the preview: after the first run the home stays on lesson 1.1 and
 * this card names that topic with "Volledige versie", leading to the unlock card.
 */
function LinkedLocked({ unit, lang, onUpgrade }: { unit: Unit; lang?: HelpLanguage; onUpgrade?: () => void }) {
  const rtl = lang?.dir === 'rtl';
  return (
    <button
      type="button"
      className="linked-locked"
      onClick={onUpgrade}
      dir={rtl ? 'rtl' : undefined}
      aria-label={dutchUi(lang) ? `${said(unitTitle(unit, lang))} · ${said(ui('fullVersion', lang))}` : `${said(unitTitle(unit, lang))} · ${unit.titleNl} · Volledige versie · ${said(ui('fullVersion', lang))}`}
    >
      <WordPicture className="linked-locked-pic" id={unitIcon(unit.id)} emoji={unit.emoji} size={44} />
      <span className="linked-locked-text">
        <Bi className="linked-locked-title" text={unitTitle(unit, lang)} />
        <span className="linked-locked-full">
          <LockIcon size={14} />
          <span lang="nl">Volledige versie</span>
        </span>
      </span>
      <ChevronIcon size={20} className="linked-locked-go" />
    </button>
  );
}

/**
 * Just back from the unlock card with a right code: "De code is goed" (the help language's
 * "Code accepted" too), so the topics and lessons now open read as the result, not as chance.
 */
function UnlockedNote({ lang }: { lang?: HelpLanguage }) {
  return (
    <p className="unlocked-note" role="status">
      <CheckIcon size={20} />
      <span className="bi">
        <NlPair nlFirst nl="De code is goed" nlClass="unlocked-nl" className="unlocked-help" text={ui('codeAccepted', lang)} />
      </span>
    </p>
  );
}

/**
 * "Volledige versie": a preview learner's way to the unlock card. `big` on the home when the
 * sneak preview has nothing left to play there: then it is the next step, as large as a lesson
 * card (a small link under a finished block is a dead end for who reads little).
 */
function FullOnly({ lang, onUpgrade, big = false }: { lang?: HelpLanguage; onUpgrade?: () => void; big?: boolean }) {
  if (big) {
    return (
      <button type="button" className="full-only-big" onClick={onUpgrade}>
        <LockIcon size={30} />
        <span className="full-only-big-text">
          <NlPair nlFirst nl="Volledige versie ontgrendelen" nlClass="full-only-big-nl" className="full-only-big-help" text={ui('unlockFull', lang)} />
        </span>
        <ChevronIcon size={26} />
      </button>
    );
  }
  return (
    <button type="button" className="full-only-note" onClick={onUpgrade}>
      <LockIcon size={16} />
      <NlPair nlFirst nl="Volledige versie" className="full-only-en" text={ui('fullVersion', lang)} />
      <ChevronIcon size={16} />
    </button>
  );
}

/** A unit's title as a bilingual pair: the help language with the English small (or the English only). */
/**
 * "Jouw werk: Zorg" under the next lesson (src/lib/route.ts ownWorkEarly): the sector's own topic,
 * offered after two lessons of the first topic. A line like "Wat ken je al?": one tap starts it.
 */
function OwnWorkLine({ unit, lang, onOpen }: { unit: Unit; lang?: HelpLanguage; onOpen: () => void }) {
  const rtl = lang?.dir === 'rtl';
  const label = ui('ownWorkLine', lang);
  const t = unitTitle(unit, lang);
  const text: Bilingual = { en: `${label.en} ${t.en}`, help: label.help && t.help ? `${label.help} ${t.help}` : undefined, lang: label.lang };
  return (
    <button
      type="button"
      className="home-line own-work-line"
      onClick={onOpen}
      dir={rtl ? 'rtl' : undefined}
      aria-label={`${dutchUi(lang) ? '' : `Jouw werk: ${unit.titleNl} · `}${said(text)}`}
    >
      <span className="home-line-icon own-work-pic" aria-hidden><WordPicture id={unitIcon(unit.id)} emoji={unit.emoji} size={30} /></span>
      <span className="home-line-text" aria-hidden>
        <NlPair nlFirst nl={`Jouw werk: ${unit.titleNl}`} nlClass="home-line-nl" className="home-line-help" text={text} />
      </span>
      <ChevronIcon size={20} className="home-line-go" />
    </button>
  );
}

function unitTitle(unit: Unit, lang?: HelpLanguage): Bilingual {
  return gloss(unit.id, unit.title, lang);
}

/** The block's title: the help language large, the English and the Dutch small under it. */
function UnitTitle({ unit, lang, heading = false }: { unit: Unit; lang?: HelpLanguage; heading?: boolean }) {
  const help = lang?.gloss[unit.id];
  const rtl = lang?.dir === 'rtl';
  const Tag = heading ? 'h2' : 'h3';
  // The work-rules track: the unit's own (Dutch) title, once.
  if (dutchUi(lang)) {
    return (
      <div className="rb-titles">
        <Tag className="rb-title"><span className="rb-main" lang="nl">{help ?? unit.titleNl}</span></Tag>
      </div>
    );
  }
  return (
    <div className="rb-titles" dir={rtl && help ? 'rtl' : undefined}>
      <Tag className="rb-title">
        {help ? <HelpText text={help} lang={lang!} className="rb-main" /> : <span className="rb-main" lang="en">{unit.title}</span>}
      </Tag>
      {help && <span className="rb-sub en-support" lang="en" dir={rtl ? 'ltr' : undefined}>{unit.title}</span>}
      <span className="rb-sub rb-nl" lang="nl" dir={rtl ? 'ltr' : undefined}>{unit.titleNl}</span>
    </div>
  );
}

/** "2 / 4 lessons" with a thin line under the block's title. */
function BlockProgress({ unit, completed, lang, count = true, fresh = false, states }: { /** The home: what each lesson is, so the piece of the next one is yellow like its card. */ states?: string[]; unit: Unit; completed: Record<string, unknown>; lang?: HelpLanguage; /** Just back from a lesson: its piece is stamped once. */ fresh?: boolean; /** "1 / 3 lessons" beside the bar (the home: the bar only, the lessons under it show the rest). */ count?: boolean }) {
  const n = blockDoneCount(unit, completed);
  const of = unit.lessons.length;
  return (
    <div className="rb-progress">
      <span className="sr-only" lang={saidLang(uiCount('lessonsUnit', of, lang))}>{n} / {of} {said(uiCount('lessonsUnit', of, lang))}</span>
      {/* One piece per lesson: how many there are, and how many are done, shows at a glance. */}
      <span className="rb-bar" aria-hidden>{unit.lessons.map((l, i) => <span key={l.id} className={(states ? states[i] === 'done' : i < n) ? `rb-bar-done ${fresh && i === n - 1 ? 'rb-bar-new' : ''}` : states?.[i] === 'now' ? 'rb-bar-now' : ''} />)}</span>
      {count && <LessonCount unit={unit} completed={completed} lang={lang} showDone />}
    </div>
  );
}

/** "3 lessons", or "1 / 3 lessons" once the block is started (the numbers kept left to right). */
function LessonCount({ unit, completed, lang, showDone = false }: { unit: Unit; completed: Record<string, unknown>; lang?: HelpLanguage; showDone?: boolean }) {
  const n = blockDoneCount(unit, completed);
  const of = unit.lessons.length;
  const word = uiCount('lessonsUnit', of, lang);
  const both = showDone || n > 0;
  return (
    <span className="rb-count" aria-hidden>
      <b className="rb-count-n" dir="ltr">{both ? `${n} / ${of}` : of}</b>
      {word.help && lang ? <HelpText className="rb-count-word" text={word.help} lang={lang} /> : <span className="rb-count-word" lang="en">{word.en}</span>}
    </span>
  );
}

/** The plain screen head of All topics and a topic page: a back arrow and the title. */
function ScreenHead({ lang, onBack, nl, text }: { lang?: HelpLanguage; onBack: () => void; nl: string; text: Bilingual }) {
  const rtl = lang?.dir === 'rtl';
  return (
    <div className="screen-head rb-all-head" dir={rtl ? 'rtl' : undefined}>
      <ChromeBack lang={lang} onBack={onBack} />
      <h1>
        <NlPair nlFirst nl={nl} nlClass="rb-all-nl" dir={rtl ? 'ltr' : undefined} text={text} />
      </h1>
    </div>
  );
}

/**
 * "Alle onderwerpen": every topic as one row (the list exception of the max-3 rule: one kind of
 * row, one tap per row, no buttons inside a row), grouped by theme (src/content/themes.ts) under
 * a plain header row that is not a button: its emoji, its name and "3 / 5" topics finished. The
 * learner's own course by theme first (in route order within a theme), then the other sectors
 * under a header of their own. A row opens the topic page. One list, so the headers are rows of
 * it too, without a tap.
 *
 * Above the list two buttons switch between "Thema's" (as above) and "Volgorde": the own course
 * in the order of the path, without theme headers, then the other sectors under their header.
 * The choice is kept on the device (src/lib/topicsOrder.ts).
 *
 * At the top a search bar (src/lib/topicSearch.ts): type a word in Dutch, the help language or
 * English and the list shows only the topics that have it, best first, without theme headers
 * (or one line when none has it), under the words themselves that match: picture, meaning, Dutch
 * and speaker (src/components/MyWords.tsx, 24 December 2026). While searching, the two order buttons step aside. With the
 * back arrow (not counted) that is three things to tap outside the list: search and the two
 * order buttons.
 */
export function AllTopics({ progress, lang, access = 'full', onBack, onOpen }: {
  progress: Progress;
  lang?: HelpLanguage;
  access?: Access;
  onBack: () => void;
  onOpen: (unitId: string) => void;
}) {
  const { sector, completed } = progress;
  // With the learner's region (src/content/regio): its unit in its place in the own course.
  const { main, other } = coursePlan(sector, trackOf(progress), progress.region);
  const block = currentBlock(progress, undefined, access);
  const rtl = lang?.dir === 'rtl';
  const [order, setOrder] = useState<TopicsOrder>(loadTopicsOrder);
  const pickOrder = (o: TopicsOrder) => {
    setOrder(o);
    saveTopicsOrder(o);
  };
  const groups = planGroups({ main, other }, sector);
  // Each sector of "Andere sectoren" (and of "Jouw sector" with none chosen) is closed until tapped;
  // the sector of the current topic starts open, so the learner sees where they are.
  const [openSectors, setOpenSectors] = useState<ReadonlySet<SectorId>>(() => {
    const at = block ? unitSector(block.id) : undefined;
    return new Set(at && groups.some((g) => g.blocks?.some((b) => b.sector === at)) ? [at] : []);
  });
  const toggleSector = (id: SectorId) => setOpenSectors((was) => {
    const next = new Set(was);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  /** A group's rows: its topics, or (split per sector) each sector's row with its topics when open. */
  // Above the first sector of each kind of work ("soort werk") its heading ("Bouw en techniek"; the
  // blocks come in the order of the sector choice, so the sectors of a kind of work are together).
  const groupRows = (group: ThemeGroup) => group.blocks
    ? group.blocks.map((b, i) => (
      <Fragment key={b.sector}>
        {(i === 0 || sectorGroupOf(group.blocks![i - 1].sector) !== sectorGroupOf(b.sector)) && (
          <WorkKindHeadRow kind={sectorGroups.find((g) => g.id === sectorGroupOf(b.sector))!} lang={lang} />
        )}
        <SectorBlockRow block={b} lang={lang} completed={completed} open={openSectors.has(b.sector)} onToggle={() => toggleSector(b.sector)} />
        {openSectors.has(b.sector) && (
          <li className="sector-topics" id={`sector-${b.sector}`}>
            <ul className="topic-list">{b.units.map((unit) => row(unit))}</ul>
          </li>
        )}
      </Fragment>
    ))
    : group.units.map((unit) => row(unit));
  const [query, setQuery] = useState('');
  const searching = searchKey(query).length >= SEARCH_MIN;
  const found = searching ? searchTopics([...main, ...other], query, lang) : [];
  const searchLabel = ui('searchTopics', lang);
  // No route numbers in the rows: grouped by theme they would jump ("09, 18, 22"). A topic keeps
  // its number on its own page, its pocket card and its certificate.
  const row = (unit: Unit) => {
    const allowed = unitAllowed(unit.id, access);
    const finished = unitDone(unit, completed);
    const n = blockDoneCount(unit, completed);
    const t = unitTitle(unit, lang);
    const now = block?.id === unit.id;
    // Ticked off with a check ("Ik ken dit al", src/lib/instapCheck.ts): said, and shown small.
    const via = finished && hasCheck(unit, completed);
    return (
      <li key={unit.id}>
        <button
          type="button"
          id={`unit-${unit.id.slice(2)}`}
          className={`topic-row ${finished ? 'topic-done' : ''} ${now ? 'topic-now' : ''} ${allowed ? '' : 'topic-locked'}`}
          onClick={() => onOpen(unit.id)}
          aria-label={`${said(t)}${dutchUi(lang) ? '' : ` · ${unit.titleNl}`} · ${n} / ${unit.lessons.length} ${said(uiCount('lessonsUnit', unit.lessons.length, lang))}${via ? ` · ${said(ui('checkVia', lang))}` : ''}${allowed ? '' : ` · ${said(ui('fullVersion', lang))}`}`}
        >
          <WordPicture className="topic-pic" id={unitIcon(unit.id)} emoji={unit.emoji} size={44} />
          <span className="topic-text" dir={rtl ? 'rtl' : undefined} aria-hidden>
            <Bi className="topic-title" text={t} />
            {allowed && <LessonCount unit={unit} completed={completed} lang={lang} showDone={n > 0} />}
            {via && <ViaCheck lang={lang} />}
          </span>
          <span className="topic-end" aria-hidden>
            {!allowed ? <LockIcon size={18} /> : finished ? <span className="topic-check"><CheckIcon size={16} /></span> : <ChevronIcon size={20} />}
          </span>
        </button>
      </li>
    );
  };
  return (
    <div className="rb-all-screen topics-screen">
      <ScreenHead lang={lang} onBack={onBack} nl="Alle onderwerpen" text={ui('allTopics', lang)} />
      <div className="topics" dir={rtl ? 'rtl' : undefined}>
        <div className="topics-search" role="search">
          <SearchIcon size={20} className="topics-search-icon" />
          <input
            type="search"
            className="topics-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={said(searchLabel)}
            aria-label={dutchUi(lang) ? 'Zoek een woord of onderwerp' : `${said(searchLabel)} · Zoek een woord of onderwerp`}
            lang={saidLang(searchLabel)}
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        {searching && learnsDutch(progress) && <FoundWords units={[...main, ...other]} query={query} lang={lang} />}
        {searching ? (
          found.length > 0 ? (
            <ul className="topic-list topic-list-found" data-list="topics" aria-live="polite">
              {found.map((unit) => row(unit))}
            </ul>
          ) : (
            <p className="topics-none" role="status"><NlPair nlFirst nl="Geen onderwerp met dit woord." nlClass="topics-none-nl" text={ui('searchNone', lang)} /></p>
          )
        ) : (<>
        <div className="topics-order" role="group" aria-label={said(ui('topicsOrder', lang))}>
          {(['theme', 'route'] as const).map((o) => (
            <button key={o} type="button" className={`topics-order-btn ${order === o ? 'is-on' : ''}`} aria-pressed={order === o} onClick={() => pickOrder(o)}>
              <NlPair nl={o === 'theme' ? 'Thema\u2019s' : 'Volgorde'} nlClass="topics-order-nl" className="topics-order-help" text={ui(o === 'theme' ? 'byTheme' : 'inOrder', lang)} />
            </button>
          ))}
        </div>
        <ul className={`topic-list ${order === 'theme' ? 'topic-list-themes' : 'topic-list-order'}`} data-list="topics">
          {order === 'theme'
            ? groups.map((group) => (
              <Fragment key={group.key}>
                <ThemeHeadRow group={group} lang={lang} completed={completed} counted={countedUnits(group, sector, completed)} />
                {groupRows(group)}
              </Fragment>
            ))
            : (
              <>
                {main.map((unit) => row(unit))}
                {groups.filter((g) => g.key === 'other').map((group) => (
                  <Fragment key={group.key}>
                    <ThemeHeadRow group={group} lang={lang} completed={completed} counted={countedUnits(group, sector, completed)} />
                    {groupRows(group)}
                  </Fragment>
                ))}
              </>
            )}
        </ul>
        </>)}
      </div>
    </div>
  );
}

/**
 * A topic page (from All topics): the topic's sign, at most 3 actions (Start again, the certificate
 * once the topic is finished, All topics) and its lessons: the next one, the others folded. Done lessons can be practised
 * again here; the next one says Start (or Continue when it was stopped halfway).
 */
/**
 * "Zo werkt het hier" on a topic page of the language course ("Eén app", src/lib/oneApp.ts): the
 * lessons of its work-rules twin (src/content/trackTwins.ts), in plain Dutch with a voice, played
 * without leaving the language course. One more list of one kind of row (no extra taps). Its
 * lessons open in order, as everywhere (isUnlocked); the learner's own path does not move.
 */
function RulesTwinLessons({ unit, completed, access, lang, onStart }: {
  unit: Unit;
  completed: Progress['completed'];
  access: Access;
  lang?: HelpLanguage;
  onStart: (lessonId: string, review: boolean) => void;
}) {
  const rtl = lang?.dir === 'rtl';
  const [waitTap, setWaitTap] = useState<string | null>(null);
  return (
    <section className="topic-rules" aria-labelledby="topic-rules-title" dir={rtl ? 'rtl' : undefined}>
      <h2 id="topic-rules-title" className="topic-rules-title">
        <NlPair nlFirst nl="Zo werkt het hier" nlClass="topic-rules-nl" text={ui('cultureTips', lang)} />
      </h2>
      <p className="muted topic-rules-hint"><Bi text={ui('rulesInDutch', lang)} /></p>
      <ol className="bays rb-lessons topic-lessons topic-rules-lessons" data-list="rules">
        {unit.lessons.map((lesson, i) => {
          const record = completed[lesson.id];
          const open = isUnlocked(lesson.id, completed, access);
          const state = !open ? 'locked' : record ? 'done' : 'open';
          const icon = lessonIcon(lesson);
          return (
            <li key={lesson.id} className={`bay bay-${state}`}>
              <span className="bay-marker" aria-hidden>{state === 'done' ? <CheckIcon size={18} /> : i + 1}</span>
              <button
                type="button"
                className="bay-card"
                aria-disabled={!open ? true : undefined}
                onClick={() => (open ? onStart(lesson.id, Boolean(record)) : setWaitTap(lesson.id))}
                aria-label={`${lesson.title}${open ? (record ? ` · ${said(ui('practice', lang))}` : ` · ${said(ui('start', lang))}`) : ` (${said(ui('locked', lang))})`}`}
              >
                {icon && <WordPicture className="bay-pic" id={icon.id} emoji={icon.emoji} size={48} />}
                <span className="bay-text" dir="ltr">
                  <span className="bi bay-title"><span className="bi-en" lang="nl">{lesson.title}</span></span>
                  {lesson.rule?.goal && <span className="bay-goal" lang="nl">{lesson.rule.goal}</span>}
                  {state === 'locked' && waitTap === lesson.id && <span className="bay-goal bay-wait-note" role="status"><Bi text={ui('locked', lang)} /></span>}
                </span>
                {state === 'open' && <ChevronIcon size={22} className="bay-chev" />}
                {state === 'done' && <CheckIcon size={18} className="bay-chev" />}
                {state === 'locked' && <HourglassIcon size={18} className="bay-lock bay-wait" />}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function TopicPage({ unit, rulesTwin, progress, lang, access = 'full', onBack, onStart, onRestart, onCertificate, onUpgrade, onCheck, onUndoCheck, onScene, onTalk, onAll, focus = false, unlocked = false }: {
  unit: Unit;
  /** "Eén app" (src/lib/oneApp.ts): the work-rules topic beside this language topic, its lessons
   *  under "Zo werkt het hier" (in plain Dutch, with a voice), playable from here. */
  rulesTwin?: Unit;
  progress: Progress;
  lang?: HelpLanguage;
  access?: Access;
  onBack: () => void;
  onStart: (lessonId: string, review: boolean) => void;
  /** "Start again" for the topic's next lesson when it was stopped halfway (also on the home,
   *  unless "Herhaal vandaag" took its place there). */
  onRestart?: (lessonId: string) => void;
  onCertificate?: (unitId: string) => void;
  onUpgrade?: () => void;
  /** "Ik ken dit al: korte check" (src/lib/instapCheck.ts): shown only when the check is offered. */
  onCheck?: (unitId: string) => void;
  /** "Toch de lessen doen": the topic's check records go (shown once it was ticked off with a check). */
  onUndoCheck?: (unitId: string) => void;
  /** "Luister op de werkvloer" (src/components/Scene.tsx): a sound scene after this topic. */
  onScene?: (sceneId: string, url: string) => void;
  /** "Een gesprek" of this topic, offered once its lessons are done; undefined: it has none. */
  onTalk?: () => void;
  /** "Alle onderwerpen", the row under the lessons: so the learner sees there are more topics. */
  onAll?: () => void;
  /** From a coach link: mark the topic for a moment. */
  focus?: boolean;
  /** The full version was unlocked a moment ago (from this page): the code was right. */
  unlocked?: boolean;
}) {
  const { completed, sector } = progress;
  const rtl = lang?.dir === 'rtl';
  const allowed = unitAllowed(unit.id, access);
  // Every lesson of this topic trains talking with others: no "Communicatie" line under each.
  const allCommunication = unit.lessons.filter((l) => !l.id.endsWith('.mix')).every((l) => COMMUNICATION_LESSONS.has(l.id));
  // A certificate once earned stays offered, also when a lesson was added to the topic since.
  // A topic ticked off with a check has none (until its lessons are done for real).
  const certified = Boolean(onCertificate) && hasCertificate(unit.id) && (unitEarned(unit, completed) || Boolean(progress.certs?.[unit.id]));
  // "Ik ken dit al: korte check" (only after a high enough start test), or once ticked off with
  // it: "via check" and "Toch de lessen doen". Never both, and never next to the certificate.
  const checked = hasCheck(unit, completed);
  const offerCheck = Boolean(onCheck) && allowed && !certified && checkOffered(progress, unit);
  const undo = Boolean(onUndoCheck) && checked;
  // The next lesson, if the learner may play it (the sneak preview opens a topic's first lesson only).
  const following = allowed ? blockNext(unit, completed) : undefined;
  const next = following && lessonAllowed(following.id, access) ? following : undefined;
  // Lessons of an open topic that wait for the full version (the sneak preview): "Volledige versie" too.
  const gated = allowed && unit.lessons.some((l) => !lessonAllowed(l.id, access));
  const [saves] = useState(() => loadSaves());
  /** A lesson that waits for the one before it, tapped: it says so on screen (the fresh-eyes
   *  round, 19 December 2026: the hourglass alone did nothing visible on a tap). */
  const [waitTap, setWaitTap] = useState<string | null>(null);
  const [marked, setMarked] = useState(focus);
  useEffect(() => {
    if (!marked) return;
    const off = window.setTimeout(() => setMarked(false), 4000);
    return () => window.clearTimeout(off);
  }, [marked]);
  const order = routeOrder(sector, trackOf(progress), progress.region);
  const u = order.findIndex((x) => x.id === unit.id);
  // The next lesson, stopped halfway: "Start again" sits with the topic's tools (at most 3 there).
  const restartId = onRestart && next && !completed[next.id] && saves[next.id]?.review === false ? next.id : undefined;
  const restartLesson = restartId ? unit.lessons.find((l) => l.id === restartId) : undefined;
  // The tools and "Alle onderwerpen" together: at most 3 things to tap outside the lists.
  const tools = allowed ? [restartLesson && onRestart, offerCheck, undo, certified].filter(Boolean).length + (gated ? 1 : 0) : 1;
  const showAll = Boolean(onAll) && tools < 3;
  // Three topics to show on that row: the next ones on the path that are not finished yet.
  const peek = [...order.slice(u + 1), ...order.slice(0, Math.max(u, 0))].filter((x) => x.id !== unit.id && !unitDone(x, completed)).slice(0, 3);
  // "Luister op de werkvloer": the sound scenes after this topic, once it is done, and only those
  // whose mix is on the server (src/lib/scenes.ts). None yet: the page is as it was.
  const scenes = useScenesAfter(unit.id, lang?.gender, Boolean(onScene) && allowed && unitDone(unit, completed));
  /** One lesson's row. `small`: the next lesson as a calm row, in the list that folds out (the
   *  yellow card above it is the same lesson). */
  const lessonRow = (lesson: Unit['lessons'][number], i: number, small = false) => {
    const record = completed[lesson.id] as { best?: number } | undefined;
    // Ticked off with a check: done, and a tap plays it as a new lesson (not a review),
    // also while the lesson before it (a theme's first lesson, never ticked off) is open.
    const via = lessonViaCheck(lesson.id, completed);
    const open = allowed && (isUnlocked(lesson.id, completed, access) || (via && lessonAllowed(lesson.id, access)));
    const state = !open ? 'locked' : record ? 'done' : lesson.id === next?.id ? (small ? 'here' : 'now') : 'open';
    const icon = lessonIcon(lesson);
    const title = gloss(lesson.titleId ?? lesson.id, lesson.title, lang);
    const saved = open && saves[lesson.id]?.review === Boolean(record) ? saves[lesson.id] : undefined;
    // Waits for the full version (the topic, or this lesson of it): a padlock, and a tap opens
    // the unlock card. Waits only for the lesson before it: an hourglass, nothing to tap.
    const forFull = !open && !(allowed && lessonAllowed(lesson.id, access));
    const full = forFull && Boolean(onUpgrade);
    return (
      <li key={lesson.id} className={`bay bay-${state} ${full ? 'bay-full' : ''} ${saved ? 'bay-saved' : ''}`}>
        <span className="bay-marker" aria-hidden>{state === 'done' ? <CheckIcon size={18} /> : i + 1}</span>
        <button
          type="button"
          className="bay-card"
          aria-disabled={!open && !full ? true : undefined}
          onClick={() => (full ? onUpgrade?.() : open ? onStart(lesson.id, Boolean(record) && !via) : setWaitTap(lesson.id))}
          aria-label={`${u + 1}.${i + 1} ${said(title)}${saved ? ` · ${resumeLabel(saved, lang)}` : open ? (via ? ` · ${said(ui('checkVia', lang))} · ${said(ui('start', lang))}` : record ? ` · ${said(ui('practice', lang))}` : ` · ${said(ui('start', lang))}`) : allowed && lessonAllowed(lesson.id, access) ? ` (${said(ui('locked', lang))})` : ` · ${said(ui('fullVersion', lang))}`}`}
        >
          {icon && <WordPicture className="bay-pic" id={icon.id} emoji={icon.emoji} size={48} />}
          <span className="bay-text" dir={rtl ? 'rtl' : undefined}>
            {state === 'now' ? <span className="bay-head"><span className="bay-n" aria-hidden>{i + 1}</span><Bi className="bay-title" text={title} /></span> : <Bi className="bay-title" text={title} />}
            {/* Werkregels: what you can do after the lesson (its goal), under the title. */}
            {lesson.rule?.goal && <span className="bay-goal" lang="nl">{lesson.rule.goal}</span>}
            {/* The Belgian course: a Dutch lesson there says so (src/content/regels/be). */}
            {lesson.rule?.note && <span className="bay-goal bay-note" lang="nl">{lesson.rule.note}</span>}
            {/* The language course in Belgium (docs/taal-belgie.md). */}
            {!lesson.steps?.length && lessonNlOnly(lesson.id) && <BeNote lang={lang} inline className="bay-goal bay-note" />}
            {/* A lesson that trains talking with others (src/content/communication.ts), not in
                a topic that is all about it (Goed communiceren, Feedback en overleg). */}
            {COMMUNICATION_LESSONS.has(lesson.id) && !allCommunication && <span className="bay-goal bay-comm"><span aria-hidden>💬 </span><Bi text={ui('commLabel', lang)} /></span>}
            {state === 'locked' && !forFull && waitTap === lesson.id && <span className="bay-goal bay-wait-note" role="status"><Bi text={ui('locked', lang)} /></span>}
            {saved && <ResumeChip save={saved} lang={lang} />}
            {/* The topic's sign says "via check" once for the whole topic; a row says it
                only when the topic as a whole was not ticked off with it. */}
            {state === 'done' && !saved && via && !checked && <ViaCheck lang={lang} />}
            {state === 'done' && !saved && !via && (
              <span className="bay-again">
                {record?.best === 1 ? <CrownIcon size={16} /> : <CheckIcon size={16} />}
                <Bi className="bay-again-label" text={ui('practice', lang)} />
              </span>
            )}
            {state === 'now' && !saved && (
              <span className="bay-start">
                <Bi className="bay-start-label" text={ui('start', lang)} />
                <ChevronIcon size={22} />
              </span>
            )}
          </span>
          {(state === 'open' || state === 'here') && !saved && <ChevronIcon size={22} className="bay-chev" />}
          {state === 'locked' && (forFull ? <LockIcon size={18} className="bay-lock" /> : <HourglassIcon size={18} className="bay-lock bay-wait" />)}
        </button>
      </li>
    );
  };
  return (
    <div className="rb-all-screen topic-screen">
      {/* The head names the topic (Dutch small, the help language large); Back goes to All topics. */}
      <ScreenHead lang={lang} onBack={onBack} nl={unit.titleNl} text={unitTitle(unit, lang)} />
      {unitNlOnly(unit.id) && <BeNote lang={lang} className="rb-be-note" />}
      <div className="path route topic-page" dir={rtl ? 'rtl' : undefined}>
        {/* The topic's sign: its picture and how far the learner is (the name is in the head). */}
        <div className={`rb-block topic-sign ${marked ? 'rb-marked' : ''}`} aria-label={`${u + 1}. ${said(unitTitle(unit, lang))}`} role="group">
          <ThemeScene unit={unit.id} />
          <WordPicture className="rb-pic" id={unitIcon(unit.id)} emoji={unit.emoji} size={88} />
          {checked ? (
            <div className="topic-sign-side">
              <BlockProgress unit={unit} completed={completed} lang={lang} />
              <ViaCheck lang={lang} />
            </div>
          ) : <BlockProgress unit={unit} completed={completed} lang={lang} />}
        </div>
        {unlocked && <UnlockedNote lang={lang} />}
        {allowed ? (
          (restartLesson || certified || offerCheck || undo) && (
            <div className="topic-tools" dir={rtl ? 'rtl' : undefined}>
              {restartLesson && onRestart && (
                <RestartButton
                  lang={lang}
                  onRestart={() => onRestart(restartLesson.id)}
                  about={`${u + 1}.${unit.lessons.indexOf(restartLesson) + 1} ${said(gloss(restartLesson.id, restartLesson.title, lang))}`}
                />
              )}
              {/* No pocket card here (the owner, 25 December 2026: too many buttons); it is offered with
                  the certificate of a finished topic. Max-3 here: Start again and the check (the certificate never comes
                  with the check: a topic with a check has none). */}
              {offerCheck && onCheck && (
                <button type="button" className="unit-tool check-open" onClick={() => onCheck(unit.id)}>
                  <span className="check-open-icon" aria-hidden><CheckIcon size={22} /></span>
                  <span className="unit-tool-text"><NlPair nlFirst nl="Ik ken dit al: korte check" nlClass="unit-tool-nl" className="unit-tool-label" text={ui('checkStart', lang)} /></span>
                </button>
              )}
              {undo && onUndoCheck && (
                <button type="button" className="unit-tool check-undo" onClick={() => onUndoCheck(unit.id)}>
                  <span className="unit-tool-text"><NlPair nlFirst nl="Toch de lessen doen" nlClass="unit-tool-nl" className="unit-tool-label" text={ui('checkUndo', lang)} /></span>
                </button>
              )}
              {/* A region's unit has no certificate (src/lib/certificate.ts hasCertificate). */}
              {certified && onCertificate && <CertBadge lang={lang} onOpen={() => onCertificate(unit.id)} />}
            </div>
          )
        ) : (
          <FullOnly lang={lang} onUpgrade={onUpgrade} />
        )}
        {gated && <FullOnly lang={lang} onUpgrade={onUpgrade} />}
        {next ? (
          // As on the home (the owner, 25 December 2026): only the next lesson in sight, the others
          // fold out under it, so the row to the other topics is on the screen too.
          <>
            <ol className="bays rb-lessons topic-next" data-list="lessons">{lessonRow(next, unit.lessons.indexOf(next))}</ol>
            {unit.lessons.length > 1 && (
              <details className="rb-more">
                <summary>
                  <span className="rb-more-label">
                    <span dir="ltr">{unit.lessons.length}</span> <Bi text={uiCount('lessonsUnit', unit.lessons.length, lang)} />
                    <ChevronIcon size={18} />
                  </span>
                </summary>
                <ol className="bays rb-lessons topic-lessons" data-list="lessons">{unit.lessons.map((l, i) => lessonRow(l, i, true))}</ol>
              </details>
            )}
          </>
        ) : (
        <ol className="bays rb-lessons topic-lessons" data-list="lessons">
          {unit.lessons.map((l, i) => lessonRow(l, i))}
          {/* After the lessons, as one more row of the same kind (the list, not a fourth tool). */}
          {onTalk && allowed && unitDone(unit, completed) && (
            <li className="bay bay-open bay-scene">
              <span className="bay-marker" aria-hidden>💬</span>
              <button type="button" className="bay-card talk-open" onClick={onTalk}>
                <span className="bay-text" dir={rtl ? 'rtl' : undefined}>
                  <Bi className="bay-title" text={ui('gesprekTitle', lang)} />
                  <span className="bay-goal" lang="nl">Een gesprek</span>
                </span>
                <ChevronIcon size={22} className="bay-chev" />
              </button>
            </li>
          )}
          {onScene && scenes.map((scene) => (
            <li key={scene.id} className="bay bay-open bay-scene">
              <span className="bay-marker" aria-hidden><EarIcon size={20} /></span>
              <button type="button" className="bay-card scene-open" onClick={() => onScene(scene.id, scene.url)}>
                <span className="bay-text" dir={rtl ? 'rtl' : undefined}>
                  <Bi className="bay-title" text={ui('sceneTitle', lang)} />
                  <span className="bay-goal" lang="nl">{scene.titel}</span>
                </span>
                <ChevronIcon size={22} className="bay-chev" />
              </button>
            </li>
          ))}
        </ol>
        )}
        {showAll && (
          <button type="button" className="topic-all" onClick={onAll} aria-label={`${dutchUi(lang) ? '' : 'Alle onderwerpen · '}${said(ui('allTopics', lang))}`}>
            <span className="topic-all-pics" aria-hidden>{peek.map((x) => <WordPicture key={x.id} id={unitIcon(x.id)} emoji={x.emoji} size={36} />)}</span>
            <Bi className="topic-all-text" text={ui('allTopics', lang)} />
            <ChevronIcon size={22} className="topic-all-go" />
          </button>
        )}
        {rulesTwin && allowed && <RulesTwinLessons unit={rulesTwin} completed={completed} access={access} lang={lang} onStart={onStart} />}
      </div>
    </div>
  );
}

/** "via check": a topic or lesson ticked off with the short check (src/lib/instapCheck.ts), not done.
 *  Calm text, not a button: the Dutch (as on the coach card), and the help language beside it. */
function ViaCheck({ lang }: { lang?: HelpLanguage }) {
  const text = ui('checkVia', lang);
  return (
    <span className="via-check" aria-hidden>
      <CheckIcon size={14} />
      <span className="via-check-nl" lang="nl">via check</span>
      {lang && !dutchUi(lang) && text.help && text.help !== 'via check' && <HelpText className="via-check-help" text={text.help} lang={lang} />}
    </span>
  );
}
