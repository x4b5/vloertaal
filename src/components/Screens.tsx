import { BREATHER_MINUTES, breatherLikely } from '../lib/breather';
import { breakable } from '../lib/dutch';
import { stillMotion } from '../lib/calm';
import { LessonCelebration } from './Celebrate';
import { BramSays } from './BramSays';
import { Character } from './Characters';
import { resultLineFor } from '../lib/greeting';
import { aboutRules, aboutSections, CONTACT_EMAIL, PRO_TITLE, STORY_DATE } from '../content/about';
import { dateLocale, updateDate } from '../content/updateDate';
import { useUpdates } from '../content/updatesLive';
import type { CultureTip } from '../content/tipTypes';
import { taalTips, cutDutch } from '../lib/tips';
import { taalBeActive, tipNlOnly } from '../content/taalBe';
import { rightsTipNotes, tipBody } from '../lib/tipText';
import { BeNote } from './BeNote';
import { regionTips } from '../content/regio';
import { findLesson } from '../content/curriculum';
import { DAILY_MAX, showKept, type DailyCard } from '../lib/spaced';
import { Flag } from './Flag';
import { fillCount, fillN, getHelpLanguage, gloss, langMeta, languageMark, languageMeta, mapText, metaLanguage, NL_META, ui, uiCount, withoutN, type Bilingual, said, saidLang, langTag } from '../i18n';
import type { HelpLanguage, LangCode, UiCode, UiKey } from '../i18n/types';
import { levelOf, PERFECT_BONUS, type PlayOutcome } from '../lib/play';
import { helpRowsFor, helpShow, type HelpRow } from '../content/regels/help';
import { learnerCountry } from '../content/country';
import { dutchUi, rulesTrackOn } from '../lib/track';
import { NlPair } from './NlPair';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useMoreBelow } from './useMoreBelow';
import { applyEnglish } from '../lib/english';
import { isNextInCourse } from '../lib/exercises';
import type { Access } from '../lib/access';
import type { Progress } from '../lib/progress';
import { Bi, HelpText, isolateLatin } from './Bi';
import { InfoMore } from './InfoMore';
import { SourceNote } from './SourceNote';
import { LogoMark, Wordmark } from './Logo';
import { WordPicture } from '../pictures';
import { hasPicture } from '../lib/wordPicture';
import {
  AlertIcon,
  ArrowIcon,
  CalendarIcon,
  CallIcon,
  CrateIcon,
  CheckIcon,
  ChevronIcon,
  LifebuoyIcon,
  EarIcon,
  FlagIcon,
  RouteIcon,
  GearIcon,
  GlobeIcon,
  InfoIcon,
  SpeakerOffIcon,
  BubblesIcon,
  ChevronDownIcon,
} from './Icons';
import { SpeakButton } from './SpeakButton';
import { useVoices } from './useVoices';
import { voiceCreditLine, voiceCredits } from '../lib/voiceCredits';
import { setTesterSwitch, testerSwitch } from '../lib/report';
import { ChoiceCards } from './Choice';
import { phoneAskedRules, phoneDutchFirst, phoneHelpLang } from '../lib/langGuess';
import { CoachHubCard } from './CoachHubCard';
import { AbroadLine } from './AbroadLine';
import { useRuleHelp } from '../i18n/regelHulp';
import { FlameIcon } from './StreakArt';
import { PhraseList } from './Phrases';
import { KlankHubIcon } from './KlankScreens';
import { ChromeBack, ChromeHead } from './ChromeBack';
import { Crew } from './Crew';
import { MissingLanguage } from './MissingLanguage';
import { ScrollBox } from './ScrollBox';
import { pushSubStep } from '../lib/onbHistory';
import { HelpSay, useVoiceTip } from './HelpSay';
import { emojiIconId } from '../content/tipIcons';
import { PRIVACY_PATH } from '../lib/paths';
import { AboutFooter } from './AboutFooter';
import { aboutDutchRemembered, rememberAboutDutch } from '../lib/aboutDutch';
import { WorkTry } from './WorkTry';
import { GoFill } from './GoFill';
import { ViewportProbe } from './ViewportProbe';
import type { WorkTryLine } from '../lib/workTry';
import type { Face } from '../lib/feel';

/** The help languages in the list in alphabetical order of their English name (the line under each
 *  native name, and what the page is in before a language is chosen): Arabic, Bulgarian, Dari … */
const PICKER_ORDER = [...languageMeta].sort((a, b) => a.name.localeCompare(b.name, 'en'));

export function LanguagePicker({ current, onPick, showBeta = false, compact = false, lang, onMissing, none = false }: {
  /** "Eén app" (src/lib/oneApp.ts, Settings): a last row "Geen: ik spreek Nederlands" ('nl'), the
   *  help language off, as one more choice of the same list instead of a question of its own. */
  none?: boolean;
  /** First run: a last card "Is your language missing?" (src/lib/missingLang.ts). */
  onMissing?: () => void;
  /** The help language in use (Settings): the "in review" tag is written in it. */
  lang?: HelpLanguage;
  /** undefined = nothing chosen yet (first run). */
  current?: UiCode | null;
  onPick: (code: UiCode | null) => void;
  /** Mark translations still in review (Settings only; the first-run screen stays calm). */
  showBeta?: boolean;
  /** Smaller cards (Settings); the first-run screen has the big ones. */
  compact?: boolean;
}) {
  const betaHelp = lang?.ui.inReview ?? lang?.ui.beta;
  // The work-rules track reads in Dutch only: no English names under the languages.
  const dutch = dutchUi(lang);
  const option = (code: UiCode | null, native: string, english: string | null, dir?: 'ltr' | 'rtl', beta = false, englishHelp?: string) => (
    <button
      key={code ?? 'en'}
      type="button"
      className={`lang-btn ${current === code ? 'picked' : ''}`}
      onClick={() => onPick(code)}
      aria-pressed={current === undefined ? undefined : current === code}
    >
      <LangMark code={code} />
      <span className="lang-names">
        <span className="lang-native" lang={code ? langTag(code) : 'en'} dir={dir}>{native}</span>
        {/* With a help language chosen (Settings), the English name is support only: hidden
            with English off, like every other English line. */}
        {englishHelp
          ? <HelpText className="lang-en" text={englishHelp} lang={lang!} />
          : english !== null && <span className={`lang-en ${lang ? 'en-support' : ''}`} lang="en">{english}</span>}
        {beta && (
          <span className="lang-beta-tag">
            {betaHelp ? <HelpText className="lang-beta-help" text={betaHelp} lang={lang!} /> : <span className="lang-beta-help" lang="en">{ui('inReview').en}</span>}
            <span className={`lang-beta ${betaHelp ? 'en-support' : ''}`} lang="en">beta</span>
          </span>
        )}
      </span>
      {current === code && <CheckIcon size={20} className="lang-check" />}
    </button>
  );
  // One named group (the question), so a screen reader says what the list of languages is for.
  const ask = ui('chooseLanguage', lang);
  return (
    <div className={`lang-grid ${compact ? 'lang-grid-compact' : ''}`} role="group" aria-label={said(ask)}>
      {PICKER_ORDER.map((l) => option(l.code, l.nativeName, dutch ? null : l.name, l.dir, showBeta && !l.reviewed && !dutch))}
      {option(null, 'English', ui('englishOnly').en, 'ltr', false, lang?.ui.englishOnly)}
      {none && (
        <button key="nl" type="button" className={`lang-btn lang-btn-none ${current === 'nl' ? 'picked' : ''}`} onClick={() => onPick('nl')} aria-pressed={current === 'nl'}>
          <span className="lang-mark lang-mark-rules" aria-hidden><WordPicture id="w.contract" emoji="📘" size={26} /></span>
          <span className="lang-names">
            <span className="lang-native" lang="nl">Geen: ik spreek Nederlands</span>
            {!dutch && lang?.ui.noHelpLanguage && <HelpText className="lang-en" text={lang.ui.noHelpLanguage as string} lang={lang} />}
          </span>
          {current === 'nl' && <CheckIcon size={20} className="lang-check" />}
        </button>
      )}
      {/* Not a language: a dashed card on the whole width, after English. */}
      {onMissing && (
        <button key="missing" type="button" className="lang-btn lang-btn-missing" onClick={onMissing} lang="en">
          <span className="lang-mark" aria-hidden><GlobeIcon size={26} /></span>
          <span className="lang-names">
            <span className="lang-native">Is your language missing?</span>
            <span className="lang-en">Tell us which one</span>
          </span>
        </button>
      )}
    </div>
  );
}

/** The card for the work-rules track, on the guess page and under the language list. */
export const NL_SPEAK_SOME = 'Ik spreek al wat Nederlands';

/** The answers of "Hoe goed spreek je Nederlands?" (DutchLevel). */
export type DutchLevelId = 'not' | 'some' | 'good';
export const DUTCH_LEVEL_Q = 'Hoe goed spreek je Nederlands?';
export const DUTCH_LEVELS: readonly { id: DutchLevelId; nl: string; bars: number }[] = [
  { id: 'not', nl: 'Nog niet', bars: 0 },
  { id: 'some', nl: 'Een beetje', bars: 1 },
  { id: 'good', nl: 'Goed', bars: 3 },
];

/** Three bars, `n` of them full: how much Dutch (a picture for who reads little). */
function LevelBars({ n }: { n: number }) {
  return (
    <svg className="icon level-bars" viewBox="0 0 24 24" width={30} height={30} aria-hidden focusable="false">
      {[[5, 14], [12, 9], [19, 4]].map(([x, top], i) => (
        <path key={x} d={`M${x} 20V${top}`} stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" opacity={i < n ? 1 : 0.22} />
      ))}
    </svg>
  );
}

/**
 * "Hoe goed spreek je Nederlands?" after "Nederlands" in the language list (the owner, 19 December
 * 2026, C2 of the fresh-eyes round). In Dutch, every line with a Dutch speaker, and the question in
 * English small under it. "Nog niet" goes back to the list to choose a language for the
 * explanation (the language course needs one): who tapped "Nederlands" because they want to learn
 * it lands there. "Een beetje" and "Goed" start the work-rules track (all Dutch, read aloud).
 */
export function DutchLevel({ onBack, onPick }: { onBack: () => void; onPick: (level: DutchLevelId) => void }) {
  const nl = getHelpLanguage('nl') ?? metaLanguage(NL_META);
  return (
    <div className="screen onboarding sector-screen dutch-level max3-page">
      <ChromeHead onBack={onBack} />
      <div className="hero">
        <h1 className="hero-logo sector-logo"><LogoMark size={40} /><Wordmark /></h1>
      </div>
      <h2 className="onboarding-title sector-title" lang="nl">{DUTCH_LEVEL_Q}</h2>
      <p className="sector-hint" lang="en">How well do you speak Dutch?</p>
      <div className="onb-say"><SpeakButton text={DUTCH_LEVEL_Q} /></div>
      <ChoiceCards
        label={DUTCH_LEVEL_Q}
        onPick={onPick}
        options={DUTCH_LEVELS.map((l) => ({
          id: l.id,
          text: { en: l.nl, help: l.nl, lang: nl },
          picture: <LevelBars n={l.bars} />,
          next: true,
          extra: <SpeakButton text={l.nl} />,
        }))}
      />
    </div>
  );
}

/**
 * Beside a language's name: its flag where a flag is not sensitive, else a calm tile with a few
 * letters of its script, the same size (src/i18n/meta.ts LangMeta.flag says why). Decoration only.
 */
function LangMark({ code }: { code: UiCode | null }) {
  const mark = languageMark(code);
  const meta = code ? langMeta(code) : undefined;
  return (
    <span className="lang-mark" aria-hidden>
      {'flag' in mark
        ? <Flag className="lang-flag" flag={mark.flag} />
        : <span className="lang-sample" lang={code ? langTag(code) : 'en'} dir={meta?.dir}>{mark.sample}</span>}
    </span>
  );
}

/** The first screen of this open has shown its way in (once: Back to it shows it standing). */
let cameIn = false;

/** The name on its sign with the four colleagues behind it, as on the splash (src/components/Splash.tsx),
 *  which it takes over from: on the first screen it slides from the middle up to its place. */
function CrewSign() {
  const [first] = useState(!cameIn);
  useEffect(() => { cameIn = true; }, []);
  return (
    // An empty onClick: an iPhone reports a tap on a drawing only when something there listens, and
    // the welcome (src/lib/welcome.ts) waits for the first tap.
    <div className={`crew-sign ${first ? 'crew-sign-in' : ''}`} onClick={() => {}}>
      <Crew />
      <h1 className="crew-board"><Wordmark /></h1>
    </div>
  );
}

/**
 * First run, before anything else: the language you get help in (the owner's choice, 1 November
 * 2026: without it the rest is not clear). The phone's own languages give a guess ("Polski?"
 * [Yes] [Other language]); "Other language", or no guess, shows the list of all languages, each
 * name in its own script (the list is the one place with more than three choices), one under the
 * other in a box that scrolls inside (ScrollBox). Under the box, at the bottom of the screen,
 * "Ik spreek al (een beetje) Nederlands": the work-rules track (the owner's choice, 2 November 2026; before,
 * a page "Wat wil je leren?" came after the language). On a phone that puts Dutch first, the list
 * comes at once, with that card still at the bottom: the app is for people who learn Dutch first
 * (the owner, 10 December 2026). Only the link vloertaal.nl/?taal=nl puts the card on top. The
 * gender question, the sector and the country follow on their own pages (App.tsx).
 */
export function Onboarding({ onDone, guess = phoneHelpLang(), dutch = phoneDutchFirst(), rulesTop = phoneAskedRules(), startWithList = false }: {
  onDone: (code: UiCode | null) => void;
  /** The guessed help language (from navigator.languages); null = no guess, the list right away. */
  guess?: LangCode | null;
  /** The phone puts Dutch first (src/lib/langGuess.ts dutchFirst): the list at once, no guess page. */
  dutch?: boolean;
  /** The page asked for Werkregels (vloertaal.nl/?taal=nl): straight to "Hoe goed spreek je Nederlands?". */
  rulesTop?: boolean;
  /** Back from the next page: open on the list (the guess was already seen). */
  startWithList?: boolean;
}) {
  /** The phone puts Dutch first, or the page asked for Werkregels: the list at once. Not a
   *  question in Dutch: who does not read Dutch could not read it either (the owner, 9 November
   *  2026). Every name in the list is in its own script, so everyone finds their own. */
  const listNow = (dutch || rulesTop) && rulesTrackOn();
  const [list, setList] = useState(startWithList || !guess || listNow);
  /** "Hoe goed spreek je Nederlands?" open (its own page, with its own history entry). The link
   *  for Werkregels opens on it. */
  const [level, setLevel] = useState(() => Boolean(rulesTop && rulesTrackOn() && !startWithList));
  /** "Nog niet": back in the list without "Nederlands", to choose a language for the explanation. */
  const [notYet, setNotYet] = useState(false);
  /** "Hoe goed?" was opened from the guess page (its third card): "Nog niet" goes back there. */
  const levelFromGuess = useRef(false);
  useEffect(() => {
    if (!level) return;
    if (!(history.state as { level?: number } | null)?.level) pushSubStep({ level: 1 });
    const onPop = () => { if (!(history.state as { level?: number } | null)?.level) setLevel(false); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [level]);
  const closeLevel = () => ((history.state as { level?: number } | null)?.level ? history.back() : setLevel(false));
  /** "Is your language missing?" open (its own page, with its own history entry). */
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!missing) return;
    if (!(history.state as { missing?: number } | null)?.missing) pushSubStep({ missing: 1 });
    const onPop = () => { if (!(history.state as { missing?: number } | null)?.missing) setMissing(false); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [missing]);
  const closeMissing = () => ((history.state as { missing?: number } | null)?.missing ? history.back() : setMissing(false));
  // Nothing is chosen yet: the English stays next to every line.
  useEffect(() => { applyEnglish(null); }, []);
  // The list after the guess has its own history entry: the phone's Back returns to the guess.
  const hasGuess = Boolean(guess) && !listNow;
  useEffect(() => {
    if (!list || !hasGuess) return;
    if (!(history.state as { langList?: number } | null)?.langList) pushSubStep({ langList: 1 });
    const onPop = () => { if (!(history.state as { langList?: number } | null)?.langList) setList(false); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [list, hasGuess]);
  // "Other language": the tapped card is gone; the list's question gets the focus (a screen reader
  // reads it), as on a new page.
  useEffect(() => {
    if (!list) return;
    const now = document.activeElement;
    if (now && now !== document.body) return;
    const q = document.querySelector<HTMLElement>('#root .onboarding-title');
    if (!q) return;
    if (!q.hasAttribute('tabindex')) q.tabIndex = -1;
    q.focus({ preventScroll: true });
  }, [list]);
  // The guess page needs only its few strings (src/i18n/meta.ts): no pack to wait for.
  const gMeta = langMeta(guess);
  const g = gMeta ? getHelpLanguage(gMeta.code) ?? metaLanguage(gMeta) : undefined;
  if (missing) return <MissingLanguage onBack={closeMissing} onEnglish={() => onDone(null)} />;
  if (level) {
    return (
      <DutchLevel
        onBack={closeLevel}
        onPick={(l) => {
          if (l !== 'not') { onDone('nl'); return; }
          setNotYet(true);
          if (!levelFromGuess.current) setList(true);
          closeLevel();
        }}
      />
    );
  }
  if (list || !g) {
    return (
      <div className="screen onboarding max3-page onb-lang-list">
        {g && !listNow && <ChromeHead onBack={() => ((history.state as { langList?: number } | null)?.langList ? history.back() : setList(false))} />}
        <div className="hero hero-crew">
          <CrewSign />
          <p className="tagline" lang="en">{ui('appTagline').en}</p>
        </div>
        <h2 className="onboarding-title" lang="en">{ui('chooseLanguage').en}</h2>
        {/* The languages in a framed box that scrolls inside, with a scroll bar that is always
            there (the owner's request, 2 November 2026: a clear menu). */}
        <ScrollBox className="lang-box" moreLabel="More languages">
          <LanguagePicker onPick={onDone} onMissing={() => setMissing(true)} />
        </ScrollBox>
        {/* "Ik spreek al wat Nederlands" under the box, not in it: "Nederlands" on top of a list of
            help languages was confusing (the owner, 19 December 2026; on top since that morning,
            C2). The same words as the guess page's third card; left out after "Nog niet". */}
        {rulesTrackOn() && !notYet && (
          <div className="onb-nl-dock">
            <button type="button" className="lang-btn lang-btn-dutch" onClick={() => { levelFromGuess.current = false; setLevel(true); }}>
              <span className="lang-mark" aria-hidden><LevelBars n={2} /></span>
              <span className="lang-names">
                <span className="lang-native" lang="nl">{NL_SPEAK_SOME}</span>
                <span className="lang-en" lang="en">{ui('langGuessDutch').en}</span>
              </span>
              <ChevronIcon size={20} className="lang-check lang-go" />
            </button>
          </div>
        )}
        {/* For the coach or employer who opens vloertaal.nl first: where their page is, small and
            quiet under the choices (the fresh-eyes round, 19 December 2026: the start page had no
            link at all, and a coach could not tell whether it was for her). */}
        <p className="onb-pro-links" lang="nl" dir="ltr">
          <a href="/voor-begeleiders/">Begeleider of werkgever?</a>
          <span aria-hidden> · </span>
          <a href="/privacy/">Privacy</a>
        </p>
      </div>
    );
  }
  const q = g.dir === 'rtl' ? '\u061f' : '?';
  return (
    <div className="screen onboarding max3-page lang-guess">
      <div className="hero hero-crew">
        <CrewSign />
        {/* What the app is, in the guessed language (large), the English small under it. */}
        <p className="tagline onb-tagline"><Bi text={ui('appTagline', g)} /></p>
      </div>
      <h2 className="lang-guess-q">
        <span className="lang-guess-name" lang={langTag(g.code)} dir={g.dir}>{g.nativeName}{q}</span>
      </h2>
      {/* "Polski?" and its two answers, heard in that language (a recording, else the phone's voice). */}
      <div className="onb-say"><HelpSay text={`${g.nativeName}${q}`} lang={g} /></div>
      <ChoiceCards
        label={said(ui('chooseLanguage', g))}
        dir={g.dir}
        onPick={(id) => {
          if (id === 'yes') onDone(g.code);
          else if (id === 'dutch') { levelFromGuess.current = true; setLevel(true); }
          else setList(true);
        }}
        options={[
          { id: 'yes', text: ui('langGuessYes', g), picture: <CheckIcon size={30} />, extra: <HelpSay text={g.ui.langGuessYes} lang={g} /> },
          // A phone in the learner's own language shows this page, not the list with "Nederlands" on top
          // (the UX round, 19 December 2026: Marta tapped "Tak" and never saw the work rules).
          ...(rulesTrackOn() && !notYet ? [{ id: 'dutch' as const, text: ui('langGuessDutch', g), picture: <LevelBars n={2} />, next: true, extra: <HelpSay text={g.ui.langGuessDutch} lang={g} /> }] : []),
          { id: 'other', text: ui('langGuessOther', g), picture: <GlobeIcon size={30} />, next: true, extra: <HelpSay text={g.ui.langGuessOther} lang={g} /> },
        ]}
      />
    </div>
  );
}

/** Under "Jouw privacy" in About: the whole privacy statement, vloertaal.nl/privacy (in Dutch). */
function PrivacyLink({ lang }: { lang?: HelpLanguage }) {
  return (
    <a className="about-privacy-link" href={PRIVACY_PATH} target="_blank" rel="noopener">
      <NlPair nlFirst nl="Lees de privacyverklaring" nlClass="about-privacy-nl" text={ui('privacyLink', lang)} />
    </a>
  );
}

export function TopBar({ streak, words, lang, done = false, quiet = false, greeting, onWords }: {
  streak: number;
  /** "Mijn woorden" (src/components/MyWords.tsx): the word count opens the list (language course). */
  onWords?: () => void;
  /** Bram's one line beside the logo (HomeGreeting): the logo is his head, so he says it. */
  greeting?: React.ReactNode;
  /** "Without sound" is on: a small muted speaker beside the logo says so (not a button). */
  quiet?: boolean;
  /** Today has a finished lesson or review: the flame is lit. Until then a grey outline. */
  done?: boolean;
  /** Words learned so far (see learnedWords). */
  words: number;
  lang?: HelpLanguage;
  /** Not used any more (the flag left the home header); kept so older callers still compile. */
  onLanguage?: () => void;
}) {
  // The stats are a picture and a number; the unit is in the help language (when there is
  // room), and the spoken label says it in the help language (English only without one).
  const wordsText = fillCount('wordsLearnedN', words, lang);
  const wordsLabel = said(wordsText);
  const streakText = uiCount('dayStreak', streak, lang);
  const streakLabel = `${streak} ${said(streakText)}${!done && streak > 0 ? ` · ${said(ui('stillToDo', lang))}` : ''}`;
  const daysUnit = uiCount('daysUnit', streak, lang);
  const wordsUnit = uiCount('wordsUnit', words, lang);
  // Right to left (Arabic, Persian, Dari): the logo moves to the right, the stats and the flag to the left.
  return (
    <header className="topbar" dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      {/* The home's one heading: the name, for screen readers only. No logo here ("Vloertaal
          rustiger": it told nothing new, the app's icon is already on the phone). */}
      <h1 className="brand sr-only" lang="nl">Vloertaal</h1>
      {greeting}
      {quiet && (
        <span className="sound-off-mark" role="img" aria-label={said(ui('withoutSound', lang))} lang={saidLang(ui('withoutSound', lang))} title={ui('withoutSound', lang).help ?? said(ui('withoutSound', lang))}>
          <SpeakerOffIcon size={18} />
        </span>
      )}
      <span
        className={`stat stat-streak ${done ? 'stat-lit' : ''}`}
        role="img"
        aria-label={streakLabel}
        title={streakLabel}
      >
        <FlameIcon lit={done} size={22} />
        <span className="stat-num">{streak}</span>
        {daysUnit.help && lang ? <HelpText className="stat-unit" text={daysUnit.help} lang={lang} /> : <span className="stat-unit" lang="en">{daysUnit.en}</span>}
      </span>
      {/* "52 woorden" looked like something to tap and was not (the UX round, R7): with onWords it
          opens "Mijn woorden", the words per topic with their sound. */}
      {(() => {
        const inner = (
          <>
            <CrateIcon size={20} />
            <span className="stat-num">{words}</span>
            {wordsUnit.help && lang ? <HelpText className="stat-unit" text={wordsUnit.help} lang={lang} /> : <span className="stat-unit" lang="en">{wordsUnit.en}</span>}
          </>
        );
        return onWords && words > 0
          ? <button type="button" className="stat stat-words-btn" onClick={onWords} aria-label={`${wordsLabel} · ${said(ui('myWordsTitle', lang))}`} title={said(ui('myWordsTitle', lang))}>{inner}</button>
          : <span className="stat" role="img" aria-label={wordsLabel} title={wordsLabel}>{inner}</span>;
      })()}
      {/* No language flag here: the help language is in Settings (it was a duplicate tap). No
          "today" chip either: the grey, unlit flame already says today still needs a lesson (the
          chip looked like a button and made the home busy). */}
    </header>
  );
}

export type Tab = 'route' | 'words' | 'me' | 'about';

const TABS: { tab: Tab; nl: string; key: 'navRoute' | 'navWords' | 'settings' | 'navAbout'; Icon: typeof RouteIcon }[] = [
  { tab: 'route', nl: 'Route', key: 'navRoute', Icon: RouteIcon },
  { tab: 'words', nl: 'Hulp', key: 'navWords', Icon: LifebuoyIcon },
  { tab: 'me', nl: 'Instellingen', key: 'settings', Icon: GearIcon },
  { tab: 'about', nl: 'Over', key: 'navAbout', Icon: InfoIcon },
];

/** Bottom bar on the home-level screens: Route (lessons), Hulp, Instellingen, Over. The label is
 *  Dutch (short, part of learning the work floor) with the help language in a small line under
 *  it; screen readers hear all of it. */
export function BottomNav({ current, onTab, lang }: { current: Tab; onTab: (tab: Tab) => void; lang?: HelpLanguage }) {
  // The work-rules track: the Dutch label only (no help line under it).
  const dutch = dutchUi(lang);
  return (
    <nav className="bottom-nav" aria-label={said(ui('mainMenu', lang))} dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      {TABS.map(({ tab, nl, key, Icon }) => {
        const word = ui(key, lang);
        return (
          <button
            key={tab}
            type="button"
            className={`nav-tab ${current === tab ? 'nav-tab-on' : ''}`}
            aria-current={current === tab ? 'page' : undefined}
            aria-label={dutch ? nl : `${nl} · ${said(word)}`}
            onClick={() => onTab(tab)}
          >
            <span className="nav-icon" aria-hidden><Icon size={26} /></span>
            {/* One word under every icon, as in WhatsApp and most apps (the owner's UX check, 2
                November 2026: an icon alone is harder to recognise for who reads little): in the
                help language, in Werkregels in Dutch. The tab you are on is bold, its icon yellow. */}
            {dutch
              ? <span className="nav-label" lang="nl" aria-hidden>{nl}</span>
              : word.help && lang
                ? <HelpText className="nav-help nav-help-only" text={word.help} lang={lang} />
                : <span className="nav-help nav-help-only" lang="en" aria-hidden>{word.en}</span>}
          </button>
        );
      })}
    </nav>
  );
}

/** "Hulp" tab: opens straight onto the emergency phrases; the workplace tips are below them.
 *  `after`: one more link below them (the region's Sociale kaart, src/components/SocialMap.tsx). */
export function WordsHub({ lang, onTips, onKlanken, onColleague, onCoach, after }: {
  lang?: HelpLanguage;
  onTips: () => void;
  /** "Hoe zeg je het?": every sound card (src/components/KlankScreens.tsx). */
  onKlanken?: () => void;
  /** "Voor je collega" (src/components/ColleagueCard.tsx). */
  onColleague?: () => void;
  /** "Voor je begeleider": the coach card ("Laat zien hoe het gaat"), one tap from Hulp. */
  onCoach?: () => void;
  after?: React.ReactNode;
}) {
  return (
    <div className="screen words-hub">
      <div className="hub-alert-head">
        <span className="hub-icon" aria-hidden><AlertIcon size={30} /></span>
        <h1 className="hub-title">
          <NlPair nlFirst nl="Noodzinnen" nlClass="hub-nl" text={ui('phrasebook', lang)} />
        </h1>
      </div>
      <p className="muted hub-hint"><Bi text={ui('phrasebookHint', lang)} /><HelpSay text={ui('phrasebookHint', lang).help} lang={lang} /></p>
      <PhraseList lang={lang} />
      {/* The pages behind Hulp, one kind of row each: a list (the named exception to "at most three",
          since "Voor je begeleider" made it four; review, 9 November 2026). */}
      <ul className="hub-links">
        <li>
          <button type="button" className="hub-card hub-tips" onClick={onTips}>
            <span className="hub-icon" aria-hidden><WordPicture id="w.afspraak" emoji="💡" size={34} /></span>
            <span className="hub-text">
              <NlPair nlFirst nl="Zo werkt het hier" nlClass="hub-nl" text={ui('cultureTips', lang)} />
            </span>
            <ChevronIcon size={24} />
          </button>
        </li>
        {onKlanken && (
          <li>
            <button type="button" className="hub-card hub-klank" onClick={onKlanken}>
              <span className="hub-icon" aria-hidden><KlankHubIcon /></span>
              <span className="hub-text">
                <NlPair nlFirst nl="Hoe zeg je het?" nlClass="hub-nl" text={ui('klankTitle', lang)} />
              </span>
              <ChevronIcon size={24} />
            </button>
          </li>
        )}
        {onColleague && (
          <li>
            <button type="button" className="hub-card hub-colleague" onClick={onColleague}>
              <span className="hub-icon" aria-hidden><WordPicture id="w.collega" emoji="🧑‍🤝‍🧑" size={34} /></span>
              <span className="hub-text">
                <NlPair nlFirst nl="Voor je collega" nlClass="hub-nl" text={ui('colleagueCard', lang)} />
              </span>
              <ChevronIcon size={24} />
            </button>
          </li>
        )}
        {/* The coach card one tap away (review, 9 November 2026: three taps deep in Settings, every
            week, for every learner). The same card as Settings › Taal en ik › "Laat zien hoe het gaat". */}
        {onCoach && <li><CoachHubCard lang={lang} onOpen={onCoach} /></li>}
      </ul>
      <WorkContacts lang={lang} />
      {after}
    </div>
  );
}

/** "Problems at work? Who can help": the numbers for this audience (from the work-rules track's
 *  list of the learner's country, src/content/regels/help.ts helpRowsFor), in the same order as
 *  there: 112 first, then by name. In Belgium the Belgian places (docs/taal-belgie.md): like the
 *  work rules' Hulp tab, this follows the country alone, also with the Belgian course off. */
const WORK_CONTACT_KEYS: Record<'nl' | 'be', { id: string; when: UiKey }[]> = {
  nl: [
    { id: 'h.112', when: 'who112' },
    { id: 'h.juridischloket', when: 'whoLegal' },
    { id: 'h.arbeidsinspectie', when: 'whoInspection' },
    { id: 'h.fairwork', when: 'whoFairwork' },
    { id: 'h.113', when: 'who113' },
    { id: 'h.veiligthuis', when: 'whoVeiligThuis' },
  ],
  be: [
    { id: 'h.112', when: 'who112' },
    { id: 'h.be.justitiehuis', when: 'whoLegalBe' },
    { id: 'h.be.tsw', when: 'whoInspectionBe' },
    { id: 'h.be.payoke', when: 'whoExploitBe' },
    { id: 'h.be.vakbond', when: 'whoUnionBe' },
    { id: 'h.be.1813', when: 'who1813Be' },
  ],
};
/** The rows of "Problems at work? Who can help" for a country, each with its help-language line. */
export function workContacts(country: 'nl' | 'be'): { id: string; when: UiKey; row: HelpRow }[] {
  const rows = helpRowsFor(country);
  return WORK_CONTACT_KEYS[country]
    .flatMap((k) => {
      const row = rows.find((r) => r.id === k.id);
      return row ? [{ ...k, row }] : [];
    })
    .sort((a, b) => rows.indexOf(a.row) - rows.indexOf(b.row));
}

/**
 * The Hulp tab of the language course: who to call about trouble at work (the Werkregels track has
 * the full list). The name and number in Dutch, what it is for in the help language; one tap calls
 * or opens the site, except 112, which is only shown. A list, like the phrases above it.
 */
function WorkContacts({ lang }: { lang?: HelpLanguage }) {
  return (
    <section className="work-contacts" aria-labelledby="work-contacts-title">
      <h2 id="work-contacts-title" className="rh-title"><Bi text={ui('whoToCall', lang)} /></h2>
      {/* Read aloud in the help language: what each place is for, after its Dutch name. */}
      <HelpSay text={workContacts(learnerCountry()).map(({ when, row }) => `${row.name}: ${ui(when, lang).help ?? ''}`).join('. ')} lang={lang} cut={cutDutch({ words: workContacts(learnerCountry()).map(({ row }) => row.name) })} />
      <ul className="rh-rows">
        {workContacts(learnerCountry()).map(({ id, when, row }) => {
          // 112 has no link: the number is shown, not dialled with one tap (src/content/regels/help.ts).
          if (!row.href) return (
            <li key={id} className="rh-row">
              <div className="rh-card">
                <span className="rh-emoji rh-pic" aria-hidden><WordPicture id={emojiIconId(row.emoji)} emoji={row.emoji} size={36} /></span>
                <span className="rh-text">
                  <span className="rh-name" lang="nl">{row.name}</span>
                  <Bi className="rh-when" text={ui(when, lang)} />
                  {helpShow(row) && <span className="rh-show" lang="nl" dir="ltr">{row.show}</span>}
                </span>
              </div>
            </li>
          );
          const call = row.href.startsWith('tel:');
          return (
            <li key={id} className="rh-row">
              <a className="rh-card rh-link" href={row.href} {...(call ? {} : { target: '_blank', rel: 'noreferrer' })}>
                <span className="rh-emoji rh-pic" aria-hidden><WordPicture id={emojiIconId(row.emoji)} emoji={row.emoji} size={36} /></span>
                <span className="rh-text">
                  <span className="rh-name" lang="nl">{row.name}</span>
                  <Bi className="rh-when" text={ui(when, lang)} />
                  {helpShow(row) && <span className="rh-show rh-show-link" lang="nl" dir="ltr">{row.show}</span>}
                </span>
                <span className="rh-go" aria-hidden>{call ? <CallIcon size={24} /> : <GlobeIcon size={24} />}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/**
 * "Herhaal vandaag" on the path: one compact card (about 72 px), so the next lesson's Start stays
 * in view. Words due: the calendar, the number big, "Review today" in the help language (English
 * small) and a chevron; the whole card starts the review. Done today: a calm green check badge,
 * "Done for today", and a real "Extra round" button when words are left over. After the first
 * lesson: "Tomorrow your first words come back". The Dutch name is in the spoken label only; no
 * "label: n" strings, so nothing wraps or reorders in right-to-left text.
 *
 * `lead` (src/lib/pace.ts reviewFirst): done today with many words still waiting. "Extra ronde" is
 * then the home's first choice: the whole card is one yellow button with the number of words of
 * the round and why ("Eerst herhalen. Dan onthoud je meer."); the next lesson comes second.
 */
export function DailyReview({ card, lang, onDaily, lead = false }: { card: DailyCard; lang?: HelpLanguage; onDaily?: () => void; lead?: boolean }) {
  const rtl = lang?.dir === 'rtl';
  if (lead && card.state === 'done' && card.extra > 0 && onDaily) {
    const n = Math.min(card.extra, DAILY_MAX);
    const why = ui('reviewFirstHint', lang);
    return (
      <button
        type="button"
        className="daily-card daily-lead"
        dir={rtl ? 'rtl' : undefined}
        onClick={onDaily}
        aria-label={`${dutchUi(lang) ? '' : 'Extra ronde · '}${said(ui('extraRound', lang))}: ${said(fillCount('reviewTodayN', n, lang))} · ${dutchUi(lang) ? '' : 'Eerst herhalen. Dan onthoud je meer. · '}${said(why)}`}
      >
        <span className="daily-icon" aria-hidden><CalendarIcon size={28} /></span>
        <span className="daily-n" aria-hidden>{n}</span>
        <span className="daily-lead-text" aria-hidden>
          <Bi className="daily-title" text={ui('extraRound', lang)} />
          <Bi className="daily-why" text={why} />
        </span>
        <ChevronIcon size={26} className="daily-go" />
      </button>
    );
  }
  if (card.state === 'due') {
    // How short it is (the button's name says "a few minutes" already): the words, after which the review rests (src/lib/breather.ts). Not for the work rules.
    const time = !dutchUi(lang) && breatherLikely(card.due) ? fillCount('nextMinutesN', BREATHER_MINUTES, lang) : null;
    return (
      <button
        type="button"
        className="daily-card daily-due"
        dir={rtl ? 'rtl' : undefined}
        onClick={onDaily}
        aria-label={`${dutchUi(lang) ? '' : 'Herhaal vandaag · '}${said(ui('reviewToday', lang))}: ${said(fillCount('reviewTodayN', card.due, lang))}`}
      >
        <span className="daily-icon" aria-hidden><CalendarIcon size={28} /></span>
        <span className="daily-n" aria-hidden>{card.due}</span>
        <span className="daily-due-text">
          <Bi className="daily-title" text={ui('reviewToday', lang)} />
          {time && <Bi className="daily-time" text={time} />}
        </span>
        <ChevronIcon size={26} className="daily-go" />
      </button>
    );
  }
  const done = card.state === 'done';
  const extra = done && card.extra > 0 && onDaily;
  return (
    <div
      className={`daily-card daily-${card.state}`}
      dir={rtl ? 'rtl' : undefined}
      role="group"
      aria-label={`${dutchUi(lang) ? '' : 'Herhaal vandaag · '}${said(ui('reviewToday', lang))}${done && card.tomorrow > 0 ? ` · ${said(fillCount('tomorrowN', card.tomorrow, lang))}` : ''}`}
    >
      {done ? (
        // A calm badge, not a stamp: the review is done for today.
        <span className="daily-icon daily-badge" aria-hidden><CheckIcon size={26} /></span>
      ) : (
        <span className="daily-icon" aria-hidden><CalendarIcon size={28} /></span>
      )}
      <Bi className="daily-title" text={ui(done ? 'reviewDone' : 'firstWordsTomorrow', lang)} />
      {extra && (
        <button type="button" className="btn daily-extra" onClick={onDaily}>
          <Bi className="daily-extra-label" text={ui('extraRound', lang)} />
          <ChevronIcon size={18} />
        </button>
      )}
    </div>
  );
}

/**
 * A line of About text with the contact address as a tappable mail link. The link is left to
 * right and English (dir, lang), so a right-to-left sentence never reorders the address; the
 * rest of the line goes through `plain` (in Arabic, Persian and Dari: its Latin runs isolated).
 */
function withMailLink(text: string, plain: (part: string) => React.ReactNode = (part) => part, dutchOnly = false): React.ReactNode {
  const parts = text.split(CONTACT_EMAIL);
  if (parts.length < 2) return plain(text);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" lang={dutchOnly ? undefined : 'en'} style={{ color: 'inherit', fontWeight: 600, textUnderlineOffset: '0.15em', whiteSpace: 'nowrap' }}>
          {CONTACT_EMAIL}
        </a>
      )}
      {plain(part)}
    </Fragment>
  ));
}

/**
 * An About body as <Bi> lays it out, with the address linked in the main line only (the help
 * language, or the English without one): one tap target, not one per line. The small English
 * line under it keeps the address as plain text.
 */
function AboutBody({ text }: { text: Bilingual }) {
  if (!text.help?.includes(CONTACT_EMAIL) && !text.en.includes(CONTACT_EMAIL)) return <Bi text={text} />;
  if (!text.help || !text.lang) return <span className="bi"><span className="bi-en">{withMailLink(text.en)}</span></span>;
  const rtl = text.lang.dir === 'rtl';
  return (
    <span className="bi bi-swap" dir={rtl ? 'rtl' : undefined}>
      <span className="bi-en" lang={langTag(text.lang.code)} dir={text.lang.dir}>{withMailLink(text.help, rtl ? isolateLatin : undefined)}</span>
      <span className="bi-sep" aria-hidden>·</span>
      <span className="bi-help" lang="en" dir={rtl ? 'ltr' : undefined}>{text.en}</span>
    </span>
  );
}

/**
 * The "Melden" flag in every lesson (off by default, src/lib/report.ts) on or off again, in the app
 * itself: a link opened in Safari does not reach an app on an iPhone's home screen, this does.
 * Small, at the bottom of Over; in the help language too (the UX round, 19 December 2026: a
 * learner saw a Dutch-only switch and could turn the flag off without knowing it).
 */
function TesterSwitch({ lang }: { lang?: HelpLanguage }) {
  const [on, setOn] = useState(testerSwitch);
  const flip = () => { if (setTesterSwitch(!on)) setOn(!on); };
  return (
    <button type="button" className="about-tester" aria-pressed={on} onClick={flip} dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      <FlagIcon size={18} />
      <span className="about-tester-text">
        <NlPair nlFirst nl={on ? 'Knop Melden staat aan in de lessen. Tik om uit te zetten' : 'Knop Melden staat uit. Tik om aan te zetten'} nlClass="about-tester-nl" text={ui(on ? 'reportSwitchOn' : 'reportSwitchOff', lang)} />
      </span>
    </button>
  );
}

/**
 * "About Vloertaal" (the "Over" tab), for the learner, short and in their language: what the app
 * is, why (the owner's story, signed and dated, then the test version), how it works, Bram, how
 * work goes here, privacy in short, good to know and where to send a question
 * (src/content/about.ts), the voice credits, and at the bottom a list of two rows of one kind: the
 * page for coaches and employers (src/components/Coaches.tsx) and "Wat is er nieuw?" with the
 * date of the newest update (src/components/News.tsx; the work-rules track has only that row).
 * The "NL" toggle at the top end shows every section in plain Dutch (lang nl, left to right also
 * in Arabic, Persian and Dari); pressed again, the help language (or English) comes back. Outside
 * the list two things to tap: the toggle and the contact address (a mail link); the Dutch choice
 * is remembered on this phone.
 */
export function About({ lang, onCoaches, onNews, dutch: dutchStart }: {
  lang?: HelpLanguage;
  /** Opens "Voor begeleiders" (the topic links to send). */
  onCoaches?: () => void;
  /** Opens "Wat is er nieuw?" (src/content/updates.ts); without it the date stays plain text. */
  onNews?: () => void;
  /** Start with the Dutch on or off (screenshots, tests); default: as remembered on this phone. */
  dutch?: boolean;
}) {
  const { recorded } = useVoices();
  // The newest update's date (the logbook loads when it is not here yet: src/content/updatesLive.ts).
  const lastUpdate = useUpdates()?.updates[0]?.date;
  const [dutchOn, setDutch] = useState(() => dutchStart ?? aboutDutchRemembered());
  const [probe, setProbe] = useState(false);
  // The work-rules track: its own sections, in Dutch only (no toggle).
  const dutch = dutchUi(lang) || dutchOn;
  const toggle = () => setDutch((on) => { rememberAboutDutch(!on); return !on; });
  const nlLabel = said(ui('showDutch', lang));
  return (
    <div className="screen about">
      <div className="screen-head about-head" dir={lang?.dir}>
        <h1><Bi text={ui('about', lang)} /></h1>
        {/* The work-rules track is in Dutch already: no NL toggle. */}
        {!dutchUi(lang) && (
          <button type="button" className="about-nl" aria-pressed={dutch} aria-label={`NL · ${nlLabel}`} title={nlLabel} onClick={toggle}>
            <span lang="nl" aria-hidden>NL</span>
          </button>
        )}
      </div>
      <div className="about-hero">
        <LogoMark size={88} />
        <Wordmark />
        <p className="about-tag" lang="nl">{dutchUi(lang) ? ui('appTagline', lang).help : 'Nederlands voor op de werkvloer'}</p>
      </div>
      {/* The language course in Belgium is a beta (docs/taal-belgie.md). */}
      {!dutchUi(lang) && taalBeActive() && <BeNote lang={lang} kind="beta" className="about-be-note" />}
      {/* The work-rules track: its own sections, in Dutch only (src/content/about.ts aboutRules). */}
      {/* The first section in view; the rest behind "Lees meer over Vloertaal" ("Vloertaal rustiger"). */}
      {(() => {
        const all = dutchUi(lang)
          ? aboutRules.map((s) => (
        <section key={s.id} className="about-section about-nl-on" lang="nl" dir="ltr">
          <h2>
            {s.who
              ? <span className="about-emoji about-who" aria-hidden><Character who={s.who} crop="head" size={30} /></span>
              : <span className="about-emoji" aria-hidden><WordPicture id="" emoji={s.emoji} size={30} /></span>}
            <span className="bi"><span className="bi-en">{s.title}</span></span>
          </h2>
          {/* The app shows the short version where there is one (the web pages keep the long one). */}
          <p>{withMailLink(s.lead ?? s.body, undefined, true)}</p>
          {s.id === 'a.free' && <PrivacyLink lang={lang} />}
          {s.signed && <Signed name={s.signed} code="nl" />}
        </section>
      ))
          : aboutSections.map((s) => (
        <section key={s.id} className={dutch ? 'about-section about-nl-on' : 'about-section'} {...(dutch ? { lang: 'nl', dir: 'ltr' } : {})}>
          <h2>
            {s.who
              ? <span className="about-emoji about-who" aria-hidden><Character who={s.who} crop="head" size={30} /></span>
              : <span className="about-emoji" aria-hidden><WordPicture id="" emoji={s.emoji} size={30} /></span>}
            {dutch
              ? <span className="bi"><span className="bi-en">{s.nl.title}</span></span>
              : <Bi text={gloss(s.id, s.title, lang)} />}
          </h2>
          <p>{dutch ? withMailLink(s.lead?.nl ?? s.nl.body) : <AboutBody text={s.lead ? gloss(`${s.id}.lead`, s.lead.en, lang) : gloss(`${s.id}.b`, s.body, lang)} />}</p>
          {s.id === 'a.free' && <PrivacyLink lang={lang} />}
          {s.signed && <Signed name={s.signed} code={dutch ? 'nl' : lang?.code} dir={dutch ? 'ltr' : lang?.dir} />}
        </section>
      ));
        return (
          <>
            {all[0]}
            {all.length > 1 && <InfoMore className="about-more" label={ui('aboutMore', lang)}>{all.slice(1)}</InfoMore>}
          </>
        );
      })()}
      {/* Two rows of one kind (the list exception of "at most three"): the professionals' page
          (src/content/pro.ts; its Dutch name, as on that page, over the help language's, for the
          learner who shows it to a coach), and "Wat is er nieuw?" with the newest update's date. */}
      {(onCoaches || onNews) && (
        <ul className="about-links">
          {onCoaches && (
            <li>
              <button type="button" className="phrase-banner about-banner coach-link" onClick={onCoaches}>
                <span className="coach-link-icon" aria-hidden><WordPicture id="w.afspraak" emoji="🤝" size={30} /></span>
                <span className="coach-link-text">
                  <NlPair nlFirst nl={PRO_TITLE} nlClass="coach-link-nl" text={ui('forCoaches', lang)} />
                </span>
                <ChevronIcon />
              </button>
            </li>
          )}
          {onNews && (
            <li>
              <button type="button" className="phrase-banner about-banner news-link" onClick={onNews}>
                <span className="news-link-icon" aria-hidden><WordPicture id="" emoji="📝" size={30} /></span>
                <span className="news-link-text">
                  <Bi text={ui('whatsNew', lang)} />
                  {lastUpdate && <span className="news-link-date muted small" lang={langTag(dateCode(lang))} dir={lang?.dir}>{updateDate(lastUpdate, dateLocale(dateCode(lang)))}</span>}
                </span>
                <ChevronIcon />
              </button>
            </li>
          )}
        </ul>
      )}
      {recorded.length > 0 && (
        <ul className="about-credits muted small" lang={dutchUi(lang) ? 'nl' : 'en'} dir="ltr">
          {/* One line per maker and licence, the voices together (src/lib/voiceCredits.ts). The
              work-rules track: the voices and their maker only (the licence lines are English). */}
          {voiceCredits(recorded, dutchUi(lang)).map((c) => (
            <li key={c.key}>
              {voiceCreditLine(c, dutchUi(lang))}
              {c.modelCard && <> · <a href={c.modelCard} target="_blank" rel="noreferrer">model card</a></>}
            </li>
          ))}
        </ul>
      )}
      <TesterSwitch lang={lang} />
      {/* Without "Wat is er nieuw?" (a test, a screenshot): the newest update's date as plain text. */}
      {!onNews && lastUpdate && <p className="about-updated muted small"><Bi text={lastUpdatedText(lastUpdate, lang)} /></p>}
      {/* Which deploy runs on this phone (the commit; src/lib/appUpdate.ts loads a newer one). */}
      {/* A tap shows the screen's measurements (ViewportProbe), for a footer that falls off a phone. */}
      <p className="about-version muted small" dir="ltr" lang="nl" onClick={() => setProbe((p) => !p)}>Versie {versionText((import.meta.env.VITE_BUILD as string | undefined) ?? 'dev', import.meta.env.VITE_BUILD_DATE as string | undefined)}</p>
      {probe && <ViewportProbe />}
      <AboutFooter />
    </div>
  );
}

/** The language a date is written in on a page: the help language, Dutch in the work-rules track, or English. */
export function dateCode(lang?: HelpLanguage): string {
  return lang?.code ?? 'en';
}

/** Under the owner's story: "Xavier · 31 oktober 2026", the date in the page's language (STORY_DATE). */
function Signed({ name, code = 'en', dir }: { name: string; code?: string; dir?: 'ltr' | 'rtl' }) {
  return (
    <p className="about-signed muted small" lang={langTag(code)} dir={dir}>
      <span lang="nl" dir="ltr">{name}</span> · <time dateTime={STORY_DATE}>{updateDate(STORY_DATE, dateLocale(code))}</time>
    </p>
  );
}

/** "Last updated: 15 October 2026", each line with the date in its own language. */
function lastUpdatedText(day: string, lang?: HelpLanguage): Bilingual {
  const t = ui('lastUpdated', lang);
  return {
    ...t,
    en: t.en.replace('{date}', updateDate(day, 'en-GB')),
    help: t.help?.replace('{date}', updateDate(day, dateLocale(lang?.code ?? 'nl'))),
    nl: t.nl?.replace('{date}', updateDate(day, 'nl-NL')),
  };
}

export function Phrasebook({ lang, onBack }: { lang?: HelpLanguage; onBack: () => void }) {
  return (
    <div className="screen">
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1><Bi text={ui('phrasebook', lang)} /></h1>
      </div>
      <p className="muted"><Bi text={ui('phrasebookHint', lang)} /></p>
      <PhraseList lang={lang} />
    </div>
  );
}

export function StatCard({ tone, label, icon, value, final, done, foot }: {
  tone: 'gold' | 'green' | 'orange';
  label: Bilingual;
  icon: React.ReactNode;
  value: string;
  /** Screen readers hear the end value, not the count-up. */
  final: string;
  /** The count-up has landed: the value gives a little pop. */
  done: boolean;
  /** Small line under the value. */
  foot?: Bilingual;
}) {
  // "12 / 13": the total smaller, like a fraction, so two two-digit numbers fit a card on any phone.
  const ofTotal = /^(\S+) \/ (\S+)$/.exec(value);
  return (
    <div className={`stat-card stat-${tone} ${done ? 'stat-done' : ''}`} role="group" aria-label={`${said(label)} ${final}`} lang={saidLang(label)}>
      <div className="stat-card-head"><Bi text={label} /></div>
      <div className="stat-card-body" aria-hidden>
        {icon}
        <span className="stat-card-value" dir="ltr">{ofTotal ? <>{ofTotal[1]}<span className="stat-of">/{ofTotal[2]}</span></> : value}</span>
      </div>
      {foot && <Bi className="stat-card-foot" text={foot} />}
    </div>
  );
}

/** The three faces of "Wat vind je van Vloertaal?": the face counted, its emoji, its name (said and shown). */
const FEEL_FACES: readonly [Face, string, 'feelBad' | 'feelOk' | 'feelGood'][] = [
  ['niet-blij', '🙁', 'feelBad'],
  ['gewoon', '😐', 'feelOk'],
  ['blij', '🙂', 'feelGood'],
];

/** From this many words still due after a review, the result says they come in the next days. */
export const REVIEW_WAITING_MIN = 3;

export function Result({ right, total, newWords, words, lang, onDone, repeated, stronger, kept, waiting = 0, next, skipped = 0, kind = 'lesson', onPhrases, remember, onSamen, onFaster, onFeel, feltShot, easier = false, workTry, play }: {
  /** "Spelmodus" (src/lib/play.ts): the lesson's points, all points, and its moments (a perfect
   *  lesson, a new level, the day's goal, a new tool in the box); with them, confetti. */
  play?: PlayOutcome;
  /** "Wat vind je van Vloertaal?" (src/lib/feel.ts), after the 3rd and 15th lesson: three faces
   *  above Continue, a list of one kind (Continue stays: not answering is always possible). A tap
   *  counts the face and says thank you. */
  onFeel?: (face: Face) => void;
  /** Screenshots only (src/dev/NiveauShot.tsx): a face already tapped. */
  feltShot?: Face;
  /** "Probeer het vandaag op je werk" (src/components/WorkTry.tsx, lib/workTry.ts): one sentence
   *  of the lesson, with a speaker. Not a button. */
  workTry?: WorkTryLine;
  /** After a lesson of the language track with chats: a calm row to "Oefen samen" (never
   *  needed: Continue goes on as always). Hidden while "Wil je sneller?" asks and the row to the
   *  emergency phrases is there too (Ja, Nee and two rows would be four things to tap). */
  onSamen?: () => void;
  /** "Wil je sneller?" (src/lib/pace.ts), once after 3 lessons in a row without a mistake: Ja and
   *  Nee take the place of Continue (each goes on), so the screen keeps two things to tap (three
   *  with the "Oefen samen" row). */
  onFaster?: (yes: boolean) => void;
  /** After many mistakes: one plain line, the next lesson is a bit shorter (no word about mistakes). */
  easier?: boolean;
  /** After a lesson of the work-rules track: its "Onthoud" line (lesson.rule.remember), in Dutch,
   *  with one speaker (hidden when nothing can say it). Not a button. */
  remember?: string;
  /** After today's review: words still due (many after a long absence); a calm line says they
   *  come back in the next days. Not a button. */
  waiting?: number;
  /** After the very first lesson, once: a row to the emergency phrases (Hulp → Noodzinnen). */
  onPhrases?: () => void;
  /** 'daily': after today's review; 'review': after a mixed review or a lesson done again
   *  (words practised instead of new words, and a review title). */
  kind?: 'lesson' | 'daily' | 'review';

  /** Listening exercises left out in the lesson: said on their own line, not in the score. */
  skipped?: number;
  /** After today's review: how many words came back (shown instead of new words). */
  repeated?: number;
  /** After today's review: how many words went up a box ("N woorden sterker"). */
  stronger?: number;
  /** After the review: of the words from two weeks ago or longer, how many were still known (lib/spaced.ts keptCount). */
  kept?: { right: number; of: number };
  /** The next lesson on the course (its title, and its id for the picture), shown as an arrow,
   *  the lesson's picture and its title; `minutes`: about how long it takes (src/lib/lessonTime.ts),
   *  under the title ("± 6 min"). */
  next?: Bilingual & { id?: string; minutes?: number };
  /** Graded exercises right the first time, out of all graded ones. */
  right: number;
  total: number;
  /** Words this lesson added to the learner's list, and the list's size now. */
  newWords: number;
  words: number;
  lang?: HelpLanguage;
  onDone: () => void;
}) {
  // Fase 2 ("Eén app"): the "Onthoud" in the help language too, under the Dutch (src/i18n/regelHulp).
  const rememberHelp = useRuleHelp(lang)(remember ?? '');
  // The cards pop in together with their final numbers: a still frame never shows "0 / 11"
  // or "+0" (the numbers are what the learner came for, not a counter).
  const shownRight = right;
  const shownNew = newWords;
  // A tap or Enter meant for the last exercise must not skip this screen: both are ignored for
  // a moment (shorter with reduced motion). Meanwhile Continue is grey and fills up like a progress
  // bar (src/components/GoFill.tsx, the owner, 14 December 2026), so the wait can be seen.
  const still = stillMotion();
  const waitMs = still ? 400 : 700;
  const ready = useRef(false);
  const [goReady, setGoReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => { ready.current = true; setGoReady(true); }, waitMs);
    return () => window.clearTimeout(t);
  }, [waitMs]);
  const done = () => { if (ready.current) onDone(); };
  // The lesson's Continue is gone with the lesson: the focus goes to the title, so a screen
  // reader starts at "Lesson complete!" and the keyboard is not left on <body>.
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { titleRef.current?.focus({ preventScroll: true }); }, []);
  // Enter continues, as after every exercise (the screen has no other input).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // While "Wil je sneller?" waits for Ja or Nee, Enter does not answer it.
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement) && ready.current && !onFaster) onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone, onFaster]);
  const answerFaster = (yes: boolean) => { if (!ready.current || !onFaster) return; onFaster(yes); onDone(); };
  const [felt, setFelt] = useState<Face | null>(feltShot ?? null);
  const answerFeel = (face: Face) => { if (!ready.current || !onFeel || felt) return; onFeel(face); setFelt(face); };
  // While "Wil je sneller?" waits for Ja or Nee, no samen row: a tap there would leave the question
  // unanswered (it counts as asked once shown). The row comes back after the next lesson.
  const showSamen = Boolean(onSamen) && !onFaster;
  const perfect = total > 0 && right === total;
  const rtl = lang?.dir === 'rtl';
  // The next lesson's first word with a picture, as on its card on the path.
  const nextPic = next?.id ? findLesson(next.id)?.lesson.words.find(hasPicture) : undefined;
  // Today's review is not the day's end (the next lesson waits): "Review finished!", not "Done for today".
  const title = kind === 'lesson' ? ui('lessonComplete', lang) : ui('reviewComplete', lang);
  // More under the pinned Continue (the day's goal, the row to the emergency phrases): a shadow on
  // the footer's edge and a "more" chevron that scrolls, as in a lesson; at the end of the page
  // the footer sits under the last row, never over it.
  const moreBelow = useMoreBelow();
  return (
    <div className={`player result-screen ${onFaster || onFeel ? 'result-asks' : ''} ${workTry ? 'result-has-worktry' : ''}`}>
      <div className="player-body result">
        <div className="result-hero">
          {/* Bram (the one with the thumb up) says one calm line. */}
          <BramSays text={ui(resultLineFor(kind, right, total), lang)} tail="down" />
          <LessonCelebration />
          {play && <Confetti />}
          {/* No KLAAR stamp beside the heading any more: the heading and the celebration say it;
              stamps stay for rarer moments (a week in a row, a certificate). The owner's choice,
              2 November 2026. */}
        </div>
        <h1 className="result-title" tabIndex={-1} ref={titleRef}><Bi text={title} /></h1>
        {/* "Probeer het vandaag op je werk" right under the title, above the numbers: it ties the
            lesson to the work floor, and under the pinned Continue it was never seen (the UX
            critic, 5 December 2026). */}
        {workTry && <WorkTry line={workTry} lang={lang} />}
        <div className="result-stats" dir={rtl ? 'rtl' : undefined}>
          <StatCard
            tone="green"
            label={ui('rightFirstTime', lang)}
            icon={<CheckIcon size={30} />}
            value={`${shownRight} / ${total}`}
            final={`${right} / ${total}`}
            done={shownRight === right}
            // Every answer right the first time: "No mistakes" in the help language under the
            // number (no FOUTLOOS stamp beside it any more: it said it a third time, feedback of
            // the maker, 2 November 2026).
            foot={perfect ? ui('noMistakes', lang) : undefined}
          />
          <StatCard
            tone="gold"
            label={repeated !== undefined ? ui('wordsPractised', lang) : ui('newWords', lang)}
            icon={repeated !== undefined ? <CalendarIcon size={30} /> : <CrateIcon size={30} />}
            value={repeated !== undefined ? `${repeated}` : `+${shownNew}`}
            // The total is said, not printed: the top bar's crate shows it on the path.
            final={`${repeated !== undefined ? repeated : `+${newWords}`} · ${said(fillCount('wordsLearnedN', words, lang))}`}
            done={repeated !== undefined || shownNew === newWords}
          />
        </div>
        {/* "Spelmodus": the lesson's points, big, all points so far, and the lesson's moments. */}
        {play && <PlayResult play={play} lang={lang} />}
        {/* The rules track: the one line to remember from this lesson (plain Dutch, as the rule card). */}
        {remember && (
          <div className="result-remember" lang="nl">
            <span className="result-remember-label">Onthoud</span>
            <p className="result-remember-text">{remember}</p>
            {rememberHelp && lang && <p className="result-remember-help" lang={langTag(lang.code)} dir={lang.dir}>{rememberHelp}</p>}
            <SpeakButton text={remember} long needsDevice glyph help={lang} />
          </div>
        )}
        {/* After the review: how many words got stronger, the number big, the help language
            large and English small (no Dutch sentence). */}
        {stronger !== undefined && stronger > 0 && (
          // No aria-label on a <p> (not allowed there, and often not read): the number itself is
          // read, in the help language (in the page's Dutch it would be "vijf").
          <p className="result-line result-stronger">
            <span className="stronger-n" lang={saidLang(fillCount('wordsStrongerN', stronger, lang))}><span className="stronger-arrow" aria-hidden>▲</span>{stronger}</span>
            <Bi text={withoutN(uiCount('wordsStrongerN', stronger, lang))} />
          </p>
        )}
        {/* What stayed: "Van je woorden van 2 weken of langer geleden wist je er nog 9 van de 10". */}
        {kept && showKept(kept) && (
          <p className="result-line result-kept" dir={rtl ? 'rtl' : undefined}>
            <span className="result-kept-icon" aria-hidden><CheckIcon size={20} /></span>
            <Bi text={fillN(mapText(ui('keptNofM', lang), (s) => s.replace('{m}', String(kept.of))), kept.right)} />
          </p>
        )}
        {/* Back after a long absence: the words still waiting come in the next days (calm, no
            button: one review a day is enough). */}
        {waiting >= REVIEW_WAITING_MIN && (
          <p className="result-line result-waiting" dir={rtl ? 'rtl' : undefined}>
            <span className="result-skipped-icon" aria-hidden><CalendarIcon size={22} /></span>
            <Bi text={fillN(ui('reviewWaiting', lang), waiting)} />
          </p>
        )}
        {/* Listening exercises left out ("I can't listen now"): counted out, visibly. */}
        {skipped > 0 && (
          <p className="result-line result-skipped" dir={rtl ? 'rtl' : undefined}>
            <span className="result-skipped-icon" aria-hidden><EarIcon size={22} /></span>
            <Bi text={fillCount('skippedN', skipped, lang)} />
          </p>
        )}
        {/* What comes next: an arrow, the lesson's picture and its title (no Dutch "Volgende:"). */}
        {/* (Not while "Wil je sneller?" asks: the question needs the room. Not with the row to the
            emergency phrases after the first lesson either: on a small phone that row went half
            under Verder; the home shows the next lesson anyway.) */}
        {next && !onFaster && !onPhrases && !onFeel && (
          <p className="result-line result-next" dir={rtl ? 'rtl' : undefined}>
            {/* Said, not shown (no aria-label on a <p>): "Next:" before the title. */}
            <span className="sr-only" lang={saidLang(ui('nextUp', lang))}>{`${said(ui('nextUp', lang))}: `}</span>
            <span className="result-next-arrow" aria-hidden><ArrowIcon size={22} /></span>
            {nextPic && <WordPicture className="result-next-pic" id={nextPic.id} emoji={nextPic.emoji} size={44} />}
            <span className="result-next-text">
              <Bi className="result-next-title" text={next} />
              {/* About how long it takes, so the next time looks small (the owner's request,
                  5 November 2026): in the line's own language, as the title; not a button. */}
              {next.minutes !== undefined && <Bi className="result-next-time" text={fillCount('nextMinutesN', next.minutes, lang)} />}
            </span>
          </p>
        )}
        {/* After many mistakes: the next lesson is shorter. Plain, no judgement. */}
        {easier && (
          <p className="result-line result-easier" dir={rtl ? 'rtl' : undefined}>
            <NlPair nlFirst nlClass="result-pair-nl" nl="De volgende les is wat korter." text={ui('easierNext', lang)} />
          </p>
        )}
        {/* Once, after the first lesson: where the emergency phrases are (the Hulp tab). */}
        {onPhrases && (
          <button
            type="button"
            className="hub-card result-phrases"
            dir={rtl ? 'rtl' : undefined}
            onClick={() => { if (ready.current) onPhrases(); }}
            aria-label={dutchUi(lang) ? said(ui('phrasebook', lang)) : `Noodzinnen · ${said(ui('phrasebook', lang))}`}
          >
            <span className="hub-icon" aria-hidden>{dutchUi(lang) ? <CallIcon size={26} /> : <AlertIcon size={26} />}</span>
            <span className="hub-text" aria-hidden>
              <NlPair nlFirst nl="Noodzinnen" nlClass="hub-nl" text={ui('phrasebook', lang)} />
            </span>
            <ChevronIcon size={24} />
          </button>
        )}
        {/* After a lesson with chats: practise them with someone else, on this phone. */}
        {showSamen && (
          <button
            type="button"
            className="hub-card result-phrases result-samen"
            dir={rtl ? 'rtl' : undefined}
            onClick={() => { if (ready.current) onSamen?.(); }}
          >
            <span className="hub-icon" aria-hidden><BubblesIcon size={26} /></span>
            <span className="hub-text">
              <NlPair nlFirst nl="Oefen samen" nlClass="hub-nl" text={ui('samenTitle', lang)} />
              <Bi className="result-samen-hint" text={ui('samenRowHint', lang)} />
            </span>
            <ChevronIcon size={24} />
          </button>
        )}
      </div>
      <footer className={`player-foot ${moreBelow ? 'foot-more' : ''}`}>
        {moreBelow && (
          <button
            type="button"
            className="foot-more-btn result-more"
            aria-label={said(ui('scrollDown', lang))}
            lang={saidLang(ui('scrollDown', lang))}
            onClick={() => window.scrollBy({ top: Math.round(window.innerHeight * 0.5), behavior: still ? 'auto' : 'smooth' })}
          >
            <ChevronDownIcon size={22} />
          </button>
        )}
        <div className="foot-inner">
          {/* Once, after 3 lessons in a row without a mistake: the question, in the footer right
              above Ja and Nee, so it is always in view with them (also on a small phone). */}
          {onFaster && (
            <div className="result-faster" dir={rtl ? 'rtl' : undefined}>
              <h2 className="result-faster-ask"><NlPair nlFirst nlClass="result-pair-nl" nl="Wil je sneller?" text={ui('fasterAsk', lang)} /></h2>
              <p className="result-faster-hint"><Bi text={ui('fasterHint', lang)} /></p>
            </div>
          )}
          {/* After the 3rd and 15th lesson: what the learner thinks of the app, three faces. */}
          {onFeel && !onFaster && (
            <div className="result-feel" dir={rtl ? 'rtl' : undefined}>
              {felt ? (
                <p className="result-feel-thanks" role="status"><NlPair nlFirst nlClass="result-pair-nl" nl="Dank je wel!" text={ui('feelThanks', lang)} /></p>
              ) : (
                <>
                  <h2 className="result-feel-ask"><NlPair nlFirst nlClass="result-pair-nl" nl="Wat vind je van Vloertaal?" text={ui('feelAsk', lang)} /></h2>
                  <ul className="feel-faces">
                    {FEEL_FACES.map(([face, emoji, key]) => (
                      <li key={face}>
                        <button type="button" className={`feel-face feel-${face}`} onClick={() => answerFeel(face)} aria-label={said(ui(key, lang))}>
                          <span className="feel-emoji" aria-hidden>{emoji}</span>
                          <Bi className="feel-label" text={ui(key, lang)} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
          {onFaster ? (
            <div className="foot-actions result-faster-actions" dir={rtl ? 'rtl' : undefined}>
              <button type="button" className="btn btn-ghost result-faster-no" onClick={() => answerFaster(false)} dir={rtl ? 'rtl' : undefined}>
                <NlPair nlFirst nl="Nee" text={ui('fasterNo', lang)} />
              </button>
              <button type="button" className="btn btn-go btn-primary result-faster-yes" onClick={() => answerFaster(true)} dir={rtl ? 'rtl' : undefined}>
                <NlPair nlFirst nl="Ja" text={ui('fasterYes', lang)} />
              </button>
            </div>
          ) : (
          <div className="foot-actions">
            <button type="button" className={`btn btn-go btn-primary result-go ${goReady ? '' : 'btn-filling'}`} onClick={done} dir={rtl ? 'rtl' : undefined} aria-disabled={goReady ? undefined : true}>
              <Bi className="btn-label" text={ui('continue', lang)} />
              <span className="btn-block" aria-hidden><ChevronIcon size={26} /></span>
              {!goReady && <GoFill ms={waitMs} />}
            </button>
          </div>
          )}
        </div>
      </footer>
    </div>
  );
}

/**
 * Under an open tip about rights (src/lib/tipText.ts rightsTipNotes; fase 4, 4 November 2026):
 * "not checked by an expert yet", and once the law check is more than 90 days old, how old the
 * explanation is and where to find the latest rules. Calm lines, nothing to tap.
 */
function RightsTipNotes({ tip, lang }: { tip: CultureTip; lang?: HelpLanguage }) {
  const notes = rightsTipNotes(tip, lang);
  return (
    <>
      {notes.notChecked && <p className="tips-note tips-not-checked"><Bi text={notes.notChecked} /></p>}
      {notes.stale && <p className="be-note be-note-beta tip-law-stale" role="note"><Bi text={notes.stale} /></p>}
    </>
  );
}

/** All "Zo werkt het hier" tips, to read again. Tips of lessons not reached yet stay hidden. */
export function Tips({ progress, lang, onBack, access = 'full' }: { progress: Progress; lang?: HelpLanguage; onBack: () => void; access?: Access }) {
  const [open, setOpen] = useState<string | null>(null);
  const voiceTip = useVoiceTip(lang);
  // A tip shows once its lesson is done, or when its lesson is the next one on the own course.
  // With the tips of the learner's region (src/content/regio), once their lesson is done.
  const visible = [...taalTips(), ...regionTips(progress.region)].filter((t) =>
    Boolean(progress.completed[t.lessonId]) || isNextInCourse(t.lessonId, progress.completed, access, progress.sector));
  return (
    <div className="screen">
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1><Bi text={ui('cultureTips', lang)} /></h1>
      </div>
      <p className="muted"><Bi text={ui('cultureTipsHint', lang)} /><HelpSay text={ui('cultureTipsHint', lang).help} en={ui('cultureTipsHint', lang).en} lang={lang} /></p>
      <InfoMore className="tips-note-more" label={ui('tipsAbout', lang)}><p className="tips-note"><Bi text={ui('tipsNote', lang)} /><HelpSay text={ui('tipsNote', lang).help} en={ui('tipsNote', lang).en} lang={lang} /></p></InfoMore>
      {/* The Belgian course is a beta (docs/taal-belgie.md). */}
      {taalBeActive() && <BeNote lang={lang} kind="beta" />}
      <ul className="tips-list">
        {visible.map((t) => (
          <li key={t.id} className={`tips-item ${open === t.id ? 'open' : ''}`}>
            <button type="button" className="tips-head" aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? null : t.id)}>
              <span className="tips-emoji tips-pic" aria-hidden><WordPicture id={emojiIconId(t.emoji)} emoji={t.emoji} size={32} /></span>
              <Bi text={gloss(t.id, t.title, lang)} />
              <ChevronIcon />
            </button>
            {open === t.id && (
              <div className="tips-body">
                {tipNlOnly(t) && <BeNote lang={lang} />}
                <p><Bi text={tipBody(t, lang)} /></p>
                <HelpSay text={tipBody(t, lang).help} en={tipBody(t, lang).en} lang={lang} cut={cutDutch({ tip: t })} onSay={voiceTip.onSay} />
                {voiceTip.line}
                <AbroadLine tip={t} lang={lang} />
                <RightsTipNotes tip={t} lang={lang} />
                <SourceNote id={t.id} lang={lang} />
                <div className="phrase">
                  <div className="phrase-text">
                    <NlPair content nlFirst nl={breakable(t.phrase.nl)} nlClass="phrase-nl" text={gloss(t.phrase.id, t.phrase.en, lang)} />
                  </div>
                  <SpeakButton text={t.phrase.nl} help={lang} />
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "9 november 2026 · abc1234": the day the version was built, then its commit (just the commit without a day). */
export function versionText(build: string, day?: string): string {
  const d = day && /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T12:00:00Z`) : null;
  if (!d || Number.isNaN(d.getTime())) return build;
  const date = new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  return `${date} · ${build}`;
}

/**
 * "Spelmodus" (src/lib/play.ts): confetti over the result, once (about 2 s), drawn by CSS only.
 * The phone's "less motion" and "Rustig scherm" stop it (styles.css): then nothing shows. The
 * pieces fall and turn; none blinks.
 */
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37) % 100,
  delay: ((i * 7) % 6) * 0.08,
  turn: ((i * 53) % 360) - 180,
  colour: ['var(--yellow)', 'var(--green)', 'var(--blue)', '#e86f4c'][i % 4],
}));

export function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {CONFETTI.map((c, i) => (
        <span key={i} className="confetti-bit" style={{ left: `${c.x}%`, animationDelay: `${c.delay}s`, background: c.colour, '--turn': `${c.turn}deg` } as React.CSSProperties} />
      ))}
    </div>
  );
}

/**
 * "Spelmodus" on the result (src/lib/play.ts): the lesson's points, all points and the level's bar,
 * and up to three moments, each a chip: no mistakes (+50), a new level, the day's goal (the tool for
 * the toolbox went with it on 12 December 2026). Nothing to tap.
 */
function PlayResult({ play, lang }: { play: PlayOutcome; lang?: HelpLanguage }) {
  const rtl = lang?.dir === 'rtl';
  const level = levelOf(play.all);
  return (
    <div className="result-line play-result" dir={rtl ? 'rtl' : undefined}>
      <span className="play-result-n" dir="ltr"><span className="play-star" aria-hidden>★</span>+{play.points}</span>
      <span className="play-result-label"><Bi text={ui('playPoints', lang)} /></span>
      <span className="play-result-all">
        <Bi text={ui('playTotal', lang)} /> <span dir="ltr">{play.all}</span>
      </span>
      <ul className="play-moments">
        {play.perfect && <li className="play-moment"><span aria-hidden>✔</span> <Bi text={ui('playPerfect', lang)} /> <span dir="ltr">+{PERFECT_BONUS}</span></li>}
        {play.levelUp && <li className="play-moment play-moment-big"><span aria-hidden>▲</span> <Bi text={ui('playLevelUp', lang)} /> <b><Bi text={ui(level.name.key, lang)} />{level.stars > 1 ? ` ${level.stars}` : ''}</b></li>}
        {play.dayGoal && <li className="play-moment"><span aria-hidden>☀</span> <Bi text={ui('playDayGoalDone', lang)} /></li>}
      </ul>
    </div>
  );
}

