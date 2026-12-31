import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { findLesson, playLesson, taalCourseUnits } from './content/curriculum';
import { ensureLanguage, ensureStoryTexts, ensureWorkSectors, getHelpLanguage, isLanguageLoaded, isStoryTextsLoaded, isWorkSectorsLoaded, langTag } from './i18n';
import { setRulesCountry } from './content/rulesCourse';
import { Splash } from './components/Splash';
import { welcomeOnFirstTap } from './lib/welcome';
import { loadPictures, usePicturesHere } from './pictures';
import { firstPicturesEnough } from './pictures/firstTopics';
import { loadTips, useTipsLoaded } from './lib/tips';
import { loadLessonTexts, useLessonTextsLoaded } from './content/lessonTexts';
import { beTaalLoaded, beTaalWanted, loadBeTaal, onBeTaal } from './content/taalBe';
import { isTaalBeId } from './content/taalBe/ids';
import { homeOf } from './content/country';
import { asksHome, homeFields, lessonHere, type HomeChoice } from './lib/home';
import { workNeedFor } from './lib/workNeed';
import { warmLanguageCache } from './lib/offline';
import type { UiCode } from './i18n/types';
import { isPlayable, learnedItems, rulesTwinHere } from './content/courses';
import { dutchUi, trackOfId } from './lib/track';
import { playSounds, setDeviceRate, setPreferredVoice, setQuietAudio, setTempo, unpackIndexSoon } from './lib/audio';
import { tempoOf } from './lib/tempo';
import { warmUpFor, warmUpLesson } from './lib/warmup';
import { lessonPace, paceAfterLesson, reviewSoon, setFaster } from './lib/pace';
import { lessonMinutes } from './lib/lessonTime';
import { speakingOn } from './lib/speaking';
import { addGelukt, answerGelukt, geluktCount, geluktDue, type WorkTryLine, workTryFor } from './lib/workTry';
import { GeluktDonePage, GeluktLine, GeluktPage } from './components/GeluktCard';
import { applyTheme } from './lib/theme';
import { LessonPlayer, type LessonResult } from './components/LessonPlayer';
import { About, BottomNav, Onboarding, Result, Tips, TopBar, WordsHub, type Tab } from './components/Screens';
import { NoticeCard } from './components/NoticeCard';
import { HomeOfferLine, HomeOfferPage } from './components/HomeOffer';
import { ReasonCard } from './components/ReasonCard';
import { reasonDue, withReasons } from './lib/reason';
import { setCastCountry } from './lib/voices';
import { noticeFor, seeNotice } from './lib/notice';
import { NoVoiceNote, RulesHelp, RulesNoticeScreen, RulesPathNote, RulesShelf } from './components/RulesHelp';
import { GenderScreen } from './components/Gender';
import { shouldAskGender } from './lib/askGender';
import { onboardingStep, previousStep, shouldAskCountry, stepIndex, type OnbStep } from './lib/onboarding';
import { CountryScreen, HomeCountryScreen } from './components/Country';
import { OnePhoneScreen } from './components/OnePhone';
import { ReadEasyScreen } from './components/ReadEasy';
import { setSayHidden } from './components/HelpSay';
import { readAloudOn, setReadAloudNow } from './lib/readAloud';
import type { SettingsPage } from './lib/settingsMenu';
import { AllTopics, Route, TopicPage } from './components/Route';
import { useAutoOffline } from './components/Offline';
// Screens in files of their own (loaded when needed, and in the background after the start).
import { ColleagueCard, News, Admin, CertEarned, CertificateScreen, CheckResult, CoachCardScreen, Coaches, Gesprek, KeepScreen, Milestone, MyWords, PocketCardScreen, Samen, SceneScreen, Settings, StoryList, StoryScreen, StreakStopped, ToetsOfferPage, ToetsPage, ToetsPlayer, ToetsResult, needAtStart, warmScreensLater, whenIdle } from './lazyScreens';
import { keepDueNow } from './lib/keepOffered';
import { Gate } from './components/Gate';
import { SectorScreen } from './components/Sector';
import type { SectorChoice, SectorId } from './content/sectors';
import { isMixLesson } from './content/review';
import { restedYesterday } from './lib/greeting';
import { accessFromIntro, higherAccess, type Access, lessonAllowed, loadAccess, saveAccess, unitAllowed } from './lib/access';
import { blockAfterLesson, pickBlock, routeNextLesson } from './lib/route';
import { type AfterStep, afterLessonSteps, nextAfter } from './lib/afterLesson';
import { type HomeCard, HOME_CARDS, RESULT_QUESTIONS, askedToday, firstDue, markAsked, rowFits } from './lib/momentOrder';
import { forgetLinkedLesson, forgetLinkedUnit, takeLinkedLesson, takeLinkedUnit } from './lib/unitLink';
import { countFeel, feelDue, type FeelAt, markFeelAsked } from './lib/feel';
import { rulesTwinOf, trackTwin } from './content/trackTwins';
import { oneAppOn } from './lib/oneApp';
import { learnerOf } from './lib/learner';
import { oneDailyCard, oneDailyIds, oneDailyLesson } from './lib/oneReview';
import { type Country, type Progress, bestStreak, completeDaily, completeLesson, currentStreak, dayKey, daysBetween, doneToday, emptyProgress, knownLessons, loadProgress, markProgressSeen, progressFromOtherPage, saveProgress, practisedAt, settleStreak, stoppedToTell, streakWentUp, switchTrack, withFirstDay, workWeek } from './lib/progress';
import { DAILY_ID, addLessonItems, addLessonWords, applyReview, dailyCard, dailyLesson, dayNumber, dailyRuleIds, dailyRuleLesson, dueIds, gradedStepIds, seedCards, strongerCount, keptCount, addLessonSentences, dailyIds, reviewResults, seedSentenceCards, wordResultCount } from './lib/spaced';
import { gloss } from './i18n';
import { isInstalled, keepStorageAgain, persistStorage } from './lib/install';
import { BackupNudge } from './components/BackupNudge';
import { BridgeOffer } from './components/BridgeOffer';
import { bridgeDue, seeBridge } from './lib/bridge';
import { afterSpeak, braveLine, chorusDue, type SpeakEvent } from './lib/chorus';
import { nudgeClosed, nudgeDue, nudgeEnv, nudgeRecord, progressAtRisk } from './lib/backupNudge';
import { SAYINGS_FROM } from './content/sayings';
import { colleagueAtCertificate, earnCertificates, findUnit, forgetCertName, unitDone, unitJustDone } from './lib/certificate';
import { clockMinutes, count, countDayMilestones, countArrival, countFirstOpen, countStartDone, onFirstTap, pauseClock, quarterOf, resumeClock, startClock } from './lib/count';
import { explainReport, testerMode } from './lib/report';
import { recoverFromLoadError, screenChanged, setReloadWhen } from './lib/appUpdate';
import { clearSave } from './lib/resume';
import { applyTextSize } from './lib/textSize';
import { applyCalm, calmOn } from './lib/calm';
import { applyPlay, finishPlayLesson, playOn, withSfeer, type PlayOutcome } from './lib/play';
import { PlayStrip } from './components/PlayStrip';
import { applyEnglish, englishLangFor } from './lib/english';
import { SocialMap, SocialMapLink } from './components/SocialMap';
import { MoreDutch, MoreDutchLink } from './components/MoreDutch';
import { StoryLink } from './components/StoryLink';
import { storyDue, storyLater, storyRead } from './lib/verhaal';
import { regionOf } from './content/regio';
import { ensureRegionFor, regionReady } from './lib/region';
import { ToetsHomeLine } from './components/ToetsHomeLine';
import { recordToets, toetsAfterLesson, toetsLater, toetsOffer, versionOf, type ToetsMoment } from './lib/toets';
import { forgetVoices, keepVoice } from './lib/toetsVoice';
import { forgetFirstVoices } from './lib/firstVoice';
import { checkExercises, checkLesson, checkOffered, checkPassed, recordCheck, undoCheck } from './lib/instapCheck';
import { isUnlocked, type Exercise } from './lib/exercises';
import { hasGesprek } from './lib/gesprek';
import { hasSamen, samenDialogues } from './lib/samen';
import { KlankOverview, KlankPage } from './components/KlankScreens';

export type View =
  | { name: 'home' }
  /** ids: the words of today's review (lessonId DAILY_ID), fixed when it starts. */
  /** fresh: "Start again" (the saved place is kept until the first answer, see LessonPlayer). */
  | { name: 'lesson'; lessonId: string; review: boolean; ids?: string[]; fresh?: boolean; admin?: boolean }
  /** after: the screens that follow this result, in order (src/lib/afterLesson.ts). A screen opened
   *  on the way (samen, certificate, pocket, colleague) carries what is left in `after`. */
  | { name: 'result'; play?: PlayOutcome; right: number; total: number; newWords: number; words: number; remember?: string; after: AfterStep[]; repeated?: number; stronger?: number; kept?: { right: number; of: number }; waiting?: number; next?: string; nextMinutes?: number; skipped?: number; kind?: 'lesson' | 'daily' | 'review'; askFaster?: boolean; feel?: FeelAt; easier?: boolean; samen?: string; workTry?: WorkTryLine }
  /** "Oefen samen" (src/components/Samen.tsx): a lesson's chats, two people on one phone, from its
   *  result; after: the certificate or the streak milestone still follows. */
  | { name: 'samen'; lessonId: string; after?: AfterStep[] }
  /** "Een gesprek" (src/components/Gesprek.tsx): a topic's conversation, after its last lesson
   *  (`after`: what still follows) or from the topic's page. */
  | { name: 'gesprek'; unit: string; after?: AfterStep[] }
  /** "Certificaat behaald": once, after the result of a unit's last lesson (then the streak, if it went up). */
  | { name: 'cert-earned'; unit: string; after?: AfterStep[] }
  /** A unit's certificate; after: opened from "Certificaat behaald", the streak milestone still follows. */
  | { name: 'certificate'; unit: string; after?: AfterStep[]; earned?: boolean }
  /** A unit's pocket card ("Spiekkaartje"): its five most useful phrases. */
  | { name: 'pocket'; unit: string; after?: AfterStep[] }
  | { name: 'streak'; streak: number }
  /** "Het verhaal" (src/components/Verhaal.tsx): today's part, after the day's first lesson or review
   *  (`after`: the streak milestone still follows); `again`: read again from the list. */
  | { name: 'story'; part: number; after?: AfterStep[]; again?: boolean }
  /** The parts read so far, from the Hulp tab. */
  | { name: 'stories' }
  /** The reminder and home-screen offer, once, at the end of the first lesson with the code (G4 r5). */
  | { name: 'keep' }
  | { name: 'words' }
  /** "Mijn woorden" (src/components/MyWords.tsx): from the word count at the top of the home. */
  | { name: 'mywords' }
  | { name: 'tips' }
  /** after: opened from the first "Certificaat behaald" (also when nothing is left: an empty
   *  list), so the day-streak milestone still follows; without it: opened from the Hulp tab. */
  | { name: 'colleague'; after?: AfterStep[] }
  /** "Hoe zeg je het?" (src/components/KlankScreens.tsx): every sound card, from the Hulp tab; one card. */
  | { name: 'klanken' }
  | { name: 'klank'; id: string }
  /** The region's "Sociale kaart" (from the Hulp tab, only with a region chosen in Settings). */
  | { name: 'socialmap' }
  /** "Meer Nederlands, buiten de app" (src/components/MoreDutch.tsx): ideas and sites to practise Dutch, from the Hulp tab of both tracks. */
  | { name: 'moredutch' }
  /** upgrade: opened from a locked unit, so the unlock card is scrolled into view. */
  /** Settings: the menu, a list or one setting's page. upgrade: opened from a locked topic (the
   *  unlock page). up: how many Settings pages lie between this one and the menu in history. */
  | { name: 'settings'; upgrade?: boolean; page?: SettingsPage; up?: number }
  /** "Voor begeleiders": a link per topic to send (from About). */
  | { name: 'coaches' }
  /** "Wat is er nieuw?": what changed in the app (src/content/updates.ts), from the row at the bottom of About. */
  | { name: 'news' }
  | { name: 'about' }
  /** "Alle onderwerpen": every unit as one long path (from the link at the foot of the home). */
  | { name: 'all' }
  /** A topic page (from All topics, or a coach link to a finished or locked topic). */
  | { name: 'topic'; unit: string; focus?: boolean; /** Opened from All topics: its row to All topics is a step back. */ fromAll?: boolean }
  | { name: 'admin' }
  /** "Wat ken je al?" (src/components/Toets.tsx): the test, its result, its page under Settings. */
  | { name: 'toets'; moment: ToetsMoment }
  | { name: 'toets-result'; moment: ToetsMoment }
  | { name: 'toets-page' }
  /** The test offered (Doe de toets, Later), from its line under the next lesson on the home. */
  | { name: 'toets-offer'; moment: ToetsMoment }
  /** One of the home's own questions on its page (src/components/HomeOffer.tsx), from its line under the next lesson. */
  | { name: 'offer'; card: HomeCard }
  /**
   * "Gelukt?" (src/components/GeluktCard.tsx), from its line under the next lesson on the home, or
   * as the first card of "Herhaal vandaag" (`daily`: after the answer, the review starts).
   */
  | { name: 'gelukt'; daily?: boolean }
  /** Right after "Ja, gelukt": Bram with how many sentences were said at work (n), and the sentence (nl). */
  | { name: 'gelukt-done'; n: number; nl: string; daily?: boolean }
  /** "Laat zien hoe het gaat": the coach card (src/components/Certificate.tsx CoachCardScreen), from Settings › Taal en ik. */
  /** fromHelp: opened from "Voor je begeleider" on the Hulp tab (that tab stays lit). */
  | { name: 'kaart'; fromHelp?: boolean }
  /** "Ik ken dit al: korte check" (src/lib/instapCheck.ts): the 5 questions of a topic, and the end. */
  | { name: 'check'; unit: string; seed: number }
  | { name: 'check-result'; unit: string; right: number; total: number }
  /** "Luister op de werkvloer" (src/components/Scene.tsx): a sound scene, from its topic page. */
  | { name: 'scene'; id: string; url: string };

const HOME: View = { name: 'home' };

/**
 * What App keeps in history.state: the screen, and how many screens deep it is (0 = home). In the
 * first run every page has its own entry: `onb` is its step (src/lib/onboarding.ts stepIndex) and
 * `stack` how many entries lie above the first page (also the language list and the sector's
 * second step, src/lib/onbHistory.ts), so the first run can be unwound when it is done.
 */
interface Entry { view: View; depth: number; onb?: number; stack?: number }
const current = (): Entry | null => {
  const st = history.state as Partial<Entry> | null;
  return st && st.view ? (st as Entry) : null;
};
/** A screen a reload would not bring back: a lesson, its result and what follows it (the reminder
 *  offer too: its calendar file sends the learner away and back), the admin page. */
const passing = (v: View) => v.name === 'lesson' || v.name === 'result' || v.name === 'check' || v.name === 'check-result' || v.name === 'toets' || v.name === 'toets-result' || v.name === 'streak' || v.name === 'cert-earned' || (v.name === 'story' && !v.again) || v.name === 'keep' || v.name === 'admin'
  || v.name === 'samen' || (v.name === 'gesprek' && Boolean(v.after));
/** After a reload: back on the screen you were on, but a lesson or its result starts over at home. */
const restored = (): View => {
  const v = current()?.view;
  return !v || passing(v) ? HOME : v;
};
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
/** A coach link (?unit=pay) asks to open the path at that unit; read once at start. */
const linkedUnit = takeLinkedUnit();
// The first screen's own file, when it has one (src/lazyScreens.tsx): main.tsx renders once it is here,
// so the splash stays up meanwhile. 'stopped': the streak stopped, its page shows on the home first.
// Only a head start: whatever goes wrong here (the phone's save, the history) must never stop this
// file from loading, as a broken save did until 4 November 2026 (the splash stayed up for good).
try {
  needAtStart(adminRequested() ? 'admin' : coachesRequested() ? 'coaches' : linkedUnit ? 'home' : restored().name, stoppedToTell(loadProgress(), new Date()) ? 'stopped' : '');
} catch {
  // The first screen's file then loads when that screen opens.
}

/**
 * The saved progress, brought up to date for today: a free day covers one missed day; when the
 * streak stopped after a real break (stoppedToTell), `stopped` holds the lost streak so a calm
 * screen can say so once.
 */
function startProgress() {
  const saved = loadProgress();
  markProgressSeen();
  const { progress } = settleStreak(saved, new Date());
  // The first day on this phone (a notice only shows when it is newer: src/lib/notice.ts).
  return { progress: withFirstDay(progress, new Date()), stopped: stoppedToTell(saved, new Date()) ?? null };
}

/** How long the start waits for a file that neither comes nor fails before it offers "Try again". */
const STALLED_MS = 15_000;
/** The first visit: how long (from the page's start) the start screen shows before the language page. */
const INTRO_MS = 1800;
/** After the tap on the start button: the colleagues are up and Bram has waved. */
const WELCOME_MS = 1900;

export default function App() {
  const [start] = useState(startProgress);
  const [progress, setProgress] = useState(start.progress);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  // The countries the learner works and lives in (src/content/country.ts): set before anything
  // below reads the course.
  setRulesCountry(progress.country, homeOf(progress));
  // The start, counted once per device and without anything else (src/lib/count.ts): the first
  // tap on a device that has not begun the first run (a robot only opens the page). Not the
  // coaches' page or the owner's (#begeleiders, #beheer): a coach's look is not a new learner.
  useEffect(() => {
    // Opened through a link someone shared ("?via=collega", src/lib/count.ts countArrival).
    countArrival(typeof location === 'undefined' ? '' : location.search);
    if (coachesRequested() || adminRequested()) return;
    if (start.progress.onboarded) countFirstOpen(false);
    else return onFirstTap(() => countFirstOpen(true));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  /** "Je reeks is gestopt bij N": shown once on this open, before the path. */
  const [stopped, setStopped] = useState<number | null>(start.stopped);
  // An app left open overnight (a phone that keeps it in the background): brought up to date for
  // the new day when it comes back into view, as at the start.
  useEffect(() => {
    const onVis = () => {
      // (Not during a lesson: one begun yesterday still counts for yesterday when it is finished.)
      if (document.visibilityState !== 'visible' || viewRef.current.name === 'lesson') return;
      // (Another page of the app may have saved more since: that is what is brought up to date.)
      const now = progressFromOtherPage() ?? progressRef.current;
      const { progress: settled } = settleStreak(now, new Date());
      if (settled === progressRef.current) return;
      const told = stoppedToTell(now, new Date());
      setProgress(settled);
      if (told) setStopped(told);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);
  // The app open twice on this phone: what the other page saved is taken over at once, and when this
  // page comes back into view (one put to sleep in the background may miss the event).
  useEffect(() => {
    const takeOver = () => {
      const other = progressFromOtherPage();
      if (other) setProgress(other);
    };
    const onVis = () => { if (document.visibilityState === 'visible') takeOver(); };
    window.addEventListener('storage', takeOver);
    window.addEventListener('pageshow', takeOver);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('storage', takeOver);
      window.removeEventListener('pageshow', takeOver);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  /** The lesson just finished: the path scrolls to the next one and stamps this one in. */
  const [arrived, setArrived] = useState<string | null>(null);
  // From the intro page (?intro): the sneak preview, without the password page.
  const [access, setAccess] = useState<Access | null>(() => {
    const had = loadAccess();
    const a = accessFromIntro(had, location.search);
    if (a && !had) saveAccess(a);
    return a;
  });
  /** Back to the language from the next page: the list opens (the guess was seen). */
  const [langAgain, setLangAgain] = useState(false);
  /** Back from the sector to the password page: the accepted code is kept (not cleared). */
  const [gateAgain, setGateAgain] = useState(false);
  /** The code typed on the password page (this visit only): back in the field on the way back. */
  const typedCode = useRef('');
  /** A coach link to a topic outside the preview: the home offers its unlock (this visit). */
  const [lockedLink, setLockedLink] = useState<string | null>(null);
  // A lesson link's lesson (?les=, the word posters), waiting to open until the home is there
  // (after the first run, the history first steps back to its first entry).
  const [linkLesson, setLinkLesson] = useState<string | null>(null);
  /** "Bewaar je voortgang" on the home (src/lib/backupNudge.ts) was tapped: draw the home again. */
  const [, setNudgeTick] = useState(0);
  // Opened from the home screen: quietly ask the browser to keep the storage (and remember its answer).
  useEffect(() => { if (isInstalled()) void keepStorageAgain(); }, []);
  const grant = (given: Access, typed?: string) => {
    // Back on the password page, a smaller code typed after a bigger one keeps the bigger one.
    const a = higherAccess(access, given);
    // Unlocked from a locked topic (its unlock card): the topic (or home) it goes back to says so.
    const at = viewRef.current;
    if (a === 'full' && access !== 'full' && at.name === 'settings' && at.upgrade) setUnlocked(true);
    saveAccess(a);
    setAccess(a);
    setGateAgain(false);
    if (typed !== undefined) typedCode.current = typed;
  };
  const [view, setView] = useState<View>(() => adminRequested() ? { name: 'admin' } : linkedUnit ? HOME : restored());
  /** The full version was just unlocked: "De code is goed" on the topic or home it goes back to, a few seconds. */
  const [unlocked, setUnlocked] = useState(false);
  /** The unit to show first on the path (from a coach link), until the path has shown it. */
  const [focusUnit, setFocusUnit] = useState<string | null>(linkedUnit);
  /** Bumped when the system Back button is pressed in a lesson (the lesson asks before quitting). */
  const [lessonBack, setLessonBack] = useState(0);
  const viewRef = useRef(view);
  viewRef.current = view;
  // A new version is loaded only at a calm moment: past the first run, on a screen a reload brings back.
  const calmRef = useRef(false);
  /** Set while the app itself goes back out of a lesson, so that Back is not intercepted. */
  const leaving = useRef(false);
  /** "Waar woon je?" is shown in the place of a lesson: Back then just goes back, there is no lesson to pause. */
  const beforeLesson = useRef(false);
  /** The check on screen ("Ik ken dit al"): its questions, made once per start (view.seed). */
  const checkRun = useRef<{ key: string; exercises: Exercise[]; lesson: ReturnType<typeof checkLesson> } | null>(null);

  // The first run, one question per page: language, "Woman or man?" (help languages with gender),
  // password, sector (src/lib/onboarding.ts); 'done' is the app itself.
  const step: OnbStep = onboardingStep(progress, access, gateAgain);
  /** One page back in the first run. An accepted code is kept: it is never cleared on the way back. */
  const stepBack = () => {
    const to = previousStep(step, progress);
    if (to === 'language') {
      setLangAgain(true);
      if (access) setGateAgain(true);
      setProgress((p) => ({ ...p, onboarded: false }));
    } else if (to === 'gender') {
      if (access) setGateAgain(true);
      setProgress((p) => ({ ...p, gender: undefined, genderAsked: false }));
    } else if (to === 'read') {
      // "Lees je makkelijk in je eigen taal?" again (its answer stays until another is given).
      if (access) setGateAgain(true);
      setProgress((p) => ({ ...p, readAsked: undefined }));
    } else if (to === 'gate') {
      setGateAgain(true);
    } else if (to === 'sector') {
      setProgress((p) => ({ ...p, sector: undefined }));
    } else if (to === 'country') {
      setProgress((p) => ({ ...p, country: undefined }));
    }
  };
  // A new screen (outside a lesson, which sees to its own focus): when the focus was lost with the
  // button that led here, it goes to the screen's heading, so a screen reader says where you are
  // and Tab goes on from there, not from the top of the page. A screen that put the focus on a
  // button itself keeps it.
  // The work-rules notice is drawn in the place of the home (same view): a screen of its own here.
  const screenKey = `${view.name}|${'page' in view ? view.page ?? '' : ''}|${'unit' in view ? view.unit : ''}|${step}|${progress.rulesNotice ? 1 : 0}`;
  const firstScreen = useRef(true);
  useEffect(() => {
    if (firstScreen.current) { firstScreen.current = false; return; }
    if (view.name === 'lesson' || view.name === 'toets' || view.name === 'check') return;
    // A screen of a file of its own (src/lazyScreens.tsx) may draw its heading a moment later.
    let tries = 0;
    let t = 0;
    const look = () => {
      const now = document.activeElement;
      if (now && now !== document.body) return;
      // A first-run page's heading is the logo; its question says where you are.
      const h = document.querySelector<HTMLElement>('#root .onboarding-title') ?? document.querySelector<HTMLElement>('#root h1');
      if (!h) { if (++tries < 20) t = window.setTimeout(look, 100); return; }
      if (!h.hasAttribute('tabindex')) h.tabIndex = -1;
      h.focus({ preventScroll: true });
    };
    t = window.setTimeout(look, 0);
    return () => window.clearTimeout(t);
  }, [screenKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const onbRef = useRef({ step, back: stepBack });
  onbRef.current = { step, back: stepBack };
  /** A first-run page's back arrow: through the history when the page has its own entry (so the
   *  phone's Back and the arrow stay in step), else straight back. */
  const onbBack = () => {
    const at = current()?.onb ?? 0;
    if (at > 0 && at === stepIndex(step)) history.back();
    else stepBack();
  };

  /*
   * History: home is depth 0. Opening a screen pushes an entry, so the phone's Back button
   * returns to the previous screen instead of leaving the app. Screens that follow each other
   * without a way back (lesson → result → streak) replace their entry, so Back from the result
   * goes home and no junk entries pile up.
   */
  const go = (next: View) => {
    const cur = current();
    // In the first run ("Try one lesson first"), the lesson's entry stays part of that run.
    const onb = cur?.onb === undefined ? {} : { onb: cur.onb, stack: (cur.stack ?? 0) + 1 };
    history.pushState({ view: next, depth: (cur?.depth ?? 0) + 1, ...onb } satisfies Entry, '');
    setView(next);
  };
  const replace = (next: View) => {
    leaving.current = false;
    const cur = current();
    const onb = cur?.onb === undefined ? {} : { onb: cur.onb, stack: cur.stack };
    history.replaceState({ view: next, depth: cur?.depth ?? 0, ...onb } satisfies Entry, '');
    setView(next);
  };
  /**
   * Bottom bar. Route always goes to the home and Settings always to the Settings menu, from any
   * depth. The history is put back to [home] or [home, tab] (Hulp, Instellingen and Over sit one
   * level above the home), so the phone's Back from a tab returns home and never steps back into
   * the pages that were open before.
   */
  /** A tab tapped while the history walks back for an earlier tab: that walk lands on this one. */
  const tabWalk = useRef<{ to: Tab } | null>(null);
  const tabView = (t: Tab): View => (t === 'words' ? { name: 'words' } : t === 'me' ? { name: 'settings' } : t === 'about' ? { name: 'about' } : HOME);
  const tab = (t: Tab) => {
    // (A second tap before the walk back has landed: the walk lands on the tab tapped last.
    // Another walk would go on from the old depth, past the home and out of the app.)
    if (tabWalk.current) { tabWalk.current.to = t; return; }
    const next = tabView(t);
    const now = viewRef.current;
    if (now.name === next.name && !(now.name === 'settings' && (now.page || now.upgrade))) return;
    const depth = current()?.depth ?? 0;
    const land = (to: View) => {
      if (to.name === 'home') { replace(HOME); return; }
      // On the home: one entry above it; anywhere else this entry is already one above the home.
      if ((current()?.depth ?? 0) === 0) go(to);
      else replace(to);
    };
    // Deeper than one level above the home: walk the history back to depth 1 (or the home), then land.
    const target = next.name === 'home' ? 0 : 1;
    if (depth > target) {
      tabWalk.current = { to: t };
      // (Should no popstate come, tabs must not stay dead: the walk is let go after a second.)
      window.setTimeout(() => { tabWalk.current = null; }, 1000);
      const onPop = () => {
        window.removeEventListener('popstate', onPop);
        leaving.current = false;
        const to = tabView(tabWalk.current?.to ?? t);
        tabWalk.current = null;
        // Route tapped last, while walking to a tab one above the home: one more step, to the home.
        if (to.name === 'home' && (current()?.depth ?? 0) > 0) history.back();
        else land(to);
      };
      window.addEventListener('popstate', onPop);
      leaving.current = true;
      history.go(target - depth);
      return;
    }
    land(next);
  };
  /** Back to the previous screen (as the Back button would), or home when there is none. */
  // (A second tap before the first Back has landed, as a double tap on Continue, does nothing:
  // it would go one more screen back, or out of the app.)
  const goingBack = useRef(false);
  const back = () => {
    if (goingBack.current) return;
    if ((current()?.depth ?? 0) > 0) {
      goingBack.current = true;
      // (Cleared by the popstate; also after a moment, so Back never stays dead.)
      window.setTimeout(() => { goingBack.current = false; }, 1000);
      history.back();
    } else replace(HOME);
  };

  useEffect(() => {
    if (!current() && !adminRequested()) history.replaceState({ view: HOME, depth: 0 } satisfies Entry, '');
    const onPop = () => {
      goingBack.current = false;
      if (adminRequested()) return; // #beheer: the hashchange handler opens the admin page
      if ((viewRef.current.name === 'lesson' || viewRef.current.name === 'check' || viewRef.current.name === 'toets') && !leaving.current && !beforeLesson.current) {
        // Stay in the lesson or the test (put its entry back) and open its pause sheet.
        const lesson = viewRef.current;
        history.pushState({ view: lesson, depth: (current()?.depth ?? 0) + 1 } satisfies Entry, '');
        setLessonBack((n) => n + 1);
        return;
      }
      leaving.current = false;
      // First run: Back goes one page back (as the page's own back arrow does), never out of the app.
      const onb = onbRef.current;
      if (onb.step !== 'done') {
        const target = current()?.onb ?? 0;
        if (target < stepIndex(onb.step)) onb.back();
      }
      const v = current()?.view ?? HOME;
      // A finished lesson's entry was replaced by its result; never step back into a lesson.
      setView(v.name === 'lesson' || v.name === 'result' || v.name === 'streak' || v.name === 'cert-earned' || (v.name === 'story' && !v.again) || v.name === 'check' || v.name === 'check-result' ? HOME : v);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // First run: one history entry per page, so the phone's Back goes one question back (the
  // popstate handler above) instead of leaving the app halfway. When the run is done, the history
  // steps back to its first entry and the home takes that place: Back from the home leaves the app.
  useEffect(() => {
    if (adminRequested()) return;
    const cur = current();
    const at = cur?.onb ?? 0;
    const idx = stepIndex(step);
    if (step === 'done') {
      if (cur?.onb === undefined) return;
      const n = cur.stack ?? 0;
      if (n > 0) {
        leaving.current = true;
        const onPop = () => {
          window.removeEventListener('popstate', onPop);
          leaving.current = false;
          history.replaceState({ view: HOME, depth: 0 } satisfies Entry, '');
        };
        window.addEventListener('popstate', onPop);
        history.go(-n);
      } else {
        history.replaceState({ view: cur.view, depth: cur.depth } satisfies Entry, '');
      }
      return;
    }
    if (idx > at) history.pushState({ view: HOME, depth: 0, onb: idx, stack: (cur?.stack ?? 0) + 1 } satisfies Entry, '');
    else if (idx < at && cur) history.replaceState({ ...cur, onb: idx } satisfies Entry, '');
  }, [step]);

  /** "Voor begeleiders" straight from #begeleiders in the address (a coach's bookmark): no
   *  language choice or code first, it is a Dutch page for the coach. */
  const [coachDirect, setCoachDirect] = useState(coachesRequested);
  // The owner's hidden page opens with #beheer in the address.
  useEffect(() => {
    const onHash = () => {
      if (adminRequested()) setView({ name: 'admin' });
      setCoachDirect(coachesRequested());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  // The help language's texts load on demand (src/i18n/index.ts). Until they are here the splash
  // shows, so no screen ever renders without its help text; offline without a saved copy: retry.
  const [langTry, setLangTry] = useState(0);
  const [langFailed, setLangFailed] = useState(false);
  const langReady = isLanguageLoaded(progress.helpLang);
  useEffect(() => {
    if (langReady) return;
    let live = true;
    setLangFailed(false);
    ensureLanguage(progress.helpLang).then(
      () => { if (live) setLangTry((n) => n + 1); },
      // A file of an older version, gone after an update: the page reloads into the new one.
      (e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (live && !reloading) setLangFailed(true); }); },
    );
    return () => { live = false; };
  }, [progress.helpLang, langReady, langTry]);
  // "Eén app" (src/lib/oneApp.ts): a learner of the language course gets the work-rules lessons too,
  // so their file (the Dutch pack, which registers the rules course) loads in the background. The
  // screens stay in the help language. Without it, or offline, the topic pages are as before.
  /** What this learner gets (src/lib/learner.ts): the screens ask it, they do not conclude it from the track. */
  const me = learnerOf(progress, oneAppOn());
  /** "Herhaal vandaag": the day's review, as a lesson. */
  const dailyView = (): View => {
    const day = dayKey(new Date());
    return { name: 'lesson', lessonId: DAILY_ID, review: true, ids: me.review === 'rules' ? dailyRuleIds(progress.cards ?? {}, day) : (me.review === 'both' ? oneDailyIds : dailyIds)(progress.cards ?? {}, day) };
  };
  const [rulesHere, setRulesHere] = useState(() => isLanguageLoaded('nl'));
  useEffect(() => {
    if (!me.rulesBeside || rulesHere || !langReady) return;
    let live = true;
    ensureLanguage('nl').then(() => { if (live) setRulesHere(true); }, () => {});
    return () => { live = false; };
  }, [me.rulesBeside, rulesHere, langReady]);
  // A file that failed to load is not fetched again by the browser in this page: back online (or
  // on the retry button) the page reloads, which is quick and keeps everything.
  useEffect(() => {
    if (!langFailed) return;
    const back = () => location.reload();
    window.addEventListener('online', back);
    return () => window.removeEventListener('online', back);
  }, [langFailed]);
  // The learner's region (src/content/regio): its own file and its texts in the help language load
  // on demand, only while the regions are on (src/lib/region.ts). Until they are here the app works without them: the path
  // without the region's unit, the Hulp tab without the map. At start main.tsx waits for them.
  const [, setRegionTry] = useState(0);
  /** Bumped when the connection comes back after the region's file failed: it is asked again. */
  const [regionRetry, setRegionRetry] = useState(0);
  const regionHere = regionReady(progress.region, progress.helpLang);
  useEffect(() => {
    if (regionHere) return;
    let live = true;
    const again = () => { if (live) setRegionRetry((n) => n + 1); };
    ensureRegionFor(progress.region, progress.helpLang).then(
      () => { if (live) setRegionTry((n) => n + 1); },
      // Not loaded (offline, a bad connection): asked again when the connection comes back.
      () => { if (live) window.addEventListener('online', again, { once: true }); },
    );
    return () => { live = false; window.removeEventListener('online', again); };
  }, [progress.region, progress.helpLang, regionHere, regionRetry]);
  // The word pictures (their own files, loading since the start): every screen after the language page
  // has them. A new learner only waits for the small file of the first topics (src/pictures/firstTopics.ts).
  const picsHere = usePicturesHere();
  const picsReady = picsHere === 'all' || (picsHere === 'first' && firstPicturesEnough(progress.completed, view.name === 'lesson' ? view.lessonId : undefined));
  useEffect(() => {
    if (picsReady || !progress.onboarded) return;
    setLangFailed(false);
    loadPictures().catch((e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (!reloading) setLangFailed(true); }); });
  }, [picsReady, progress.onboarded, langTry]);
  // The "Zo werkt het hier" tips (their own file too, src/lib/tips.ts): the same wait, so no lesson
  // starts without its tip.
  const tipsReady = useTipsLoaded();
  useEffect(() => {
    if (tipsReady || !progress.onboarded) return;
    setLangFailed(false);
    loadTips().catch((e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (!reloading) setLangFailed(true); }); });
  }, [tipsReady, progress.onboarded, langTry]);
  // The lesson texts of the work and sector units (their own file, src/content/lessonTexts.ts):
  // like the help language's file, every screen waits for them (the first run's test asks their
  // words too). They load alongside from the start (src/main.tsx), so the wait is short.
  const textsReady = useLessonTextsLoaded();
  useEffect(() => {
    if (textsReady) return;
    setLangFailed(false);
    loadLessonTexts().catch((e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (!reloading) setLangFailed(true); }); });
  }, [textsReady, langTry]);
  // The Belgian lessons (their own file, src/content/taalBe loadBeTaal): only for a learner in
  // Belgium, who works or lives there (or with cards of the Belgian course from before a move), and every screen after the
  // first-run pages waits for them, so the Belgian course never shows as the Dutch one meanwhile.
  // main.tsx starts them for a returning learner in Belgium.
  const beHere = useSyncExternalStore(onBeTaal, beTaalLoaded, beTaalLoaded);
  const beWanted = progress.onboarded && (beTaalWanted() || Object.keys(progress.cards ?? {}).some(isTaalBeId));
  const beReady = beHere || !beWanted;
  useEffect(() => {
    if (beReady) return;
    setLangFailed(false);
    loadBeTaal().catch((e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (!reloading) setLangFailed(true); }); });
  }, [beReady, langTry]);
  // A lesson about living, before the learner said where they live (src/lib/home.ts), and after the
  // answer the same lesson as it is in that country: its entry takes the place of the one asked for.
  const ownLesson = view.name === 'lesson' && !view.admin && view.lessonId !== DAILY_ID ? view.lessonId : null;
  const askHome = ownLesson !== null && asksHome(progress, ownLesson);
  beforeLesson.current = askHome;
  const here = ownLesson !== null && !askHome && beReady ? lessonHere(ownLesson) : ownLesson;
  const lessonTwin = here !== ownLesson ? here : null;
  useEffect(() => {
    if (lessonTwin && view.name === 'lesson') replace({ ...view, lessonId: lessonTwin });
  }, [lessonTwin]);
  // The work translations of the sectors' own units (a file per sector in the build,
  // scripts/workSectors.ts): the home waits for the learner's own sector and the sectors of the
  // lessons they finished (loaded with the first screen, src/main.tsx), a lesson, a list or a
  // review for every sector (src/lib/workNeed.ts). The splash shows meanwhile, never English where
  // the help language belongs. Not on the first-run pages (step): they show none of these texts.
  const workNeed = progress.onboarded && step === 'done' ? workNeedFor(view.name, progress) : [];
  const workNeedKey = workNeed === 'all' ? 'all' : workNeed.join(' ');
  const [, setWorkTry] = useState(0);
  const workReady = isWorkSectorsLoaded(progress.helpLang, workNeed);
  useEffect(() => {
    if (workReady) return;
    let live = true;
    setLangFailed(false);
    ensureWorkSectors(progress.helpLang, workNeedKey === 'all' ? 'all' : (workNeedKey.split(' ').filter(Boolean) as SectorId[])).then(
      () => { if (live) setWorkTry((n) => n + 1); },
      (e: unknown) => { void recoverFromLoadError(e).then((reloading) => { if (live && !reloading) setLangFailed(true); }); },
    );
    return () => { live = false; };
  }, [progress.helpLang, workNeedKey, workReady, langTry]);
  // Every other sector file in the background once the first screen is up and the phone is idle,
  // so after a few seconds no screen waits any more (and, kept by the service worker, they are
  // there offline too: warmLanguageCache lets it keep the ones that came before it ran).
  useEffect(() => {
    if (!langReady || !workReady || isWorkSectorsLoaded(progress.helpLang, 'all')) return;
    return whenIdle(() => { ensureWorkSectors(progress.helpLang, 'all').then(() => { if (import.meta.env.PROD) warmLanguageCache(); }, () => {}); }, 300);
  }, [progress.helpLang, langReady, workReady]);
  // A file that neither comes nor fails (a connection that hangs): after a while the splash offers
  // "Try again" too (a reload), and still goes on by itself if the file comes after all.
  // Only a button: no reload when the connection comes back (that is for a file that failed), and
  // nothing left behind once the file is here.
  const waiting = !langReady || !textsReady || (progress.onboarded && (!picsReady || !tipsReady)) || !workReady || !beReady;
  const [stalled, setStalled] = useState(false);
  useEffect(() => {
    if (!waiting || langFailed) return;
    setStalled(false);
    const t = window.setTimeout(() => setStalled(true), STALLED_MS);
    return () => window.clearTimeout(t);
  }, [waiting, langFailed]);
  // The very first visit: the start screen (the four colleagues above the name) stays a moment, so a
  // new learner sees which app this is before the first question. Counted from the page's start, so
  // a slow phone that already showed it while loading waits no longer. Not in tests.
  const [introDone, setIntroDone] = useState(() => progress.onboarded || import.meta.env.MODE === 'test');
  useEffect(() => {
    if (introDone) return;
    const t = window.setTimeout(() => setIntroDone(true), Math.max(0, INTRO_MS - performance.now()));
    return () => window.clearTimeout(t);
  }, [introDone]);
  // The first open of the day in a browser that holds sound back until a tap (index.html, data-tap):
  // the name with a start button. The tap lets the colleagues come up, with the welcome sound.
  const [tapFirst, setTapFirst] = useState(() => document.documentElement.dataset.tap === '1');
  const startWelcome = () => {
    delete document.documentElement.dataset.tap;
    window.setTimeout(() => setTapFirst(false), WELCOME_MS);
  };
  const lang = getHelpLanguage(progress.helpLang, progress.gender);
  // The page's language is the help language (Dutch without one). The direction is set where the
  // layout is mirrored (the lesson player and the path), so Dutch never inherits right-to-left.
  // The language list itself is English (each language's own name carries its own lang).
  const onLanguageList = step === 'language';
  useEffect(() => {
    document.documentElement.lang = onLanguageList ? 'en' : lang ? langTag(lang.code) : 'nl';
    document.documentElement.dir = 'ltr';
  }, [lang, onLanguageList]);

  useEffect(() => { saveProgress(progress); }, [progress]);
  // Certificates: units finished before certificates existed (or put back from a backup) get today's date.
  useEffect(() => { setProgress((p) => earnCertificates(p, new Date())); }, [progress.completed]);
  calmRef.current = progress.onboarded && Boolean(access) && !passing(view);
  useEffect(() => { setReloadWhen(() => calmRef.current); }, []);
  // A new version found while the app was open loads with the next calm screen (src/lib/appUpdate.ts).
  useEffect(() => { screenChanged(); }, [view.name]);
  // The "code is right" line shows on the screen after the unlock card, then goes.
  const unlockedShown = unlocked && view.name !== 'settings';
  useEffect(() => {
    if (!unlockedShown) return;
    const t = window.setTimeout(() => setUnlocked(false), 6000);
    return () => window.clearTimeout(t);
  }, [unlockedShown]);
  // A lesson (or today's review) started: counted per lesson, so started, stopped (onQuit below) and
  // finished show where learners give up.
  // How long the open lesson is on screen (the time the app is out of view does not count): for
  // the band of minutes counted when it is finished.
  const lessonClock = useRef(startClock());
  useEffect(() => {
    const onVis = () => { lessonClock.current = document.visibilityState === 'visible' ? resumeClock(lessonClock.current) : pauseClock(lessonClock.current); };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);
  const lessonOpen = view.name === 'lesson' ? view.lessonId : null;
  /** When the open lesson started: one begun before midnight counts for that day (practisedAt). */
  const lessonStarted = useRef(new Date());
  useEffect(() => {
    lessonClock.current = startClock();
    lessonStarted.current = new Date();
    if (lessonOpen && !(view.name === 'lesson' && view.admin)) count('lesson-start', { lesson: lessonOpen });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonOpen]);
  // Learners from before "Herhaal vandaag" get cards for the words they already learned.
  useEffect(() => {
    if (!progress.cards) setProgress((p) => (p.cards ? p : { ...p, cards: seedCards(p.completed, dayKey(new Date())) }));
    // ... and, once, cards for the sentences of those lessons (they came later, lib/spaced.ts).
    else setProgress((p) => {
      const cards = p.cards && seedSentenceCards(p.cards, p.completed, dayKey(new Date()));
      return cards && cards !== p.cards ? { ...p, cards } : p;
    });
  }, [progress.cards]);
  useEffect(() => { setPreferredVoice(progress.voice); }, [progress.voice]);
  // Belgium: the Flemish cast (src/lib/voices.ts). Set while rendering, as the voices are picked then.
  setCastCountry(progress.country);
  // Set during render, not in an effect: a child's effect (an exercise that would say its word)
  // runs before the parent's, and must already know that sound is off.
  setQuietAudio(Boolean(progress.quiet));
  setReadAloudNow(readAloudOn(progress));
  // The phone's voice reads at an easier, normal pace in the work-rules track (lib/audio.ts).
  setDeviceRate(me.track);
  // "Tempo" (Settings): also set during render, for the same reason as the sound.
  setTempo(tempoOf(progress));
  const setQuiet = (quiet: boolean) => setProgress((p) => ({ ...p, quiet }));
  // A lesson's "Zeg het" (src/lib/chorus.ts): met, skipped or recorded. Stable, so the exercise tells it once.
  const onSpeak = useCallback((what: SpeakEvent) => setProgress((p) => afterSpeak(p, what)), []);
  useEffect(() => { applyTheme(progress.theme); }, [progress.theme]);
  useEffect(() => { applyTextSize(progress.textSize); }, [progress.textSize]);
  useEffect(() => { applyCalm(progress.calm); }, [progress.calm]);
  // "Spelmodus" (src/lib/play.ts): data-play on <html>, never with the calm screen.
  useEffect(() => { applyPlay(playOn(progress)); }, [progress.calm]); // eslint-disable-line react-hooks/exhaustive-deps
  // Also on `onboarded`: Back to the language page clears the setting (English shows there), and
  // picking the same language again must hide the English again, though helpLang did not change.
  useEffect(() => { applyEnglish(englishLangFor(progress.helpLang, progress.onboarded)); }, [progress.helpLang, progress.onboarded]);
  // A new screen starts at the top; Back from a topic to "Alle onderwerpen" goes back to where the
  // list was (a long list with the other sectors' topics).
  const scrollAt = useRef<Record<string, number>>({});
  useEffect(() => {
    const on = () => { scrollAt.current[viewRef.current.name] = window.scrollY; };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const lastScreen = useRef(view.name);
  useEffect(() => {
    const from = lastScreen.current;
    lastScreen.current = view.name;
    window.scrollTo(0, view.name === 'all' && from === 'topic' ? scrollAt.current.all ?? 0 : 0);
  }, [view.name]);
  // A preview never plays a later unit (e.g. via Back/Forward into an old entry): go home.
  useEffect(() => {
    if (view.name === 'lesson' && access && !lessonAllowed(view.lessonId, access)) replace(HOME);
  });

  // A coach link (?unit=pay) makes that unit the current block on the home, which marks it. In the
  // preview a unit outside the first one opens "Alle onderwerpen" at that unit instead, with its
  // "Volledige versie" note (the home's block stays as it was).
  // The link is kept on the phone (src/lib/unitLink.ts) until the first run is through and the
  // home has shown it, so a reload during the first run still lands on it.
  const linkHandled = useRef(false);
  useEffect(() => {
    if (!focusUnit || linkHandled.current || !access || step !== 'done') return;
    // A coach link names a rules unit by its Dutch id (?unit=r.loon): a learner in Belgium lands
    // on its Belgian twin, and the other way round (src/content/courses.ts rulesTwinHere).
    const twin = rulesTwinHere(focusUnit);
    if (twin !== focusUnit) { setFocusUnit(twin); return; }
    // A link to the other track's topic opens the same topic in the learner's own track ("Loon"
    // and "Loon en loonstrook", src/content/trackTwins.ts): a coach need not know who follows which.
    const own = trackTwin(focusUnit, me.track);
    if (own && own !== focusUnit) { setFocusUnit(own); return; }
    linkHandled.current = true;
    // A lesson link (?les=paint, the word posters): the lesson is taken here, once, and opened
    // below when its topic is this learner's and allowed (src/lib/unitLink.ts).
    const linkedLesson = takeLinkedLesson();
    forgetLinkedLesson();
    const unit = findUnit(focusUnit);
    // A topic this app or this track does not have (the other track's topic without a twin): the
    // home stays on the learner's own block.
    if (!unit || trackOfId(unit.id) !== me.track) {
      setFocusUnit(null);
      forgetLinkedUnit();
      return;
    }
    // Outside the preview: never land on a locked topic. The home stays on its block (1.1) and
    // offers this topic's unlock.
    if (!unitAllowed(focusUnit, access)) {
      setFocusUnit(null);
      forgetLinkedUnit();
      setLockedLink(unit.id);
      return;
    }
    // The poster's lesson: straight into it (the topic becomes the home's block for afterwards).
    if (linkedLesson && unit.lessons.some((l) => l.id === linkedLesson) && isUnlocked(linkedLesson, progress.completed, access)) {
      setFocusUnit(null);
      forgetLinkedUnit();
      if (!unitDone(unit, progress.completed)) setProgress((p) => (p.currentUnit === unit.id ? p : { ...p, ...pickBlock(unit.id, p.completed) }));
      setLinkLesson(linkedLesson);
      return;
    }
    // A finished topic (to practise again): its topic page.
    if (unitDone(unit, progress.completed)) {
      setFocusUnit(null);
      forgetLinkedUnit();
      if (viewRef.current.name === 'home') go({ name: 'topic', unit: unit.id, focus: true });
      return;
    }
    setProgress((p) => (p.currentUnit === focusUnit ? p : { ...p, ...pickBlock(focusUnit, p.completed) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusUnit, access, step]);
  // The linked lesson opens once the home is there and the first run's history has stepped back
  // (leaving): opened before that, the step back would put the home over it again.
  useEffect(() => {
    if (!linkLesson || leaving.current || view.name !== 'home') return;
    setLinkLesson(null);
    go({ name: 'lesson', lessonId: linkLesson, review: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkLesson, view]);
  // The coach's locked topic is offered on the home until a lesson starts.
  useEffect(() => { if (view.name === 'lesson') setLockedLink(null); }, [view.name]);

  const setLang = (code: UiCode | null) => setProgress((p) => ({ ...switchTrack(p, code), onboarded: true }));
  /** The learner's track: the Dutch course, or the work-rules track with the screens in Dutch ('nl'). */
  const track = me.track;
  /** "Try one lesson first": lesson 1.1 (of the learner's track), its result, then the password page again. */
  // "No code?": the sneak preview (the first lesson of each theme), without a code; the code
  // for the full version can still be entered later (Settings, or a locked topic).
  const startFree = () => { typedCode.current = ''; grant('sample'); };
  /** Set when a lesson is finished with the code: is the reminder offer due (src/lib/keepOffered.ts)?
   *  The streak-1 milestone offers it on day 1 (so it is asked again at the end), but a learner who
   *  tried lesson 1.1 first already has that day's streak: for them it comes at the end of the
   *  first lesson with the code. Later: from the third day of practising, or with a certificate. */
  const keepDue = useRef<Parameters<typeof keepDueNow>[0] | null>(null);
  /** "Wat ken je al?" due when today's review ended: offered as one question after its result
   *  (the UX round, 19 December 2026: on day 2 "Herhaal vandaag" filled the home, so the test's
   *  line under the lesson had no room and the start test never came). */
  const toetsAfterReview = useRef<ToetsMoment | null>(null);
  /** The last lesson was outside the current block: the screens after it end on the route.
   *  Left the screens after a lesson another way (Back, the keep offer): forgotten. */
  const toRoute = useRef(false);
  // Left the screens after a lesson another way (the phone's Back): offered after the next one.
  useEffect(() => { if (['home', 'topic', 'all', 'settings', 'words', 'tips', 'about', 'socialmap', 'moredutch'].includes(view.name)) { keepDue.current = null; toRoute.current = false; toetsAfterReview.current = null; } }, [view.name]);
  /** The end of the screens after a lesson (result, certificate, milestone): home, or the offer. */
  const afterLesson = () => {
    const toets = toetsAfterReview.current;
    toetsAfterReview.current = null;
    if (toets && stopped === null && !askedToday(dayKey(new Date())) && toetsOffer(progress, new Date()) === toets) { replace({ name: 'toets-offer', moment: toets }); return; }
    const keep = keepDue.current;
    keepDue.current = null;
    if (keep && keepDueNow(keep)) { replace({ name: 'keep' }); return; }
    const route = toRoute.current;
    toRoute.current = false;
    if (route) tab('route'); else back();
  };
  /** On from a screen after a lesson: the next of the list (src/lib/afterLesson.ts), which takes
   *  the rest along, or the end. Also the way back of a certificate or pocket card
   *  opened from elsewhere: nothing waits then, so it is the end (afterLesson: back). */
  const onward = (after?: AfterStep[]) => {
    const step = nextAfter(after);
    if (!step) return afterLesson();
    replace(step.next.name === 'streak' ? step.next : { ...step.next, after: step.rest });
  };
  /** "Wat ken je al?" starts (counted without any result: only that it started, and which version).
   *  `instead`: from the offer's own page, which the test replaces (its end goes back home). */
  const startToets = (moment: ToetsMoment, instead = false) => {
    markAsked(dayKey(new Date()));
    count('toets-start', { lesson: versionOf(moment).toLowerCase() });
    (instead ? replace : go)({ name: 'toets', moment });
  };
  /** The home's question due now (HOME_CARDS), or null: at most one answered a day. */
  const homeCard = (): HomeCard | null => {
    if (askedToday(dayKey(new Date()))) return null;
    const lessonsDone = knownLessons(progress.completed);
    return firstDue(HOME_CARDS, {
      notice: () => noticeFor(progress, new Date()),
      bridge: () => bridgeDue(progress),
      // Only where the phone may lose the progress.
      nudge: () => nudgeDue(lessonsDone, nudgeRecord(), progressAtRisk(nudgeEnv())),
      reason: () => reasonDue(progress, lessonsDone),
    });
  };
  /** The page of a home question: the card with its answers. Each answer marks the day. */
  const offerCard = (card: HomeCard) => {
    const answered = (then: () => void) => () => { markAsked(dayKey(new Date())); then(); };
    if (card === 'notice') {
      const notice = noticeFor(progress, new Date());
      const seen = () => { if (notice) setProgress((p) => seeNotice(p, notice.id, new Date())); };
      return notice && <NoticeCard notice={notice} lang={lang} onMore={answered(() => { seen(); replace({ name: 'news' }); })} onOk={answered(() => { seen(); back(); })} />;
    }
    if (card === 'bridge') {
      const beside = me.rulesBeside && rulesHere;
      return (
        <BridgeOffer
          lang={lang}
          one={beside}
          // "Eén app": no switch of track, but a topic with its "Zo werkt het hier" lessons.
          onGo={answered(() => { setProgress((p) => seeBridge(p)); const unit = beside ? bridgeTopic(progress.completed) : undefined; replace(unit ? { name: 'topic', unit } : { name: 'settings', page: 'route' }); })}
          onLater={answered(() => { setProgress((p) => seeBridge(p)); back(); })}
        />
      );
    }
    const lessonsDone = knownLessons(progress.completed);
    if (card === 'nudge') {
      return (
        <BackupNudge
          lang={lang}
          onKeep={answered(() => { nudgeClosed(lessonsDone); replace({ name: 'settings', page: 'backup' }); })}
          onLater={answered(() => { nudgeClosed(lessonsDone); back(); })}
        />
      );
    }
    return <ReasonCard lang={lang} onDone={(ids, own) => answered(() => { setProgress((p) => withReasons(p, ids, own)); back(); })()} />;
  };
  const setSector = (sector: SectorChoice) => setProgress((p) => ({ ...p, sector }));
  /** "Waar woon je?": the lessons about living become that country's, and the region's come in or go out of the path. */
  const setHome = (choice: HomeChoice) => setProgress((p) => ({ ...p, ...homeFields(choice) }));
  /** Who learns for daily life says at the start where they live, not where they work: that country counts for both. */
  const setLifeHome = (choice: HomeChoice) => setProgress((p) => ({ ...p, ...homeFields(choice), country: homeFields(choice).home }));
  const setCountry = (country: Country) => setProgress((p) => ({ ...p, country }));
  /** The learner's region (src/content/regio), for its Sociale kaart on the Hulp tab (once its file is here). */
  const region = regionOf(progress.region);
  const mapLink = region ? <SocialMapLink region={region} lang={lang} onOpen={() => go({ name: 'socialmap' })} /> : undefined;
  /** Below the Hulp tab's own content (both tracks): "Meer Nederlands, buiten de app", then the region's map. */
  const hubAfter = (
    <>
      {me.learnsDutch && Boolean(progress.story?.n) && isStoryTextsLoaded(progress.helpLang) && <StoryLink lang={lang} onOpen={() => go({ name: 'stories' })} />}
      <MoreDutchLink lang={lang} onOpen={() => go({ name: 'moredutch' })} />
      {mapLink}
    </>
  );
  /** The Hulp tab. The work-rules track: who to call, and "Alle regels" (instead of the emergency phrases). */
  const hulpTab = () => (
    <>
      {me.help === 'whoToCall'
        ? <RulesHelp lang={lang} country={progress.country} onShelf={() => go({ name: 'tips' })} onCoach={() => go({ name: 'kaart', fromHelp: true })} after={hubAfter} />
        : <WordsHub lang={lang} onTips={() => go({ name: 'tips' })} onKlanken={() => go({ name: 'klanken' })} onColleague={() => go({ name: 'colleague' })} onCoach={() => go({ name: 'kaart', fromHelp: true })} after={hubAfter} />}
      <BottomNav current="words" onTab={tab} lang={lang} />
    </>
  );

  // "Het verhaal" in the help language: asked for when a lesson starts on a day with a new part, and
  // on the Hulp tab and the story's own screens (its row there comes once the texts are here).
  const [, setStoryHere] = useState(0);
  const wantStory = me.learnsDutch && Boolean(access) && !isStoryTextsLoaded(progress.helpLang)
    && (view.name === 'lesson' ? storyDue(progress, dayKey(new Date())) !== undefined : view.name === 'words' || view.name === 'story' || view.name === 'stories' ? Boolean(progress.story?.n) : false);
  useEffect(() => {
    if (!wantStory) return;
    let on = true;
    ensureStoryTexts(progress.helpLang).then(() => { if (on) setStoryHere((n) => n + 1); }, () => {});
    return () => { on = false; };
  }, [wantStory, progress.helpLang]);

  // "Keep lessons on this phone" (Settings → This phone): the current topic is kept by itself.
  useAutoOffline(progress, access);
  // The other screens' files, a few seconds after the start (each then opens at once, also offline later).
  useEffect(() => {
    const cancel = warmScreensLater();
    return cancel;
  }, []);
  // The recorded-voice index, unpacked once the first screen is up and the phone is idle (or at
  // once when a sound asks for it first): src/lib/audio.ts packedIndex.
  useEffect(() => {
    const cancel = whenIdle(unpackIndexSoon, 300);
    return cancel;
  }, []);

  // The warm welcome, with the first tap of the day (src/lib/welcome.ts).
  useEffect(() => {
    const stop = welcomeOnFirstTap();
    return stop;
  }, []);

  if (coachDirect && view.name !== 'admin') {
    // Back leaves the coaches' page for the app itself (a learner on this phone, or its first run).
    const leave = () => { history.replaceState({ view: HOME, depth: 0 } satisfies Entry, '', location.pathname + location.search); setCoachDirect(false); setView(HOME); };
    return <Coaches onBack={leave} lang={langReady && progress.onboarded ? lang : undefined} />;
  }
  if (tapFirst && !langFailed && !stalled && view.name !== 'admin') {
    return (
      <Splash enter lang={progress.helpLang}>
        <button type="button" className="boot-start" aria-label="Start" lang="nl" onClick={startWelcome}><svg viewBox="0 0 24 24" width="44" height="44" aria-hidden><path d="M8 4.5v15l12-7.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg></button>
      </Splash>
    );
  }
  if ((!langReady || !textsReady || (progress.onboarded && (!picsReady || !tipsReady || !beReady)) || !introDone) && view.name !== 'admin') return <Splash failed={langFailed || stalled} onRetry={() => location.reload()} lang={progress.helpLang} />;
  // The admin page opens lessons too: it waits for the lesson texts (a moment, they load from the start).
  if (view.name === 'admin' && !textsReady) return <Splash failed={langFailed || stalled} onRetry={() => location.reload()} lang={progress.helpLang} />;
  if (view.name === 'admin') {
    // A lesson from the list gets its own entry without #beheer, so Back (or its end) returns
    // to #beheer, whose hashchange opens this page again.
    const openLesson = (lessonId: string) => {
      const lesson: View = { name: 'lesson', lessonId, review: false, admin: true };
      history.pushState({ view: lesson, depth: 1 } satisfies Entry, '', location.pathname + location.search);
      setView(lesson);
    };
    return <Admin onLesson={openLesson} onBack={() => { history.replaceState({ view: HOME, depth: 0 } satisfies Entry, '', location.pathname); setView(HOME); }} />;
  }

  // First run, one question per page: the language (an app to learn Dutch can't start in Dutch;
  // "Ik spreek al (een beetje) Nederlands" is the last card of the list, the work-rules track), then
  // "Woman or man?" (only for a help language with gender, so the password page already uses the
  // right form), the password, then the sector. Every page has a back arrow to the one before
  // (and the phone's Back does the same). The admin page above stays reachable with #beheer.
  if (!progress.onboarded) return <Onboarding onDone={setLang} startWithList={langAgain} />;
  if (step === 'gender') {
    return (
      <GenderScreen
        lang={lang}
        onDone={(gender) => setProgress((p) => ({ ...p, gender, genderAsked: true }))}
        onBack={onbBack}
      />
    );
  }
  // "Lees je makkelijk in je eigen taal?" (help languages only): "Nee" turns "Voorlezen" on
  // (src/lib/readAloud.ts); Settings › Lessen › Voorlezen can change it later.
  if (step === 'read') {
    return (
      <ReadEasyScreen
        lang={lang}
        onDone={(easy) => setProgress((p) => ({ ...p, readAsked: true, readAloud: easy ? undefined : true }))}
        onBack={onbBack}
      />
    );
  }
  if (step === 'gate') {
    // Back here with a code that counts (also after a reload, when the typed code is gone): it
    // stays accepted, never "No code?" that would drop it. The sneak preview has no code to keep.
    const codeKept = gateAgain && access !== null && access !== 'sample';
    return (
      <Gate
        key={gateAgain ? 'again' : 'first'}
        lang={lang}
        onAccess={grant}
        onBack={onbBack}
        accepted={codeKept ? access : null}
        code={typedCode.current}
        onFree={codeKept ? undefined : startFree}
      />
    );
  }
  // Two steps of at most three cards; the first step's arrow goes back to the password page.
  if (step === 'sector') return <SectorScreen lang={lang} onDone={setSector} onBack={onbBack} />;
  // Last, right after the sector: "In welk land werk je?" (two cards; Settings can change it later).
  // The colour is not asked here: Settings > Weergave. The country is the last question, and the
  // end of the start as it is counted, once per device (src/lib/count.ts countStartDone; the
  // privacy statement says "tot en met het land").
  if (step === 'country') {
    const ended = <T,>(save: (choice: T) => void) => (choice: T) => { save(choice); countStartDone(); };
    return progress.sector === 'life'
      ? <HomeCountryScreen lang={lang} onDone={ended(setLifeHome)} onBack={onbBack} />
      : <CountryScreen lang={lang} onDone={ended(setCountry)} onBack={onbBack} />;
  }
  // Not a question: "use this one phone", a page with one button (there is no back end, so what a
  // learner does lives on this device). Not counted.
  if (step === 'phone') {
    return <OnePhoneScreen lang={lang} onDone={() => setProgress((p) => ({ ...p, phoneNotice: true }))} onBack={onbBack} />;
  }
  // A learner from before the gender question (or who switched to a help language with gender
  // later): asked once on its own page on opening the home, without a way back.
  if (view.name === 'home' && shouldAskGender(progress)) {
    return <GenderScreen lang={lang} onDone={(gender) => setProgress((p) => ({ ...p, gender, genderAsked: true }))} />;
  }
  // A learner from before the country question: asked once on opening the home, without a way back.
  if (view.name === 'home' && shouldAskCountry(progress)) {
    return progress.sector === 'life' ? <HomeCountryScreen lang={lang} onDone={setLifeHome} /> : <CountryScreen lang={lang} onDone={setCountry} />;
  }
  // The work-rules track, the first time it opens: "Goed om te weten" on its own page, once.
  if (view.name === 'home' && me.learnsRules && !progress.rulesNotice) {
    return <RulesNoticeScreen country={progress.country} lang={lang} onDone={() => setProgress((p) => ({ ...p, rulesNotice: true }))} />;
  }
  // The sector files of the work translations this screen shows (workNeed above): the splash until they are here.
  if (!workReady) return <Splash failed={langFailed || stalled} onRetry={() => location.reload()} lang={progress.helpLang} />;
  // From here on there is access (a code, or the sneak preview without one).
  const acc: Access = access ?? 'preview';

  switch (view.name) {
    case 'lesson': {
      const daily = view.lessonId === DAILY_ID;
      // The first lesson about living: "Waar woon je?" comes first, once (src/lib/home.ts). Then the
      // lesson as it is where they live (a Belgian or a Dutch one).
      if (askHome) return <HomeCountryScreen lang={lang} onDone={setHome} onBack={() => { leaving.current = true; back(); }} />;
      if (lessonTwin) return null;
      // Today's review of the learner's track: words (the language course) or questions (the rules course).
      const found = daily
        ? { lesson: me.review === 'rules' ? dailyRuleLesson(view.ids ?? []) : (me.review === 'both' ? oneDailyLesson : dailyLesson)(view.ids ?? [], progress.cards ?? {}, dayKey(new Date()), { extra: progress.reviewDay === dayKey(new Date()) }) }
        : playLesson(view.lessonId, progress.completed, dayNumber(dayKey(new Date())));
      // A preview never plays a later unit, whatever the progress or history says.
      if (!found || !isPlayable(found.lesson) || !lessonAllowed(view.lessonId, acc)) return null;
      const finish = ({ accuracy, review, right, total, words: results, skipped, made, almost, written, warm, points }: LessonResult) => {
        // Opened from #beheer: a look-through, so nothing is saved or counted; back to the list.
        if (view.admin) { leaving.current = true; back(); return; }
        const now = practisedAt(lessonStarted.current, new Date(), progress.lastDay);
        const today = dayKey(now);
        // The warm-up's cards first, as a review moves them; then the lesson's own words.
        const cards = warm ? applyReview(progress.cards ?? {}, reviewResults(results, warm), today, made, almost, written) : progress.cards ?? {};
        const next = earnCertificates(daily
          // (Its review day is the day it was started for, with that day's words: one begun at
          // 23:58 and finished after midnight leaves today's own review to do.)
          ? { ...completeDaily(progress, accuracy, now), reviewDay: dayKey(lessonStarted.current), cards: me.review === 'rules' ? applyReview(cards, results, today) : applyReview(cards, reviewResults(results, view.ids ?? []), today, made, almost, written) }
          : { ...completeLesson(progress, view.lessonId, accuracy, review, now), cards: found.lesson.steps?.length
            // A rules lesson: its questions get a card (by step id), for "Herhaal vandaag" of that track.
            ? addLessonItems(cards, gradedStepIds(found.lesson), results, today)
            : addLessonSentences(addLessonWords(cards, found.lesson.words, results, today, written), found.lesson.sentences, results, today) }, now);
        // The lesson's unit is the current block while it is unfinished (see src/lib/route.ts).
        // (A lesson done before, practised again, leaves the block where it is.)
        // ("Eén app": a lesson of "Zo werkt het hier" played from the language course leaves its path as it is.)
        if (!daily && !progress.completed[view.lessonId] && trackOfId(view.lessonId) === track) next.currentUnit = blockAfterLesson(progress.currentUnit, view.lessonId, next.completed);
        // "Wat ken je al?" left on its line under the lesson until its last day on offer: passed over (as "Later").
        if (!daily) { const passed = toetsAfterLesson(progress, next, now); if (passed !== next) next.toets = passed.toets; }
        // The pace (src/lib/pace.ts): a lesson of the language track, not today's review.
        const paced = !daily && me.learnsDutch && !found.lesson.steps?.length ? paceAfterLesson(progress.pace, right, total, today) : undefined;
        if (paced) {
          next.pace = paced.pace;
          // Many mistakes: what went wrong comes back in today's review already.
          if (paced.easier) next.cards = reviewSoon(next.cards ?? {}, results, today);
        }
        // "Wat vind je van Vloertaal?" (src/lib/feel.ts): after the 3rd and the 15th finished lesson,
        // a lesson done for the first time; not with "Wil je sneller?".
        // One question a screen: the first that is due, in the order of src/lib/momentOrder.ts.
        const due: { feel?: FeelAt } = {};
        const question = firstDue(RESULT_QUESTIONS, {
          faster: () => paced?.ask,
          feel: () => (due.feel = !daily && !progress.completed[view.lessonId] ? feelDue(Object.keys(next.completed).length) : undefined),
        });
        const askFaster = question === 'faster';
        if (paced?.ask && !askFaster) next.pace = { ...next.pace, asked: undefined };
        const feel = question === 'feel' ? due.feel : undefined;
        if (feel) markFeelAsked(feel);
        // "Spelmodus": the lesson's points join all the points (shown on the result).
        // A lesson without a mistake earns a bonus; the day's goal and the level move on.
        const played = points !== undefined ? finishPlayLesson(next, points, total > 0 && right === total, today) : undefined;
        setProgress(played?.next ?? next);
        if (played && (played.outcome.levelUp || played.outcome.dayGoal)) playSounds.levelUp();
        toetsAfterReview.current = daily ? toetsOffer(played?.next ?? next, now) : null;
        // The unit this lesson finished (its last open lesson): a certificate, shown after the result.
        const unitDone = daily ? undefined : unitJustDone(progress.completed, next.completed, view.lessonId, progress.certs);
        keepDue.current = access ? { days: next.days?.length ?? 0, cert: Boolean(unitDone) } : null;
        const minutes = clockMinutes(lessonClock.current);
        count(daily ? 'review-done' : 'lesson-done', daily ? { minutes } : { lesson: view.lessonId, minutes });
        if (unitDone) count('unit-done');
        // Do learners come back: the 1st, 2nd, 7th, 14th and 28th day with a lesson, once per device.
        countDayMilestones(next.days?.length ?? 0);
        // The first finished lesson: ask the browser to keep this site's storage (the progress).
        // (Its answer is remembered: src/lib/backupNudge.ts reminds of a backup where it was no.)
        if (!daily && !Object.keys(progress.completed).length) void persistStorage();
        // Not granted (yet): ask again now and then, so the progress is not cleared with the cache.
        else void keepStorageAgain();
        // "Rustig scherm": no celebration of the day streak after a lesson (src/lib/calm.ts).
        const streakUp = streakWentUp(progress, next) && !calmOn(progress.calm) ? next.streak : undefined;
        // Words learned, or in the rules track rules learned (the rule cards of finished lessons).
        const before = learnedItems(track, progress.completed);
        const words = learnedItems(track, next.completed);
        // "Het verhaal": today's part, when its texts are here (asked for when the lesson started;
        // offline without them it simply comes another day).
        const storyReady = Boolean(access) && me.learnsDutch && isStoryTextsLoaded(progress.helpLang);
        // The finished topic's conversation. The story then waits for the next lesson: one of the two.
        const talk = me.learnsDutch && unitDone && hasGesprek(unitDone.id) ? unitDone.id : undefined;
        // The next lesson of the current block, for "Volgende:" on the result (none when the block
        // is finished: the home offers the choice of the next one).
        const upNext = daily ? undefined : routeNextLesson(next, acc);
        const nextWarm = upNext && me.learnsDutch && !lessonPace(next).easy ? warmUpFor(upNext, next.cards ?? {}, today) : undefined;
        // A lesson outside the current block (a finished topic, practised again): "Volgende" names
        // the route's lesson, so the screens after the result end on the route, not on that topic,
        // and the home's "just done" stamp (a lesson of the route) is left out.
        const lessonUnit = daily ? undefined : findLesson(view.lessonId)?.unit.id;
        const offRoute = Boolean(lessonUnit) && lessonUnit !== progress.currentUnit && lessonUnit !== next.currentUnit;
        toRoute.current = offRoute;
        if (!daily && !offRoute) setArrived(view.lessonId);
        // A review (today's, a mixed review, or a lesson done again) shows the words practised,
        // not "+0 new words", under a review title.
        const reviewing = daily || view.review || isMixLesson(found.lesson) || Boolean(found.lesson.repeat);
        replace({
          name: 'result', right, total, newWords: words - before, words, ...(played ? { play: played.outcome } : {}), after: afterLessonSteps({ talk, cert: unitDone?.id, story: storyReady && !talk ? storyDue(progress, today) : undefined, streakUp }),
          kind: daily ? 'daily' : reviewing ? 'review' : 'lesson',
          repeated: daily ? wordResultCount(results) || (found.lesson.steps?.length ?? found.lesson.words.length) : reviewing ? wordResultCount(results) || found.lesson.words.length : undefined,
          stronger: daily ? strongerCount(cards, next.cards) : undefined,
          // What stayed: words last practised two weeks ago or longer, how many still known (language track).
          kept: daily && me.learnsDutch ? keptCount(cards, results) : undefined,
          // Still due after today's review, only for who was away 2 days or more ("they come in the
          // next days"): a learner who practises every day and learns many words a day would read
          // a growing number every day, as if they were behind.
          waiting: daily && progress.lastDay && (daysBetween(progress.lastDay, today) >= 2 || restedYesterday(progress, today)) ? dueIds(next.cards ?? {}, today, track).length || undefined : undefined,
          next: upNext?.id,
          // About how long that lesson takes ("± 6 min", src/lib/lessonTime.ts), built as it will be
          // played: sound, sector, speaking practice and the pace after this lesson.
          nextMinutes: upNext ? lessonMinutes(upNext, { quiet: Boolean(next.quiet), sector: next.sector, speak: me.learnsDutch && speakingOn(), ...(me.learnsDutch ? lessonPace(next) : {}), warm: nextWarm && warmUpLesson(nextWarm) }) : undefined,
          skipped: skipped || undefined,
          askFaster: askFaster || undefined,
          feel,
          easier: paced?.easier || undefined,
          // "Oefen samen": after a lesson of the language track with chats (not after the very
          // first lesson: that result stays calm, Xavier, 23 December 2026).
          samen: !daily && Object.keys(progress.completed).length > 0 && rowFits('samen', question) && me.learnsDutch && hasSamen(found.lesson) ? view.lessonId : undefined,
          // A rules lesson: its "Onthoud" line under the numbers.
          remember: daily ? undefined : found.lesson.rule?.remember,
          // "Probeer het vandaag op je werk": after a lesson's first time, once a day, in both
          // tracks (lib/workTry.ts); not while "Wil je sneller?" needs the room.
          workTry: daily || reviewing || !rowFits('workTry', question) ? undefined : workTryFor(view.lessonId, !progress.completed[view.lessonId], today, progress.sector === 'life'),
        });
      };
      return (
        <LessonPlayer
          key={view.lessonId}
          lesson={found.lesson}
          review={view.review}
          lang={lang}
          backSignal={lessonBack}
          quiet={Boolean(progress.quiet)}
          onQuiet={setQuiet}
          readAloud={readAloudOn(progress)}
          onQuit={({ step, steps }) => {
            if (!view.admin) count('lesson-quit', { lesson: view.lessonId, quarter: quarterOf(step, steps) });
            leaving.current = true;
            back();
          }}
          onFinish={finish}
          resumable={!daily}
          breather={daily && me.learnsDutch}
          // Many old words waiting: a new lesson starts with a few of them (not the shorter lesson after many mistakes).
          warm={!daily && me.learnsDutch && !view.review && !view.admin && !progress.completed[view.lessonId] && !lessonPace(progress).easy ? warmUpFor(found.lesson, progress.cards ?? {}, dayKey(new Date())) : undefined}
          fresh={Boolean(view.fresh)}
          sector={progress.sector}
          sayings={Boolean(progress.completed[SAYINGS_FROM])}
          report={testerMode(access)}
          reportHint={explainReport(access, me.readsDutch)}
          {...(daily || !me.learnsDutch ? {} : lessonPace(progress))}
          // "Zeg het samen" and Bram's "Fouten mogen" (src/lib/chorus.ts), the owner's request, 5 November 2026.
          speakTogether={chorusDue(progress)}
          speakBrave={braveLine(progress, Object.keys(progress.completed).length)}
          onSpeak={onSpeak}
        />
      );
    }
    case 'result':
      return (
        <Result
          right={view.right}
          total={view.total}
          newWords={view.newWords}
          words={view.words}
          repeated={view.repeated}
          stronger={view.stronger}
          kept={view.kept}
          waiting={view.waiting}
          skipped={view.skipped}
          kind={view.kind}
          remember={view.remember}
          next={view.next ? nextTitle(view.next, lang, view.nextMinutes) : undefined}
          lang={lang}
          onDone={() => onward(view.after)}
          easier={view.easier}
          onFaster={view.askFaster ? (yes) => setProgress((p) => setFaster(p, yes, dayKey(new Date()))) : undefined}
          onFeel={view.feel ? (face) => countFeel(view.feel!, face) : undefined}
          onSamen={view.samen ? () => replace({ name: 'samen', lessonId: view.samen!, after: view.after }) : undefined}
          workTry={view.workTry}
          play={view.play}
        />
      );
    case 'story': {
      const today = dayKey(new Date());
      const on = view.again ? back : () => onward(view.after);
      return (
        <StoryScreen
          key={view.part}
          n={view.part}
          again={view.again}
          lang={lang}
          onSeen={() => setProgress((p) => storyRead(p, view.part, today))}
          onLater={view.again ? undefined : () => { setProgress((p) => storyLater(p, today)); on(); }}
          onDone={on}
          onBack={view.again ? back : undefined}
        />
      );
    }
    case 'stories':
      return (
        <>
          <StoryList read={progress.story?.n ?? 0} lang={lang} onBack={back} onOpen={(part) => go({ name: 'story', part, again: true })} />
          <BottomNav current="words" onTab={tab} lang={lang} />
        </>
      );
    case 'streak':
      return (
        <Milestone
          streak={view.streak}
          lang={lang}
          onDone={afterLesson}
          days={workWeek(progress, new Date())}
          best={bestStreak(progress)}
          freezes={progress.freezes ?? 0}
        />
      );
    case 'keep':
      return <KeepScreen lang={lang} onDone={back} />;
    case 'cert-earned':
    case 'certificate': {
      const unit = findUnit(view.unit);
      if (!unit) return null;
      const day = progress.certs?.[unit.id] ?? dayKey(new Date());
      // After "Certificaat behaald", the day-streak milestone still follows (once per day).
      const on = () => onward(view.after);
      return view.name === 'cert-earned' ? (
        <CertEarned unit={unit} day={day} lang={lang} sector={progress.sector} completed={progress.completed} region={progress.region} onView={() => replace({ name: 'certificate', unit: unit.id, after: view.after, earned: true })} onLater={on}
          onPocket={() => replace({ name: 'pocket', unit: unit.id, after: view.after })}
          onColleague={colleagueAtCertificate(progress) ? () => replace({ name: 'colleague', after: view.after ?? [] }) : undefined} />
      ) : (
        <CertificateScreen unit={unit} day={day} lang={lang} sector={progress.sector} completed={progress.completed} region={progress.region} onBack={on} onNext={view.earned ? on : undefined} />
      );
    }
    case 'pocket': {
      const unit = findUnit(view.unit);
      // From "Certificaat behaald": the day-streak milestone still follows.
      return unit ? <PocketCardScreen unit={unit} lang={lang} sector={progress.sector} region={progress.region} onBack={() => onward(view.after)} /> : null;
    }
    case 'all':
      return (
        <>
          <AllTopics progress={progress} lang={lang} access={acc} onBack={back} onOpen={(unit) => go({ name: 'topic', unit, fromAll: true })} />
          <BottomNav current="route" onTab={tab} lang={lang} />
        </>
      );
    case 'topic': {
      const unit = findUnit(view.unit);
      if (!unit) return null;
      return (
        <>
          <TopicPage
            key={unit.id}
            unit={unit}
            rulesTwin={me.rulesBeside && rulesHere ? rulesTwinOf(unit.id) : undefined}
            progress={progress}
            lang={lang}
            access={acc}
            focus={view.focus}
            onBack={back}
            onAll={view.fromAll ? back : () => go({ name: 'all' })}
            onStart={(lessonId, review) => go({ name: 'lesson', lessonId, review })}
            onRestart={(lessonId) => go({ name: 'lesson', lessonId, review: false, fresh: true })}
            onCertificate={(id) => go({ name: 'certificate', unit: id })}
            onUpgrade={() => go({ name: 'settings', upgrade: true })}
            onCheck={(id) => go({ name: 'check', unit: id, seed: Date.now() >>> 0 })}
            onUndoCheck={(id) => setProgress((p) => { const u = findUnit(id); return u ? undoCheck(p, u) : p; })}
            onTalk={me.learnsDutch && hasGesprek(unit.id) ? () => go({ name: 'gesprek', unit: unit.id }) : undefined}
            onScene={(id, url) => go({ name: 'scene', id, url })}
            unlocked={unlockedShown}
          />
          <BottomNav current="route" onTab={tab} lang={lang} />
        </>
      );
    }
    case 'tips':
      // The work-rules track: "Alle regels", the rule cards of its finished lessons.
      return me.help === 'whoToCall'
        ? <RulesShelf progress={progress} lang={lang} onBack={back} />
        : <Tips progress={progress} lang={lang} onBack={back} access={acc} />;
    case 'about':
      return (
        <>
          {/* The coaches' page lists the language course's topics: not offered in the work-rules track. */}
          <About lang={lang} onCoaches={me.learnsRules ? undefined : () => go({ name: 'coaches' })} onNews={() => go({ name: 'news' })} />
          <BottomNav current="about" onTab={tab} lang={lang} />
        </>
      );
    case 'coaches':
      return <Coaches onBack={back} lang={lang} />;
    case 'colleague':
      // From the first certificate: on as after the pocket card (the streak milestone, or onward).
      return <ColleagueCard lang={lang} onBack={view.after ? () => onward(view.after) : back} />;
    case 'klanken':
      return <KlankOverview lang={lang} onBack={back} onOpen={(id) => go({ name: 'klank', id })} />;
    case 'klank':
      return <KlankPage id={view.id} lang={lang} onBack={back} />;
    case 'scene':
      return <SceneScreen id={view.id} url={view.url} lang={lang} onBack={back} onDone={back} />;
    case 'news':
      return <News onBack={back} lang={lang} />;
    case 'mywords':
      return (
        <>
          <MyWords completed={progress.completed} cards={progress.cards} lang={lang} onBack={back} />
          <BottomNav current="route" onTab={tab} lang={lang} />
        </>
      );
    case 'gesprek': {
      const on = () => (view.after ? onward(view.after) : back());
      return <Gesprek key={view.unit} unitId={view.unit} lang={lang} onBack={on} onDone={on} />;
    }
    case 'samen': {
      // From a lesson's result: back and "Klaar" go on to the certificate or the streak milestone.
      const on = () => onward(view.after);
      const dialogues = samenDialogues(findLesson(view.lessonId, 'taal')?.lesson);
      if (!dialogues.length) return null;
      return <Samen dialogues={dialogues} lang={lang} onBack={on} onDone={on} />;
    }
    case 'settings': {
      const up = view.up ?? 0;
      return (
        <>
          <Settings
            progress={progress}
            lang={lang}
            page={view.page ?? (view.upgrade ? 'unlock' : undefined)}
            onPage={(page) => (page === 'toets' ? go({ name: 'toets-page' }) : page === 'kaart' ? go({ name: 'kaart' }) : go({ name: 'settings', page, up: up + 1 }))}
            onReturn={(steps = 1) => (up >= steps ? history.go(-steps) : back())}
            onLang={setLang}
            onGender={(gender) => setProgress((p) => ({ ...p, gender, genderAsked: true }))}
            onSector={setSector}
            onHome={setHome}
            onCountry={setCountry}
            onTheme={(theme) => setProgress((p) => ({ ...p, theme }))}
            onSfeer={(sfeer) => setProgress((p) => withSfeer(p, sfeer))}
            onTextSize={(textSize) => setProgress((p) => ({ ...p, textSize }))}
            onReadAloud={(on) => { if (on) setSayHidden(false); setProgress((p) => ({ ...p, readAloud: on ? true : undefined })); }}
            onVoice={(voice) => setProgress((p) => ({ ...p, voice }))}
            onQuiet={setQuiet}
            onTempo={(tempo) => setProgress((p) => ({ ...p, tempo }))}
            onFaster={(on) => setProgress((p) => setFaster(p, on))}
            onReset={() => {
              // Keep the help language, look, voice, sound, tempo, sector, region and gender (the code is
              // stored apart and stays too); only learning progress is wiped (and lessons in
              // progress). So the app goes on at the home, not at the language list again.
              clearSave();
              forgetCertName();
              void forgetVoices();
              // And the first recordings of "Toen en nu" (src/lib/firstVoice.ts), 5 November 2026.
              void forgetFirstVoices();
              setProgress((p) => ({
                ...emptyProgress, onboarded: p.onboarded, helpLang: p.helpLang, theme: p.theme, voice: p.voice, quiet: p.quiet,
                sector: p.sector, region: p.region, country: p.country, home: p.home, rulesNotice: p.rulesNotice, textSize: p.textSize, tempo: p.tempo, gender: p.gender, genderAsked: p.genderAsked,
                // "Voorlezen" is a setting too (src/lib/readAloud.ts).
                readAloud: p.readAloud, readAsked: p.readAsked,
                // The first day and the notices seen stay: wiping the lessons does not make old notices new.
                firstDay: p.firstDay, noticesSeen: p.noticesSeen,
                // "Sneller leren" is a setting: it stays (the count of lessons starts again).
                pace: p.pace?.faster ? { faster: true, tempoBefore: p.pace.tempoBefore, asked: p.pace.asked } : undefined,
              }));
              tab('route');
            }}
            onRestore={(next) => setProgress(next)}
            access={acc}
            onAccess={grant}
            onCertificate={(unit) => go({ name: 'certificate', unit })}
          />
          <BottomNav current="me" onTab={tab} lang={lang} />
        </>
      );
    }
    case 'check': {
      const unit = findUnit(view.unit);
      // Only while the check is offered (a history entry or a reload cannot start one otherwise).
      if (!unit || !checkOffered(progress, unit)) return null;
      const key = `${unit.id}:${view.seed}`;
      if (checkRun.current?.key !== key) checkRun.current = { key, exercises: checkExercises(unit, view.seed, Boolean(progress.quiet)), lesson: checkLesson(unit) };
      const run = checkRun.current;
      return (
        <LessonPlayer
          key={key}
          lesson={run.lesson}
          exercises={run.exercises}
          review={false}
          lang={lang}
          backSignal={lessonBack}
          quiet={Boolean(progress.quiet)}
          onQuiet={setQuiet}
          readAloud={readAloudOn(progress)}
          onQuit={() => { leaving.current = true; back(); }}
          // Nothing is kept yet: ticking off is the learner's choice on the next screen.
          onFinish={({ right, total }) => replace({ name: 'check-result', unit: unit.id, right, total })}
          sector={progress.sector}
          check
        />
      );
    }
    case 'check-result': {
      const unit = findUnit(view.unit);
      if (!unit) return null;
      return (
        <CheckResult
          unit={unit}
          right={view.right}
          total={view.total}
          lang={lang}
          onMark={() => {
            // Only after a passed check, and only once (a second tap, a history entry: nothing more).
            if (checkPassed(view.right) && checkOffered(progress, unit)) setProgress((p) => recordCheck(p, unit, new Date()));
            back();
          }}
          onLessons={back}
        />
      );
    }
    case 'toets':
      return (
        <ToetsPlayer
          key={view.moment}
          moment={view.moment}
          lang={lang}
          backSignal={lessonBack}
          onQuit={() => { leaving.current = true; back(); }}
          onDone={({ tally, voice, durf }) => {
            const moment = view.moment;
            // "Durf je dit?" goes with the run, on this phone only; the count below never has it.
            setProgress((p) => recordToets(p, moment, tally, new Date(), undefined, durf));
            // The recording stays on this phone only (src/lib/toetsVoice.ts), for "Jij toen / Jij nu".
            if (voice) void keepVoice(moment, voice);
            count('toets-done', { lesson: versionOf(moment).toLowerCase() });
            replace({ name: 'toets-result', moment });
          }}
        />
      );
    case 'toets-result': {
      const t = progress.toets;
      const now = view.moment === 'eind' ? t?.eind : t?.instap;
      if (!now) return null;
      return <ToetsResult moment={view.moment} now={now} before={view.moment === 'eind' ? t?.instap : undefined} lang={lang} onDone={back} />;
    }
    case 'kaart':
      return (
        <>
          <CoachCardScreen progress={progress} lang={lang} onBack={back} />
          <BottomNav current={view.fromHelp ? 'words' : 'me'} onTab={tab} lang={lang} />
        </>
      );
    case 'toets-page':
      return (
        <>
          <ToetsPage progress={progress} lang={lang} onBack={back} onStart={startToets} />
          <BottomNav current="me" onTab={tab} lang={lang} />
        </>
      );
    case 'socialmap':
      // Back from a region switched off meanwhile (or its file not here): the Hulp tab.
      if (region) return (
        <>
          <SocialMap region={region} lang={lang} onBack={back} />
          <BottomNav current="words" onTab={tab} lang={lang} />
        </>
      );
      return hulpTab();
    case 'moredutch':
      return (
        <>
          <MoreDutch lang={lang} country={progress.country} onBack={back} />
          <BottomNav current="words" onTab={tab} lang={lang} />
        </>
      );
    case 'words':
      return hulpTab();
    // The pages of the home's small lines (src/components/Route.tsx `lines`); no longer offered
    // (answered, or a history entry from before): the home.
    case 'gelukt-done':
      return (
        <>
          <GeluktDonePage n={view.n} nl={view.nl} lang={lang} onDone={view.daily ? () => replace(dailyView()) : back} />
          <BottomNav current="route" onTab={tab} lang={lang} />
        </>
      );
    case 'toets-offer':
    case 'gelukt':
    case 'offer':
    default:
      if (view.name === 'toets-offer' && stopped === null) {
        const moment = toetsOffer(progress, new Date());
        if (moment) {
          return (
            <>
              <ToetsOfferPage
                moment={moment}
                lang={lang}
                onBack={back}
                onDo={() => startToets(moment, true)}
                onLater={() => { markAsked(dayKey(new Date())); setProgress((p) => toetsLater(p, moment, new Date())); back(); }}
              />
              <BottomNav current="route" onTab={tab} lang={lang} />
            </>
          );
        }
      }
      if (view.name === 'offer' && stopped === null && homeCard() === view.card) {
        return (
          <>
            <HomeOfferPage lang={lang} onBack={back}>{offerCard(view.card)}</HomeOfferPage>
            <BottomNav current="route" onTab={tab} lang={lang} />
          </>
        );
      }
      if (view.name === 'gelukt') {
        const line = geluktDue(dayKey(new Date()));
        if (line) {
          return (
            <>
              <GeluktPage
                line={line}
                lang={lang}
                onBack={back}
                onAnswer={(worked) => {
                  const today = dayKey(new Date());
                  answerGelukt(worked ? 'ja' : 'nog-niet', today);
                  setNudgeTick((n) => n + 1);
                  if (!worked) { if (view.daily) replace(dailyView()); else back(); return; }
                  // "Ja, gelukt": the sentence goes into "Gelukt op het werk" (the progress), and a
                  // short moment says how many there are now (the owner's request, 5 November 2026).
                  setProgress((p) => addGelukt(p, line, today));
                  replace({ name: 'gelukt-done', n: geluktCount(addGelukt(progress, line, today)), nl: line.nl, daily: view.daily });
                }}
              />
              <BottomNav current="route" onTab={tab} lang={lang} />
            </>
          );
        }
      }
      if (stopped !== null) {
        return <StreakStopped streak={stopped} best={bestStreak(progress)} words={learnedItems(track, progress.completed)} lang={lang} onDone={() => setStopped(null)} />;
      }
      // "Wat ken je al?" (src/lib/toets.ts) and "Gelukt?" (src/lib/workTry.ts: a day after "Probeer
      // het vandaag op je werk", again the next day after "Nog niet") are small lines under the next
      // lesson since 4 November 2026 (verbeterplan fase 2), each leading to its own page; before,
      // each was a card in the lesson's place, so after the first lesson the home showed the test
      // and not lesson 1.2. Route shows a line only while there is room (at most 3 things to tap),
      // "Gelukt?" first; in the work-rules track "Over deze regels" comes last. With "Herhaal
      // vandaag" on the home there is often no room left (the UX round, 19 December 2026: on day 2
      // "Gelukt?" never came), so "Gelukt?" is also the first card of the review: a tap on
      // "Herhaal vandaag" asks it first, the review starts after the answer.
      // "Wat ken je al?" likewise comes after the review's result, as one question (toetsAfterReview).
      const today = dayKey(new Date());
      const gelukt = geluktDue(today);
      // The home's own questions (src/lib/momentOrder.ts HOME_CARDS) are a line too, one at a time and
      // at most one a day (the owner, 23 December 2026): the next lesson always stays in sight. The
      // start of "Wat ken je al?" (until lesson 3 only) goes before all but a notice.
      const asked = askedToday(today);
      const offered = asked ? null : toetsOffer(progress, new Date());
      const due = homeCard();
      const card = offered === 'instap' && due !== 'notice' ? null : due;
      const lines = [
        ...(gelukt && !card ? [{ id: 'gelukt', node: <GeluktLine line={gelukt} lang={lang} onOpen={() => go({ name: 'gelukt' })} /> }] : []),
        ...(offered && !card ? [{ id: 'toets', node: <ToetsHomeLine moment={offered} lang={lang} onOpen={() => go({ name: 'toets-offer', moment: offered })} /> }] : []),
        ...(dutchUi(lang) ? [{ id: 'rules', node: <RulesPathNote lang={lang} country={progress.country} /> }] : []),
      ];
      // "Eén app": the language course's review counts the rule questions of "Zo werkt het hier" too.
      const daily = Object.keys(progress.completed).length || progress.reviewDay
        ? (me.review === 'both' ? oneDailyCard(progress.cards ?? {}, dayKey(new Date()), progress.reviewDay) : dailyCard(progress.cards ?? {}, dayKey(new Date()), progress.reviewDay, track))
        : null;
      return (
        <>
          <TopBar
            done={doneToday(progress, new Date())}
            streak={currentStreak(progress, new Date())}
            words={learnedItems(track, progress.completed)}
            lang={lang}
            quiet={Boolean(progress.quiet)}
            onWords={track === 'taal' ? () => go({ name: 'mywords' }) : undefined}
          />
          {playOn(progress) && <PlayStrip progress={progress} today={dayKey(new Date())} lang={lang} />}
          <Route
            progress={progress}
            lang={lang}
            onStart={(lessonId, review) => go({ name: 'lesson', lessonId, review })}
            onRestart={(lessonId) => go({ name: 'lesson', lessonId, review: false, fresh: true })}
            onPick={(unit) => setProgress((p) => ({ ...p, ...pickBlock(unit, p.completed) }))}
            onAll={() => go({ name: 'all' })}
            daily={daily}
            arrived={arrived}
            onArrived={() => setArrived(null)}
            onDaily={() => go(gelukt ? { name: 'gelukt', daily: true } : dailyView())}
            access={acc}
            onUpgrade={() => go({ name: 'settings', upgrade: true })}
            focusUnit={focusUnit}
            onFocused={() => { setFocusUnit(null); forgetLinkedUnit(); }}
            lockedLink={lockedLink}
            note={<NoVoiceNote lang={lang} once />}
            lines={lines}
            unlocked={unlockedShown}
            offer={card ? <HomeOfferLine card={card} lang={lang} onOpen={() => go({ name: 'offer', card })} /> : undefined}
            offerWaits={card === 'reason' || card === 'bridge'}
          />
          <BottomNav current="route" onTab={tab} lang={lang} />
        </>
      );
  }
}

function nextTitle(id: string, lang: ReturnType<typeof getHelpLanguage>, minutes?: number) {
  const found = findLesson(id);
  return found ? { ...gloss(id, found.lesson.title, lang), id, minutes } : undefined;
}

/** "Eén app": the topic the offer at 80% opens: the last finished topic of the language course with
 *  "Zo werkt het hier" beside it, else the first that has it. */
function bridgeTopic(completed: Progress['completed']): string | undefined {
  const withRules = taalCourseUnits().filter((u) => rulesTwinOf(u.id));
  return [...withRules].reverse().find((u) => unitDone(u, completed))?.id ?? withRules[0]?.id;
}

function adminRequested(): boolean {
  return location.hash === '#beheer';
}

/** #begeleiders: the coaches' page, opened directly (see Coaches). */
function coachesRequested(): boolean {
  return typeof location !== 'undefined' && location.hash === '#begeleiders';
}
