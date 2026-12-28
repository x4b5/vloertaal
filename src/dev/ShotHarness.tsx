import { homeFields } from '../lib/home';
import { setReadAloudNow } from '../lib/readAloud';
import { MoreDutch, MoreDutchLink } from '../components/MoreDutch';
import { tipForLesson } from '../content/culture';
import { applyCalm } from '../lib/calm';
import { withSfeer } from '../lib/play';
import { workTryLine } from '../lib/workTry';
import { lessonMinutes } from '../lib/lessonTime';
import { ColleagueCard } from '../components/ColleagueCard';
import { sayingForLesson, sayingQuestion } from '../content/sayings';
import { findLesson } from '../content/curriculum';
import { useState } from 'react';
import { LessonPlayer, setProefFlow } from '../components/LessonPlayer';
import type { ProefFlow } from '../components/Exercises';
import { About, BottomNav, Onboarding, Result, Tips, TopBar, WordsHub } from '../components/Screens';
import { Settings } from '../components/Settings';
import { Coaches } from '../components/Coaches';
import { News } from '../components/News';
import { SETTINGS_PARENT, type SettingsPage } from '../lib/settingsMenu';
import { Admin } from '../components/Admin';
import { Gate } from '../components/Gate';
import { ReadEasyScreen } from '../components/ReadEasy';
import { ReasonCard } from '../components/ReasonCard';
import { OnePhoneScreen } from '../components/OnePhone';
import { CountryScreen } from '../components/Country';
import { SectorScreen } from '../components/Sector';
import { isSectorGroupId, isSectorId, type SectorChoice } from '../content/sectors';
import type { Access } from '../lib/access';
import { dayKey, emptyProgress, workWeek, type Progress } from '../lib/progress';
import { Milestone, StreakStopped } from '../components/Milestone';
import { BootFailed } from '../components/Splash';
import { StoryShot } from './StoryShot';
import { WoordenShot } from './WoordenShot';
import { breatherIn } from '../lib/breather';
import { askAgainLine, dailyCard, dailyLesson, dailyRuleLesson, gradedStepIds } from '../lib/spaced';
import { REVIEW_FIRST_ABOVE } from '../lib/pace';
import { CAST, Character, type Mood } from '../components/Characters';
import { getHelpLanguage } from '../i18n';
import { GenderScreen } from '../components/Gender';
import type { Gender, LangCode } from '../i18n/types';
import { allLessons, allReplies } from '../content/curriculum';
import { buildLesson, buildTiles, buildRuleLesson, forRetry, frontExercise, frontSource, pastExercise, pastSource, RULE_KINDS, workTurn, type Exercise, type RuleExercise, type RuleKind } from '../lib/exercises';
import { setQuietAudio } from '../lib/audio';
import { setSpeakShotBrave, setSpeakShotChorus, setSpeakShotHeard, setSpeakShotPhase, setSpeakShotRefused, setSpeakShotThen, type ChorusState } from '../components/Speaking';
import { createRng } from '../lib/random';
import { units } from '../content/curriculum';
import { WordPicture, pictures, unitPictures } from '../pictures';
import * as kitDeel from '../pictures/kit';
import * as kitMeer from '../pictures/kitMeer';
import { DepthShot } from './DepthShot';
import { Bust } from '../pictures/bust';
import { lessonSayings } from '../content/sayings';
import { CertEarned, CertificateScreen, CoachCardScreen } from '../components/Certificate';
import { AllTopics, Route, TopicPage } from '../components/Route';
import { findUnit } from '../lib/certificate';
import { clearSave, makeSave, writeSave } from '../lib/resume';
import { PocketCardScreen } from '../components/PocketCard';
import { showOfflineStateForShot, type OfflineState } from '../lib/offline';
import { OfflineSettingCard } from '../components/Offline';
import type { TextSize } from '../lib/textSize';
import { LogoMark, Wordmark } from '../components/Logo';
import { HomeGreeting } from '../components/BramSays';
import { courseUnits, learnedItems, registerRulesCourse } from '../content/courses';
import { toCourseUnits } from '../content/regels/course';
import { RULES_STUB } from './rulesStub';
import { forceNoVoiceNoteForShot, NoVoiceNote, RulesHelp, RulesNoticeScreen, RulesPathNote, RulesShelf } from '../components/RulesHelp';
import { SocialMap, SocialMapLink } from '../components/SocialMap';
import { allRegionUnits, isRegionChoice, regionOf, type RegionChoice } from '../content/regio';
import { ToetsShot } from './ToetsShot';
import { NiveauShot } from './NiveauShot';
import { GesprekShot } from './GesprekShot';
import { SamenShot } from './SamenShot';
import { SceneShot } from './SceneShot';
import { InstapCheckShot } from './InstapCheckShot';
import { MeldingShot } from './MeldingShot';
import { GeluktShot } from './GeluktShot';
import { BridgeShot } from './BridgeShot';
import { KlankShot } from './KlankShot';
import { LogoArt } from './LogoArt';
import { WelkomSheet } from './WelkomArt';

const kit = { ...kitDeel, ...kitMeer };

/**
 * Development-only page that opens one exercise in a fixed state, so screens can be
 * screenshotted reproducibly: /?shot=dutch|meaning|build|chat|result|streak&lang=ar
 * /?shot=sector is the sector choice; &sector=construction sets the sector for path/tips/settings.
 * /?shot=pictures shows every word picture (and the unit banner pictures) for review.
 * Options are always in lesson order, so tests know which one is right.
 * &quiet=1 starts in "Without sound" (Settings, any lesson shot). /?shot=lesson&at=12 plays a real
 * built lesson (Safety gear, seed 1; &lesson=l.rights for another) from exercise 12; with &quiet=1
 * it is built without sound.
 */
export function ShotHarness({ shot, lang, word }: { shot: string; lang: string | null; word?: string | null }) {
  const q = new URLSearchParams(location.search);
  // &listen=available|downloadable|downloading: a mocked on-device SpeechRecognition (see fakeListenApi).
  fakeListenApi(q.get('listen'));
  // &voorlezen=1: the read-aloud mode (src/lib/readAloud.ts), as App sets it for a learner who has it on.
  setReadAloudNow(q.get('voorlezen') === '1');
  // &lang=nl: the work-rules track (main.tsx turns RULES_TRACK on and loads its pack, with the
  // real rules course). &stub=1, or no rules units written yet: the small fixed stub course.
  if (lang === 'nl' && (q.get('stub') === '1' || !courseUnits('regels').length)) registerRulesCourse(toCourseUnits(RULES_STUB));
  // &gender=f|m|x: the help language's texts for a woman, a man, or "rather not say".
  const gp = q.get('gender');
  const gender: Gender | undefined = gp === 'f' || gp === 'm' || gp === 'x' ? gp : undefined;
  // Lesson complete: 9 of 11 right the first time, 6 new words (24 in all), next lesson named.
  // &perfect=1: 11 of 11 (FOUTLOOS); &review=1: after "Herhaal vandaag" (8 words, 5 stronger);
  // &waiting=42: words still
  // due after the review (back after a long absence).
  // &lang=nl: after a rules lesson (one new rule, five in all, its "Onthoud" line; &lesson=
  // another lesson); &review=1 after "Herhaal vandaag" of that track (6 questions, 4 stronger).
  if (shot === 'result' && lang === 'nl') {
    const l = getHelpLanguage('nl' as LangCode);
    const review = q.get('review') === '1';
    const all = courseUnits('regels').flatMap((u) => u.lessons);
    const done = all.find((x) => x.id === (q.get('lesson') ?? 'r.l.loon.2')) ?? all[0];
    const next = all[all.indexOf(done) + 1];
    return (
      <Result
        right={review ? 5 : q.get('perfect') === '1' ? 5 : 4} total={review ? 6 : 5} newWords={1} words={5} lang={l} onDone={() => {}}
        repeated={review ? 6 : undefined} stronger={review ? 4 : undefined}
        kind={review ? 'daily' : 'lesson'}
        remember={review ? undefined : done?.rule?.remember}
        next={!review && next ? { en: next.title, lang: l, id: next.id, minutes: lessonMinutes(next) } : undefined}
      />
    );
  }
  if (shot === 'result') {
    const l = getHelpLanguage(lang as LangCode, gender);
    const review = q.get('review') === '1';
    // &total=13&right=12: other numbers (two-digit ones are the widest).
    const total = Number(q.get('total') ?? 11);
    const right = q.get('perfect') === '1' ? total : Number(q.get('right') ?? 9);
    const next = findLesson('l.people')?.lesson;
    return (
      <Result
        right={right} total={total} newWords={6} words={24} lang={l} onDone={() => {}}
        repeated={review || q.get('mix') === '1' ? 8 : undefined} stronger={review ? 5 : undefined}
        // &kept=9,10: "wist je er nog 9 van de 10" after the review.
        kept={q.get('kept') ? { right: Number(q.get('kept')!.split(',')[0]), of: Number(q.get('kept')!.split(',')[1]) } : undefined}
        waiting={Number(q.get('waiting') ?? 0)}
        kind={review ? 'daily' : q.get('mix') === '1' ? 'review' : 'lesson'}
        next={!review && next ? { en: next.title, help: l?.gloss[next.id], lang: l, id: next.id, minutes: lessonMinutes(next, { speak: true }) } : undefined}
        // &worktry=l.arrive: "Probeer het vandaag op je werk" with that lesson's sentence.
        workTry={q.get('worktry') ? workTryLine(q.get('worktry')!) : undefined}
        // &play=1: "Spelmodus" (110 points, the day's goal reached, a tool: &tool=w.hammer); &easier=1:
        // "De volgende les is wat korter" (the result of the UX critic, 5 December 2026).
        play={q.get('play') === '1' ? { points: 110, perfect: false, dayGoal: true, all: 110 } : undefined}
        easier={q.get('easier') === '1'}
      />
    );
  }
  // Day-streak milestone after the very first lesson: streak 1. &n=7 another day; &rest=1 with a
  // free day used yesterday and one in hand; &install=ios|prompt shows that home-screen card.
  if (shot === 'streak') {
    const n = Number(q.get('n') ?? 1);
    const today = new Date();
    const key = (d: number) => dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - d));
    const rest = q.get('rest') === '1';
    const p = { ...emptyProgress, streak: n, lastDay: key(0), rest: rest ? [key(1)] : [] };
    return <Milestone streak={n} lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} days={workWeek(p, today)} best={Number(q.get('best') ?? n)} freezes={rest ? 1 : 0} />;
  }
  // Back after a break (the streak stopped at 12, record 21, 37 words learned): "Welkom terug!", once on the next open.
  if (shot === 'stopped') return <StreakStopped streak={12} best={21} words={37} lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} />;
  // &ids=w.a,w.b: only those pictures, also ones no lesson uses yet (drawn ahead of their lessons).
  if (shot === 'picgrid') return <PictureGrid q={q} />;
  // The kit's building blocks big, at 120 and at 48 px, light and dark: /?shot=kit&only=Hand&size=240.
  if (shot === 'kit') return <KitSheet q={q} />;
  if (shot === 'diepte') return <DepthShot q={q} />;
  if (shot === 'pictures' && q.get('ids')) return <PictureIds ids={q.get('ids')!.split(',')} />;
  if (shot === 'pictures') return <PicturesSheet />;
  if (shot === 'woorden') return <WoordenShot />;
  // "Vloertaal kan niet starten" (src/components/Splash.tsx BootFailed): /?shot=bootfailed. As the
  // real screen, it reads this browser's save (vloertaal:v1) for the help language; without a save
  // only "Opnieuw beginnen" shows.
  if (shot === 'bootfailed') return <BootFailed />;
  // "Wat ken je al?": /?shot=toets&state=offer|offer-eind|durf&at=N|question&at=N|speak|result-instap|result-eind|page (src/dev/ToetsShot.tsx).
  if (shot === 'toets') return <ToetsShot lang={lang} gender={gender} />;
  // "Laat zien hoe het gaat" (the coach card): /?shot=kaart&state=full|start|new (see KaartShot);
  // &name=Amina%20Yusuf (name=ask: asked first; name=none, the default: without a name). &lang=nl: Werkregels.
  if (shot === 'kaart') return <KaartShot lang={lang} gender={gender} q={q} />;
  // Lessons at the learner's level: /?shot=niveau&state=faster|easier|daily (src/dev/NiveauShot.tsx).
  if (shot === 'niveau') return <NiveauShot lang={lang} gender={gender} q={q} />;
  // "Oefen samen": /?shot=samen&step=intro|turn|end|result&at=N&swap=1&cu=<lesson> (src/dev/SamenShot.tsx).
  // "Een gesprek": /?shot=gesprek&step=intro|turn|end&at=N&heart=1&cu=<unit> (src/dev/GesprekShot.tsx).
  if (shot === 'gesprek') return <GesprekShot lang={lang} gender={gender} q={q} />;
  if (shot === 'samen') return <SamenShot lang={lang} gender={gender} q={q} />;
  // "Het verhaal": /?shot=story&n=3&at=cover|0|1|end|list&pick=K (src/dev/StoryShot.tsx).
  if (shot === 'story') return <StoryShot lang={lang} gender={gender} q={q} />;
  // "Luister op de werkvloer": /?shot=scene&state=topic|listen|question&id=<scene>&at=N&pick=K (src/dev/SceneShot.tsx).
  if (shot === 'scene') return <SceneShot lang={lang} gender={gender} q={q} />;
  // "Ik ken dit al: korte check": /?shot=instapcheck&state=topic|question&at=N|passed|notyet|checked|route|kaart (src/dev/InstapCheckShot.tsx).
  if (shot === 'instapcheck') return <InstapCheckShot lang={lang} gender={gender} q={q} />;
  // "Er is iets veranderd" (a notice, with a made-up example): /?shot=melding&country=be&state=new (src/dev/MeldingShot.tsx).
  if (shot === 'melding') return <MeldingShot lang={lang} gender={gender} q={q} />;
  // "Gelukt?" a day after the work sentence: /?shot=gelukt (src/dev/GeluktShot.tsx).
  if (shot === 'gelukt') return <GeluktShot lang={lang} gender={gender} />;
  // "Voor je collega" (the Hulp tab): /?shot=colleague&lang=pl.
  if (shot === 'colleague') return <ColleagueCard lang={getHelpLanguage((lang ?? 'en') as LangCode, gender)} onBack={() => {}} />;
  // "Wil je ook de werkregels leren?" on the home, most of the course done (src/dev/BridgeShot.tsx).
  if (shot === 'bridge') return <BridgeShot lang={lang} gender={gender} page={q.get('state') === 'page'} />;
  // "Hoe zeg je het?", the pilot with a mouth per sound: /?shot=klanken, klank&k=uu, klankstrip (src/dev/KlankShot.tsx).
  if (shot === 'klank' || shot === 'klanken' || shot === 'klankstrip' || shot === 'klankwoord') return <KlankShot shot={shot} lang={lang} gender={gender} />;
  // The layers of the start screen's drawing (scripts/icons/make-welkom.cjs reads these): /?shot=welkom
  if (shot === 'welkom') return <WelkomSheet />;
  // The app icon in every variant (scripts/icons/make-icons.cjs reads these): /?shot=logo&px=512
  if (shot === 'logo') return <LogoSheet px={Number(q.get('px') ?? 120)} />;
  // The pocket card ("Spiekkaartje") of a unit: /?shot=pocket&cu=u.safety
  if (shot === 'pocket') {
    const unit = findUnit(q.get('cu') ?? (lang === 'nl' ? 'r.loon' : 'u.safety')) ?? units[0];
    return <PocketCardScreen unit={unit} lang={getHelpLanguage(lang as LangCode, gender)} onBack={() => {}} />;
  }
  // "Keep lessons on this phone" (the Settings switch) in a fixed state:
  // /?shot=offline&offline=saving|saved|error|space|off (the current topic is "First day at work").
  if (shot === 'offline') {
    const st = q.get('offline');
    const fixed: OfflineState | null =
      st === 'saving' ? { status: 'saving', done: 97, total: 236 }
      : st === 'saved' ? { status: 'saved', bytes: 2_740_000, stale: false }
      : st === 'error' ? { status: 'error', reason: 'failed' }
      : st === 'space' ? { status: 'error', reason: 'space' }
      : null;
    try { localStorage.setItem('vloertaal:offline-auto', st === 'off' ? '0' : '1'); } catch { /* ignore */ }
    if (fixed) showOfflineStateForShot('u.firstday', fixed);
    const l = getHelpLanguage(lang as LangCode, gender);
    const progress = { ...emptyProgress, onboarded: true, sector: 'none' as SectorChoice, completed: doneIds('l.hello') };
    return (
      <div className="screen">
        <OfflineSettingCard progress={progress} lang={l} />
      </div>
    );
  }
  // Certificates: /?shot=certificate&cu=u.safety&name=Ali%20Hassan (name=ask: asked the first
  // time; name=none: without a name); /?shot=cert-earned is the one-time moment.
  if (shot === 'certificate' || shot === 'cert-earned') {
    const unit = findUnit(q.get('cu') ?? (lang === 'nl' ? 'r.loon' : 'u.firstday')) ?? units[0];
    const name = q.get('name');
    try {
      if (name === 'ask') localStorage.removeItem('vloertaal:cert-name');
      else localStorage.setItem('vloertaal:cert-name', name === 'none' || name === null ? '' : name);
    } catch { /* ignore */ }
    const l = getHelpLanguage(lang as LangCode, gender);
    return shot === 'certificate'
      ? <CertificateScreen unit={unit} day="2026-10-08" lang={l} onBack={() => {}} />
      : <CertEarned unit={unit} day="2026-10-08" lang={l} onView={() => {}} onLater={() => {}} onPocket={() => {}} />;
  }
  const quiet = new URLSearchParams(location.search).get('quiet') === '1';
  // &access=preview shows the path, tips and settings as a preview user sees them.
  const asked = new URLSearchParams(location.search).get('access');
  const access: Access = asked === 'preview' || asked === 'sample' ? asked : 'full';
  // &sector=construction (or none) sets the learner's sector on the path, tips and settings;
  // &other=open opens the "Andere sectoren" section.
  const sp = new URLSearchParams(location.search).get('sector');
  const sector: SectorChoice | undefined = sp === 'none' || isSectorId(sp) ? sp : undefined;
  // &region=zl: the learner chose Zuid-Limburg in Settings (src/content/regio): its unit in the
  // path and All topics, its Sociale kaart on the Hulp tab. /?shot=socialmap is the map itself.
  const rp = q.get('region');
  const region: RegionChoice | undefined = isRegionChoice(rp) ? rp : undefined;
  // "Meer Nederlands, buiten de app": /?shot=moredutch (&country=be: with IK DOE MEE).
  if (shot === 'moredutch') {
    const l = getHelpLanguage(lang as LangCode, gender);
    return (
      <>
        <MoreDutch lang={l} country={q.get('country') === 'be' ? 'be' : undefined} onBack={() => {}} />
        <BottomNav current="words" onTab={() => {}} lang={l} />
      </>
    );
  }
  if (shot === 'socialmap') {
    const l = getHelpLanguage(lang as LangCode, gender);
    return (
      <>
        <SocialMap region={regionOf(region ?? 'zl')!} lang={l} onBack={() => {}} />
        <BottomNav current="words" onTab={() => {}} lang={l} />
      </>
    );
  }
  // The sector in two steps: /?shot=sector (the list of the kinds of work), &group=build|make|care (its sectors).
  if (shot === 'sector') {
    const g = q.get('group');
    return <SectorScreen lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} initialGroup={isSectorGroupId(g) ? g : undefined} />;
  }
  // "In welk land werk je?": /?shot=country (the first run, with its back arrow), &old=1 (a learner
  // from before the question, on opening the home: no back arrow).
  // "Lees je makkelijk in je eigen taal?" (src/lib/readAloud.ts): /?shot=read&lang=ar.
  if (shot === 'onephone') return <OnePhoneScreen lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} onBack={() => {}} />;
  if (shot === 'read') return <ReadEasyScreen lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} onBack={() => {}} />;
  if (shot === 'country') {
    return <CountryScreen lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} onBack={q.get('old') === '1' ? undefined : () => {}} />;
  }
  // The password page: &try=1 with "No code? Start with the first lessons", &again=1 back from the
  // sector with the code kept, &greet=1 with Bram's "Hallo, ik ben Bram." (the first page after the language).
  if (shot === 'gate') {
    return (
      <Gate
        lang={getHelpLanguage(lang as LangCode, gender)}
        onAccess={() => {}}
        onBack={() => {}}
        onFree={q.get('try') === '1' ? () => {} : undefined}
        accepted={q.get('again') === '1' ? 'preview' : null}
        greet={q.get('greet') === '1'}
      />
    );
  }
  // Screens outside the lesson flow (phase-3 house-style review).
  // The language: /?shot=language is the list (no guess); &guess=pl asks "Polski?" first;
  // &guess=pl&list=1 is the list opened from "Other language" (with Back). &nl=1 is a phone
  // set to Dutch (the list at once, the Werkregels card at the bottom); &top=1 is the link ?taal=nl
  // (that card on top). Without them never, whatever the browser's language.
  if (shot === 'reason') return <ReasonCard lang={getHelpLanguage((lang ?? 'en') as LangCode, gender)} onDone={() => {}} />;
  if (shot === 'onboarding' || shot === 'language') {
    return <Onboarding onDone={() => {}} guess={(q.get('guess') as LangCode | null) ?? null} dutch={q.get('nl') === '1'} rulesTop={q.get('top') === '1'} startWithList={q.get('list') === '1'} />;
  }
  // "Voor begeleiders" (from About): a link per topic.
  if (shot === 'coaches') return <Coaches onBack={() => {}} />;
  // "Wat is er nieuw?" (from About): the last 3 dates and "Meer"; &all=1 every date.
  if (shot === 'news') return <News lang={getHelpLanguage(lang as LangCode, gender)} onBack={() => {}} all={q.get('all') === '1'} />;
  // The gender question right after a help language with gender: /?shot=gender&lang=pl
  // (&gender=f shows it picked; Settings has the same cards: /?shot=settings&lang=pl&gender=f).
  if (shot === 'gender') return <GenderShot lang={(lang as LangCode) ?? 'pl'} gender={gender} greet={q.get('greet') === '1'} />;
  if (shot === 'rulesnotice') return <RulesNoticeScreen country={q.get('country') === 'be' ? 'be' : undefined} lang={getHelpLanguage(lang as LangCode, gender)} onDone={() => {}} />;
  if (shot === 'admin') return <Admin onLesson={() => {}} onBack={() => {}} />;
  // &novoice=1 (the work-rules track): the line that this phone has no Dutch voice, on the home
  // and on Settings › Geluid, whatever the browser has.
  forceNoVoiceNoteForShot(q.get('novoice') === '1');
  if (shot === 'tips' || shot === 'settings' || shot === 'words') {
    // Half the course done, so several tips are unlocked (the work-rules track: its first 8
    // lessons, so "Alle regels" has rules of three topics). &done=40: that many lessons instead
    // (certificates of several themes).
    const doneN = Number(q.get('done') ?? 8) || 8;
    const doneLessons = lang === 'nl' ? courseUnits('regels').flatMap((u) => u.lessons).slice(0, doneN) : allLessons.slice(0, doneN);
    const done = Object.fromEntries(doneLessons.map((l) => [l.id, { best: 1, times: 1 }]));
    // &gelukt=4: that many sentences said at work ("Gelukt op het werk", Settings › Taal en ik):
    // the work sentences of the first lessons that have one, a day apart.
    const geluktN = Number(q.get('gelukt') ?? 0);
    const gelukt = geluktN > 0 ? (lang === 'nl' ? courseUnits('regels').flatMap((u) => u.lessons) : allLessons)
      .map((x) => workTryLine(x.id)).filter((x) => x !== undefined).slice(0, geluktN)
      .map((x, i) => ({ id: x.id, nl: x.nl, en: x.en, day: `2026-10-${String(10 + i).padStart(2, '0')}` })) : undefined;
    const progress = { ...emptyProgress, onboarded: true, helpLang: (lang as LangCode) ?? null, sector, region, quiet, completed: done, gender, gelukt };
    const l = getHelpLanguage(lang as LangCode, gender);
    const zl = regionOf(region);
    const mapLink = <><MoreDutchLink lang={l} onOpen={() => { location.search = `?shot=moredutch&lang=${lang ?? ''}`; }} />{zl && <SocialMapLink region={zl} lang={l} onOpen={() => {}} />}</>;
    if (shot === 'words' && lang === 'nl') {
      // The Hulp tab of the work-rules track ("Wie bel je?"); &shelf=1 is "Alle regels".
      if (q.get('shelf') === '1') return <RulesShelf progress={progress} lang={l} onBack={() => {}} />;
      return (
        <>
          <RulesHelp lang={l} onShelf={() => {}} after={mapLink} />
          <BottomNav current="words" onTab={() => {}} lang={l} />
        </>
      );
    }
    if (shot === 'words') {
      return (
        <>
          <WordsHub lang={l} onTips={() => {}} onKlanken={() => { location.search = `?shot=klanken&lang=${lang ?? ''}`; }} onColleague={() => {}} after={mapLink} />
          <BottomNav current="words" onTab={() => {}} lang={l} />
        </>
      );
    }
    return shot === 'tips' ? (
      <Tips progress={progress} lang={l} onBack={() => {}} access={access} />
    ) : (
      <>
        <SettingsShot progress={progress} access={access} />
        <BottomNav current="me" onTab={() => {}} lang={l} />
      </>
    );
  }
  if (shot === 'about') {
    const l = getHelpLanguage(lang as LangCode, gender);
    return (
      <>
        {/* &nl=1: the sections in Dutch (the "NL" toggle on); &nl=0 off, whatever this phone remembers. */}
        <About lang={l} onCoaches={lang === 'nl' ? undefined : () => {}} onNews={() => {}} dutch={q.get('nl') === '1' ? true : q.get('nl') === '0' ? false : undefined} />
        <BottomNav current="about" onTab={() => {}} lang={l} />
      </>
    );
  }
  // The old long path is gone: /?shot=path is the home (&resume=1: its next lesson stopped halfway).
  if (shot === 'path') {
    return <RouteShot shot="route" state="mid" lang={getHelpLanguage(lang as LangCode, gender)} access={access} sector={sector} daily={q.get('daily')} resume={q.get('resume')} />;
  }
  // The home, one block at a time: /?shot=route&state=new|mid|finished|shelf|pick|coach|done
  // (see RouteShot); /?shot=all is "Alle onderwerpen". &access=preview, &sector=, &daily=due work too.
  // &askGender=1: a learner from before the gender question, with the one-time card (with &lang=pl).
  // /?shot=topic&cu=u.firstday is a topic page (with &state= as above; &cu= any unit).
  if (shot === 'route' || shot === 'all' || shot === 'topic') {
    return <RouteShot shot={shot} unit={q.get('cu')} resume={q.get('resume')} state={q.get('state') ?? 'mid'} lang={getHelpLanguage(lang as LangCode, gender)} access={access} sector={sector} region={region} daily={q.get('daily')} askGender={q.get('askGender') === '1' ? (lang as LangCode) : undefined} />;
  }
  // The whole cast in every mood, big, for judging the drawings.
  if (shot === 'cast') {
    const moods: Mood[] = ['idle', 'happy', 'sad', 'pleased', 'thinking', 'cheer'];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${moods.length}, 1fr)`, gap: 8, padding: 16 }}>
        {CAST.flatMap((who) => moods.map((m) => <Character key={who + m} who={who} mood={m} size={150} />))}
      </div>
    );
  }
  // One step of the work-rules track: /?shot=rule&lang=nl&step=scene|rule|truefalse|whatdo|whoask|
  // model|payslip|card (the default lesson for each kind is in RULE_SHOT; &lesson=r.l.loon.2 another
  // lesson, &id=<step id> one exact step). The step sits at its place in its real lesson. The
  // options are best first (true/false: Waar, Niet waar), so the right one is the 1st card and a
  // wrong one the 2nd (a true/false shot uses a true statement). &retry=1: the step comes back
  // as a mistake at the end.
  if (shot === 'rule') return <RuleShot quiet={quiet} lang={getHelpLanguage((lang ?? 'nl') as LangCode, gender)} q={q} />;
  if (shot === 'breather') {
    // The rest halfway "Herhaal vandaag" (src/lib/breather.ts): /?shot=breather&lang=pl; &at=0 plays the review from its first word.
    const words = units.slice(0, 2).flatMap((u) => u.lessons).flatMap((l) => l.words).slice(3, 13);
    const review = dailyLesson(words.map((w) => w.id));
    const list = buildLesson(review, { review: true, seed: 1 });
    return (
      <QuietLesson
        quiet={quiet} lesson={review} review breather lang={getHelpLanguage((lang ?? 'pl') as LangCode, gender)}
        exercises={list} startAt={Number(q.get('at') ?? breatherIn(list)?.at ?? 0)} onQuit={() => {}} onFinish={() => {}}
      />
    );
  }
  // "Herhaal vandaag" of the work-rules track: /?shot=daily&lang=nl, the questions of the first
  // two rules units (at most 6, lib/spaced.ts dailyRuleLesson), best option first; &at=2 the third.
  if (shot === 'daily') {
    const ids = courseUnits('regels').slice(0, 2).flatMap((u) => u.lessons.flatMap(gradedStepIds));
    const review = dailyRuleLesson(ids);
    const list = buildLesson(review, { review: true, seed: 1 }).map((e) => bestFirst(e as RuleExercise));
    return (
      <QuietLesson
        quiet={quiet} lesson={review} review lang={getHelpLanguage((lang ?? 'nl') as LangCode, gender)}
        exercises={list} startAt={Number(q.get('at') ?? 0)} onQuit={() => {}} onFinish={() => {}}
      />
    );
  }
  const { lesson } = findLesson('l.gear')!;
  // The trial of 28 December 2026: three new words, /?shot=proef&lang=pl&flow=nu|vanzelf|knop&ids=w.tillen,w.hamer,w.helm
  if (shot === 'proef') {
    setProefFlow((q.get('flow') ?? 'nu') as ProefFlow);
    const all = units.flatMap((u) => u.lessons.flatMap((l) => (l.steps?.length ? [] : l.words ?? [])));
    const list = (q.get('ids') ?? 'w.tillen,w.hamer,w.helm').split(',').map((id) => ({ kind: 'intro' as const, word: all.find((w) => w.id === id)! }));
    return <QuietLesson quiet={quiet} lesson={lesson} review={false} lang={getHelpLanguage(lang as LangCode, gender)} exercises={list} startAt={0} onQuit={() => {}} onFinish={() => {}} />;
  }
  if (shot === 'lesson') {
    // &lesson=l.rights plays another lesson (default Safety gear).
    const picked = findLesson(new URLSearchParams(location.search).get('lesson') ?? '')?.lesson ?? lesson;
    const at = Number(new URLSearchParams(location.search).get('at') ?? 0);
    return (
      <QuietLesson
        quiet={quiet}
        lesson={picked}
        review={false}
        lang={getHelpLanguage(lang as LangCode, gender)}
        exercises={buildLesson(picked, { review: false, seed: 1, quiet, sayings: q.get('sayings') === '1', readAloud: q.get('read') === '1' })}
        // &read=1: "Voorlezen" (src/lib/readAloud.ts).
        readAloud={q.get('read') === '1'}
        startAt={at}
        onQuit={() => {}}
        onFinish={() => {}}
      />
    );
  }
  const [helm, handschoenen, schoenen, hesje] = lesson.words;
  // &word=w.veiligheidsschoenen puts any course word in the spotlight (long-word checks).
  const allWords = units.flatMap((u) => u.lessons.flatMap((l) => l.words));
  const focus = allWords.find((w) => w.id === word);
  // &options=w.maandag,w.zaterdag,w.week: the picture choice with these words (the first is asked).
  const picked = (q.get('options') ?? '').split(',').map((id) => allWords.find((w) => w.id === id)).filter((w) => w !== undefined);
  const exercises: Record<string, Exercise> = {
    // &text=1: text cards (a review's help language → Dutch; a non-Latin reader gets a speaker per card).
    dutch: {
      kind: 'dutch',
      word: picked[0] ?? helm,
      options: picked.length > 1 ? picked : [hesje, handschoenen, helm],
      ...(q.get('text') === '1' ? { textOnly: true } : {}),
    },
    meaning: { kind: 'meaning', word: focus ?? hesje, options: [handschoenen, schoenen, focus ?? hesje] },
    // Ear training in today's review: /?shot=ear (man or maan, by ear, the day's voice; &turn=2 another voice).
    ear: (() => { const man = allWords.find((w) => w.id === 'w.kl.man')!; const maan = allWords.find((w) => w.id === 'w.kl.maan')!; return { kind: 'dutch' as const, word: maan, options: [man, maan], ear: Number(q.get('turn') ?? 1) }; })(),
    intro: { kind: 'intro', word: focus ?? hesje },
    listen: { kind: 'listen', word: focus ?? schoenen, options: [helm, focus ?? schoenen, hesje] },
    // With options: a non-Latin help language picks the written word (unless writing is on).
    // &pick=1: as in the first units (PROGRESSION.type), hear and pick for every learner.
    type: { kind: 'type', word: helm, options: [hesje, helm, handschoenen], ...(q.get('pick') === '1' ? { pick: true as const } : {}) },
    // Guided matching: three pairs (lib/exercises.ts MATCH_PAIRS).
    match: { kind: 'match', words: [helm, handschoenen, hesje] },
    // &all=1: all the tiles at once (later units, PROGRESSION.buildAll).
    // &nl=… builds that Dutch line instead (with the first sentence's meaning), e.g. a question.
    build: (() => { const sentence = q.get('nl') ? { ...lesson.sentences[0], nl: q.get('nl')! } : lesson.sentences[0]; return { kind: 'build' as const, sentence, tiles: buildTiles(sentence, lesson, createRng(3)), ...(q.get('all') === '1' ? { all: true as const } : {}) }; })(),
  };
  // "Zet het vooraan" (PROGRESSION.front): /?shot=front, the e-mail line "Ik verstuur de mail morgen.".
  // &front=l.… another lesson's line (e.g. one with two words put first: "Elke dag kijk ik in de app.").
  const mail = findLesson(q.get('front') ?? 'l.email')!.lesson;
  exercises.front = frontExercise(frontSource(mail)!, mail, createRng(3));
  // "Zeg dat het klaar is" (PROGRESSION.past): /?shot=past, "Ik ruim mijn plek op." → "Ik heb mijn plek opgeruimd.".
  const handover = findLesson('l.handover')!.lesson;
  exercises.past = pastExercise(pastSource(handover)!, handover, createRng(3));
  // The shift chat: "Wanneer begint je dienst?" → "Morgen om zeven uur." (right), "Tot morgen!" (wrong).
  const coffee = findLesson('l.shift')!.lesson.dialogues![0];
  const byeReply = allReplies.find((r) => r.id === 'c.hello.a')!;
  exercises.chat = { kind: 'chat', dialogue: coffee, options: [coffee.reply, byeReply], ...(q.get('hint') === '1' ? { hint: true as const } : {}) };
  // &reverse=1: the chat the other way round (the reply given, pick the colleague's question).
  if (q.get('reverse') === '1') exercises.chat = { kind: 'chat', dialogue: coffee, options: [coffee.prompt, { ...byeReply, nl: 'Ben je ziek?', en: 'Are you sick?' }], reverse: true };
  // The pick before the sentence of "Probeer het vandaag" (workPick): &lesson=l.people (the default).
  const workPickEx = buildLesson(findLesson(q.get('lesson') ?? 'l.people')!.lesson, { review: false, seed: 1, speak: true, recorded: () => true }).find((e) => e.kind === 'chat' && e.work);
  if (workPickEx) exercises.workpick = workPickEx;
  // Workplace culture: the speak-up tip and its situation (best option listed first);
  // &tip=l.hello another lesson's tip (that one quotes Dutch: "Zeg maar jij, hoor!").
  const speakTip = tipForLesson(q.get('tip') ?? 'l.speakup') ?? tipForLesson('l.speakup')!;
  // The tip in two pages: &part=read (default) or &part=say; &part=both as before the split.
  const tipPart = q.get('part');
  exercises.tip = { kind: 'tip', tip: speakTip, ...(tipPart === 'both' ? {} : { part: tipPart === 'say' ? 'say' as const : 'read' as const }) };
  exercises.situation = { kind: 'situation', tip: speakTip, options: speakTip.options };
  // A saying in a later lesson (src/content/sayings.ts): /?shot=saying, and its question
  // /?shot=saying-ask; &saying=l.health another lesson's saying (default De klant is koning).
  const saying = sayingForLesson(q.get('saying') ?? 'l.checkout') ?? sayingForLesson('l.checkout')!;
  exercises.saying = { kind: 'saying', saying };
  const sayingAsk = sayingQuestion(saying);
  exercises['saying-ask'] = { kind: 'situation', tip: sayingAsk, options: sayingAsk.options };
  // "Snap je het?" in today's review: /?shot=snap, "Draag altijd je helm." at the real pace; the
  // right meaning is the 1st card (a wrong one the 2nd). Tap "Ja, oké." or "Kunt u dat herhalen?".
  const shiftLine = findLesson('l.shift')!.lesson.sentences[0];
  const askLine = askAgainLine();
  if (askLine) exercises.snap = { kind: 'snap', sentence: lesson.sentences[0], options: [lesson.sentences[0], shiftLine, lesson.sentences[1]], ask: askLine };
  // Speaking practice: /?shot=speak (idle), speak-rec (recording), speak-compare (after recording),
  // speak-off (no microphone); &item=sentence asks a short sentence instead of a word.
  if (shot.startsWith('speak')) {
    const phase = ({ 'speak-rec': 'recording', 'speak-compare': 'review', 'speak-off': 'off' } as const)[shot] ?? 'idle';
    setSpeakShotPhase(phase);
    // &refused=1 (with speak-off): the browser refused the microphone ("Zet de microfoon aan").
    setSpeakShotRefused(q.get('refused') === '1');
    const item = q.get('item') === 'sentence' ? lesson.sentences[0] : focus ?? handschoenen;
    // &heard=ik%20draag%20mijn: with "Laat de telefoon luisteren (proef)", what the phone heard
    // (judged as in the app); &heard=same the item itself, &heard=almost without its last word,
    // &heard=wait while it listens.
    const heard = q.get('heard');
    setSpeakShotHeard(heard === 'same' ? item.nl : heard === 'almost' ? item.nl.split(' ').slice(0, -1).join(' ') : heard ?? undefined);
    // &then=2026-10-12 (with speak-compare): "Toen en nu", as if this sentence's first recording was
    // made that day (src/lib/firstVoice.ts), without waiting a week; no sound.
    const then = /^\d{4}-\d{2}-\d{2}$/.test(q.get('then') ?? '') ? q.get('then')!.split('-').map(Number) : null;
    setSpeakShotThen(then ? new Date(then[0], then[1] - 1, then[2], 9).getTime() : undefined);
    // &together=due|count|on|done (with speak or speak-off): "Zeg het samen" (src/lib/chorus.ts): its
    // button, the 3-2-1 (at 2), the voice saying it (the wave), or done ("Nu alleen" over the microphone).
    // &brave=1: Bram's one-time "Fouten mogen".
    const together = q.get('together');
    setSpeakShotChorus((['due', 'count', 'on', 'done'] as const).find((c): c is ChorusState => c === together));
    setSpeakShotBrave(q.get('brave') === '1');
    // &turn=1: "Wat zeg je?" after the chat (the shift chat): the reply is what to say.
    // &work=l.gear: "Wat zeg je?" on the sentence of "Probeer het vandaag" of that lesson (its moment;
    // l.people a moment with a Dutch quote, l.hello none: the meaning).
    const work = q.get('work') ? workTurn(findLesson(q.get('work')!)!.lesson, () => true) : undefined;
    exercises[shot] = work ?? (q.get('turn') ? { kind: 'speak', item: { ...coffee.reply }, turn: coffee } : { kind: 'speak', item });
  }
  const ex = exercises[shot] ?? exercises.dutch;
  // A few intro exercises in front would move the progress bar; pad so it sits at ~40%.
  const pad: Exercise[] = Array.from({ length: 3 }, () => ex);
  // The chat page sits a little further into the lesson (~55%), as in the reference.
  const before: Exercise[] = shot === 'chat' ? [...pad, ...pad, ex] : pad;
  return (
    <QuietLesson
      quiet={quiet}
      lesson={shot === 'chat' ? findLesson('l.shift')!.lesson : lesson}
      review
      lang={getHelpLanguage(lang as LangCode, gender)}
      exercises={[...before, ex, ...pad]}
      startAt={shot === 'retry' ? before.length + pad.length + 2 : before.length}
      // /?shot=retry: the lesson is through and three mistakes come back (the second is on now).
      // They come back in a new form, as in a real lesson (lib/exercises.ts forRetry).
      repeats={shot === 'retry' ? [exercises.meaning, exercises.dutch, exercises.build].map((e, i) => forRetry(e, lesson, i + 1)) : undefined}
      onQuit={() => {}}
      onFinish={() => {}}
    />
  );
}

/** The default real step per kind for /?shot=rule (true/false: a true statement). */
const RULE_SHOT: Record<RuleKind, { lesson: string; id?: string }> = {
  scene: { lesson: 'r.l.ziek.1' },
  rule: { lesson: 'r.l.ziek.1' },
  truefalse: { lesson: 'r.l.ziek.1', id: 'r.l.ziek.1.tf1' },
  whatdo: { lesson: 'r.l.ziek.1' },
  whoask: { lesson: 'r.l.loon.2' },
  model: { lesson: 'r.l.ziek.1' },
  payslip: { lesson: 'r.l.loon.2' },
  // The roster (a sum). Others: &id=r.l.winkel.3.ca1 (kassabon), r.l.afronden.1.ca1 (werkbon).
  card: { lesson: 'r.l.rekenen.1', id: 'r.l.rekenen.1.ca1' },
};

/** Best option first (a fixed order for the screenshot and the max-3 counter). */
function bestFirst(ex: RuleExercise): RuleExercise {
  const sort = <T extends { best: boolean }>(xs: readonly T[]) => [...xs].sort((a, b) => Number(b.best) - Number(a.best));
  switch (ex.kind) {
    case 'whatdo': return { ...ex, step: { ...ex.step, options: sort(ex.step.options) } };
    case 'whoask': return { ...ex, step: { ...ex.step, options: sort(ex.step.options) } };
    case 'payslip': return { ...ex, step: { ...ex.step, options: sort(ex.step.options) } };
    case 'card': return { ...ex, step: { ...ex.step, options: sort(ex.step.options) } };
    default: return ex;
  }
}

function RuleShot({ quiet, lang, q }: { quiet: boolean; lang?: ReturnType<typeof getHelpLanguage>; q: URLSearchParams }) {
  const kindParam = q.get('step');
  const kind: RuleKind = RULE_KINDS.find((k) => k === kindParam) ?? 'whatdo';
  const id = q.get('id') ?? (q.get('lesson') ? null : RULE_SHOT[kind].id ?? null);
  // With the regions' rules units (&lesson=rg.zl.r.l.4: the dialect card is its rule step &id=rg.zl.r.l.4.ru2).
  const all = [...courseUnits('regels'), ...allRegionUnits('regels')].flatMap((u) => u.lessons);
  const lesson = (id ? all.find((l) => l.steps?.some((s) => s.id === id)) : undefined)
    ?? all.find((l) => l.id === (q.get('lesson') ?? RULE_SHOT[kind].lesson) && l.steps?.some((s) => s.kind === kind))
    ?? all.find((l) => l.steps?.some((s) => s.kind === kind))
    ?? all[0];
  const list = buildRuleLesson(lesson, { seed: 1 }).map((e) => bestFirst(e as RuleExercise));
  const at = Math.max(0, list.findIndex((e) => (e as RuleExercise).step.id === id || (!id && e.kind === kind)));
  const retry = q.get('retry') === '1';
  return (
    <QuietLesson
      quiet={quiet}
      lesson={lesson}
      review={false}
      lang={lang}
      exercises={list}
      repeats={retry ? [list[at]] : undefined}
      startAt={retry ? list.length : at}
      onQuit={() => {}}
      onFinish={() => {}}
    />
  );
}

const doneIds = (...ids: string[]) => Object.fromEntries(ids.map((id) => [id, { best: 1, times: 1 }]));
const unitLessons = (...ids: string[]) => ids.flatMap((id) => findUnit(id)?.lessons.map((l) => l.id) ?? []);

/**
 * The home in a fixed state, with a working choice (tapping a suggestion makes it current):
 *  new: nothing done; mid (and pick): the first lesson done; finished: the first unit done (2
 *  suggestions); shelf and done: four units done and the fifth started; coach: a coach link to
 *  "Pay" (marked). shot=all is All topics (a row opens its topic page); shot=topic opens &cu=.
 */
function RouteShot({ shot, state, lang: shotLang, access, sector, region, daily, askGender, unit, resume }: { shot: string; state: string; lang?: ReturnType<typeof getHelpLanguage>; access: Access; sector?: SectorChoice; region?: RegionChoice; daily: string | null; askGender?: LangCode; unit?: string | null; resume?: string | null }) {
  // The work-rules track (&lang=nl): the same states on its own course.
  const rules = shotLang?.code === 'nl';
  const rc = courseUnits('regels');
  const completed = rules ? (
    state === 'new' ? {}
    : state === 'mid' || state === 'pick' || state === 'coach' ? doneIds(rc[0]?.lessons[0]?.id ?? '')
    : state === 'finished' ? doneIds(...unitLessons(rc[0]?.id ?? ''))
    : doneIds(...unitLessons(...rc.slice(0, 2).map((u) => u.id)), rc[2]?.lessons[0]?.id ?? '')
  ) :
    state === 'new' ? {}
    : state === 'mid' || state === 'pick' || state === 'coach' ? doneIds('l.hello')
    : state === 'finished' ? doneIds(...unitLessons('u.firstday'))
    : doneIds(...unitLessons('u.firstday', 'u.help', 'u.tools', 'u.safety'), 'l.things');
  const [progress, setProgress] = useState<Progress>({
    ...emptyProgress, onboarded: true, xp: 120, streak: 7, sector: sector ?? 'none' as SectorChoice, region, completed,
    currentUnit: state === 'coach' ? 'u.pay' : undefined,
    // &askGender=1: the help language is stored, the gender is not. The work-rules track: 'nl'.
    helpLang: askGender ?? (rules ? 'nl' : null),
  });
  const lang = askGender ? getHelpLanguage(askGender, progress.gender) : shotLang;
  // &resume=1: the block's next lesson was stopped halfway ("Continue · 12/18").
  useState(() => (resume ? seedResume(resume, false) : clearSave()));
  const today = dayKey(new Date());
  // &daily=due: the "Herhaal vandaag" card, with the words of "Hello" due (the rules track: the
  // questions of its first lesson). After today's review: &daily=few, a few words still due (the
  // small "Extra ronde" button); &daily=extra, more than REVIEW_FIRST_ABOVE (src/lib/pace.ts:
  // "Extra ronde" is the first, yellow choice, the lesson the second; the rules track: as few).
  const dueItems = rules ? gradedStepIds(rc[0]?.lessons[0] ?? { id: '', title: '', words: [], sentences: [] }) : findLesson('l.hello')!.lesson.words.map((w) => w.id);
  const manyItems = rules ? rc.slice(0, 2).flatMap((u) => u.lessons).flatMap((l) => gradedStepIds(l)) : units.slice(0, 2).flatMap((u) => u.lessons).flatMap((l) => l.words.map((w) => w.id));
  const after = daily === 'extra' ? manyItems.slice(0, REVIEW_FIRST_ABOVE + 9) : dueItems.slice(0, 3);
  const card = daily === 'extra' || daily === 'few'
    ? dailyCard(Object.fromEntries(after.map((id) => [id, { box: 1, due: today }])), today, today, rules ? 'regels' : 'taal')
    : daily ? dailyCard(Object.fromEntries(dueItems.map((id) => [id, { box: 1, due: today }])), today, undefined, rules ? 'regels' : 'taal') : null;
  const words2 = learnedItems(rules ? 'regels' : 'taal', progress.completed);
  const bramParam = new URLSearchParams(location.search).get('bram');
  const bram = (['intro', 'hello', 'back', 'due', 'streak', 'done'] as const).find((k) => k === bramParam);
  const [open, setOpen] = useState<string | null>(shot === 'topic' ? unit ?? (rules ? rc[0]?.id ?? null : 'u.firstday') : null);
  const topic = open ? findUnit(open) : undefined;
  if (topic) {
    return (
      <>
        <TopicPage unit={topic} progress={progress} lang={lang} access={access} onBack={() => setOpen(null)} onAll={() => {}} onStart={() => {}} onRestart={() => {}} onCertificate={() => {}} onUpgrade={() => {}} />
        <BottomNav current="route" onTab={() => {}} lang={lang} />
      </>
    );
  }
  if (shot === 'all' || shot === 'topic') {
    return (
      <>
        <AllTopics progress={progress} lang={lang} access={access} onBack={() => {}} onOpen={setOpen} />
        <BottomNav current="route" onTab={() => {}} lang={lang} />
      </>
    );
  }
  return (
    <>
      {/* &quiet=1: "Without sound" is on (the small muted speaker in the top bar). */}
      {/* &bram=intro|hello|back|due|streak|done: Bram's line in the top bar (the flame is lit only for done;
          intro is the very first home, so no streak yet: use it with &state=new). */}
      {/* Bram's line only with &bram=… (the app's home has no greeting since the logo left the top bar). */}
      <TopBar streak={bram === 'intro' ? 0 : 7} done={!bram || bram === 'done'} words={words2} lang={lang} quiet={new URLSearchParams(location.search).get('quiet') === '1'}
        greeting={bram ? <HomeGreeting progress={progress} due={card?.due ?? 0} lang={lang} force={{ kind: bram, n: bram === 'due' ? 6 : 7 }} /> : undefined} />
      <Route
        progress={progress} lang={lang} access={access} daily={card} onDaily={() => {}}
        onStart={() => {}} onRestart={() => {}} onAll={() => {}} onUpgrade={() => {}}
        onPick={(id) => setProgress((p) => ({ ...p, currentUnit: id }))}
        focusUnit={state === 'coach' ? 'u.pay' : null}
        // As App: "Over deze regels" is one of the home's lines (the last, only with room left).
        lines={rules ? [{ id: 'rules', node: <RulesPathNote lang={lang} country={new URLSearchParams(location.search).get('country') === 'be' ? 'be' : undefined} /> }] : undefined}
        note={<NoVoiceNote lang={lang} />}
      />
      <BottomNav current="route" onTab={() => {}} lang={lang} />
    </>
  );
}

/** The lesson with a working sound toggle, as App gives it (the setting lives in progress there). */
function QuietLesson({ quiet: start, ...props }: Omit<React.ComponentProps<typeof LessonPlayer>, 'quiet' | 'onQuiet'> & { quiet: boolean }) {
  const [quiet, setQuiet] = useState(start);
  setQuietAudio(quiet);
  // &report=1: tester mode, the "Iets melden" flag in the header (src/lib/report.ts).
  return <LessonPlayer {...props} quiet={quiet} onQuiet={setQuiet} report={new URLSearchParams(location.search).get('report') === '1'} reportHint />;
}

/**
 * The coach card in a fixed state, on 30 October 2026:
 *  - full (default): four topics done (the last on the 28th), 9 days practised in the last 4 weeks
 *    (and some before: not counted), the last lesson on the 29th, and the test's start and end;
 *  - start: one topic, 3 days, only the start of the test; new: nothing done yet.
 * In the work-rules track (&lang=nl) the same, without the test (it is not in that track).
 */
function KaartShot({ lang, gender, q }: { lang: string | null; gender?: Gender; q: URLSearchParams }) {
  const name = q.get('name');
  try {
    if (name === 'ask') localStorage.removeItem('vloertaal:cert-name');
    else localStorage.setItem('vloertaal:cert-name', name === 'none' || name === null ? '' : name);
  } catch { /* ignore */ }
  const state = q.get('state') ?? 'full';
  const rules = lang === 'nl';
  const course = rules ? courseUnits('regels') : units;
  const n = state === 'new' ? 0 : state === 'start' ? 1 : 4;
  const done = course.slice(0, n);
  const completed = Object.fromEntries(done.flatMap((u) => u.lessons).map((l) => [l.id, { best: 1, times: 1 }]));
  const certDays = ['2026-10-06', '2026-10-14', '2026-10-21', '2026-10-28'];
  const days = state === 'new' ? [] : state === 'start' ? ['2026-10-26', '2026-10-28', '2026-10-29'] : ['2026-09-20', '2026-09-28', '2026-10-06', '2026-10-08', '2026-10-14', '2026-10-17', '2026-10-21', '2026-10-23', '2026-10-26', '2026-10-28', '2026-10-29'];
  const next = course[n]?.lessons[0];
  const run = (day: string, version: 'A' | 'B', r: [number, number, number]) => ({ day, version, right: { listen: r[0], words: r[1], sentences: r[2] }, of: { listen: 6, words: 6, sentences: 6 } });
  const progress: Progress = {
    ...emptyProgress, onboarded: true, helpLang: (lang as LangCode) ?? null, gender, sector: 'none', completed,
    certs: Object.fromEntries(done.map((u, i) => [u.id, certDays[state === 'start' ? 3 : i]])),
    days, lastDay: days.at(-1) ?? null, streak: days.length ? 2 : 0,
    ...(state === 'new' ? {} : { lessonDay: '2026-10-29', lastLesson: next?.id ?? done.at(-1)?.lessons.at(-1)?.id }),
    ...(state === 'new' ? {} : {
      toets: state === 'start'
        ? { v: 1 as const, instap: run('2026-10-26', 'A', [2, 3, 1]), start: '2026-10-26', unitsAt: 0 }
        : { v: 1 as const, instap: run('2026-10-02', 'A', [2, 3, 1]), eind: run('2026-10-29', 'B', [4, 5, 4]), start: '2026-10-02', unitsAt: 0 },
    }),
  };
  if (next && state !== 'new') progress.completed[next.id] = { best: 1, times: 1 };
  const l = getHelpLanguage(lang as LangCode, gender);
  return (
    <>
      <CoachCardScreen progress={progress} lang={l} onBack={() => {}} today={new Date(2026, 9, 30, 12)} />
      <BottomNav current="me" onTab={() => {}} lang={l} />
    </>
  );
}

/**
 * Settings that work in place: /?shot=settings is the menu; &page=me|lessons|phone a list, and
 * &page=<setting> one setting's page (see src/lib/settingsMenu.ts). Choices change the page, and
 * an answer goes back to its list, as in the app. &text=large|xl starts at that text size.
 */
function SettingsShot({ progress: start, access }: { progress: Progress; access: Access }) {
  const [page, setPage] = useState<SettingsPage | undefined>(() => (new URLSearchParams(location.search).get('page') as SettingsPage | null) ?? undefined);
  const [progress, setProgress] = useState<Progress>(() => ({ ...start, textSize: (new URLSearchParams(location.search).get('text') as TextSize | null) ?? 'normal' }));
  const set = (patch: Partial<Progress>) => setProgress((p) => ({ ...p, ...patch }));
  const pickSize = (textSize: TextSize) => {
    set({ textSize });
    if (textSize === 'normal') delete document.documentElement.dataset.text;
    else document.documentElement.dataset.text = textSize;
  };
  const up = (n = 1) => setPage((p) => {
    let at: SettingsPage | null | undefined = p;
    for (let i = 0; i < n && at; i++) at = SETTINGS_PARENT[at];
    return at ?? undefined;
  });
  return (
    <Settings
      progress={progress}
      lang={getHelpLanguage(progress.helpLang, progress.gender)}
      page={page}
      onPage={setPage}
      onReturn={up}
      onLang={(helpLang) => set({ helpLang })}
      onGender={(gender) => set({ gender })}
      onSector={(sector) => set({ sector })}
      onHome={(choice) => set(homeFields(choice))}
      onTheme={(theme) => set({ theme })}
      onTextSize={pickSize}
      onReadAloud={(on) => set({ readAloud: on ? true : undefined })}
      onSfeer={(sfeer) => { const next = withSfeer({ calm: undefined, play: undefined, playAsked: undefined }, sfeer); set({ calm: next.calm, play: next.play }); applyCalm(next.calm); }}
      onVoice={(voice) => set({ voice })}
      onQuiet={(quiet) => set({ quiet })}
      onTempo={(tempo) => set({ tempo })}
      onReset={() => up()}
      onRestore={() => {}}
      access={access}
      onAccess={() => {}}
      onCertificate={() => {}}
    />
  );
}

/** The onboarding gender step for a help language, with a working choice. */
function GenderShot({ lang, gender, greet }: { lang: LangCode; gender?: Gender; greet?: boolean }) {
  const [picked, setPicked] = useState(gender);
  return <GenderScreen lang={getHelpLanguage(lang, picked)} current={picked} onDone={setPicked} greet={greet} />;
}

/** A compact review sheet: many word pictures at one size with their ids, for a drawing review
 *  (/?shot=picgrid&ids=w.a,w.b or /?shot=picgrid&from=0&n=60, in the order of the id list; &size=110;
 *  &dark=1 on the dark card). */
function PictureGrid({ q }: { q: URLSearchParams }) {
  const size = Number(q.get('size') ?? 110);
  const from = Number(q.get('from') ?? 0);
  const ids = q.get('ids')?.split(',') ?? Object.keys(pictures).sort().slice(from, from + Number(q.get('n') ?? 60));
  const dark = q.get('dark') === '1';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Number(q.get('cols') ?? 8)}, ${size + 12}px)`, gap: 6, padding: 8, background: dark ? '#2b2f33' : '#fff' }}>
      {ids.map((id) => (
        <div key={id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <WordPicture id={id} emoji="❓" size={size} />
          <span style={{ font: '10px monospace', color: dark ? '#ddd' : '#333', maxWidth: size + 12, overflow: 'hidden', whiteSpace: 'nowrap' }}>{id}</span>
        </div>
      ))}
    </div>
  );
}

/** The kit's building blocks (KIT_SAMPLES), each big, at 120 and at 48 px (the 48 with the class
 *  word-pic-small, as in the app: fine detail hidden), on the light and the dark card. &only=Hand
 *  keeps the samples whose name starts with it; &size=240 the big one. */
function KitSheet({ q }: { q: URLSearchParams }) {
  const only = q.get('only');
  const big = Number(q.get('size') ?? 200);
  const samples = KIT_SAMPLES.filter(([name]) => !only || name.startsWith(only));
  return (
    <div id="kit-sheet" style={{ display: 'grid', gridTemplateColumns: `repeat(${Number(q.get('cols') ?? 2)}, auto)`, gap: 8, padding: 8, background: '#fff', width: 'max-content' }}>
      {samples.map(([name, draw]) => (
        <div key={name} style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
          {['#fff', '#1f2b33'].map((bg) => (
            <div key={bg} style={{ background: bg, borderRadius: 10, padding: 4, display: 'flex', alignItems: 'flex-end', gap: 6, border: '1px solid #dde' }}>
              <svg className="word-pic" viewBox="0 0 120 120" width={big} height={big} aria-hidden>{draw()}</svg>
              <svg className="word-pic" viewBox="0 0 120 120" width={120} height={120} aria-hidden>{draw()}</svg>
              <svg className="word-pic word-pic-small" viewBox="0 0 120 120" width={48} height={48} aria-hidden>{draw()}</svg>
            </div>
          ))}
          <span style={{ font: '11px monospace', color: '#333', writingMode: 'vertical-rl' }}>{name}</span>
        </div>
      ))}
    </div>
  );
}

/** Some word pictures by id, at 160, 120 and 48 px, on a light and on a dark card: to review
 *  drawings before their lessons exist (/?shot=pictures&ids=w.a,w.b). The big one sits on an intro
 *  card, so a moving picture moves there once, as on a lesson's intro card. */
function PictureIds({ ids }: { ids: string[] }) {
  return (
    <div className="pics-page">
      <div className="pics-grid">
        {ids.map((id) => (
          <div key={id} className="pics-cell">
            {/* On an intro card (class intro-card), so a moving picture moves here as in a lesson. */}
            <div className="pics-row intro-card" style={{ border: 0, padding: 0, background: 'none', boxShadow: 'none' }}>
              <WordPicture id={id} emoji="❓" size={160} />
            </div>
            <div className="pics-row">
              <WordPicture id={id} emoji="❓" size={120} />
              <WordPicture id={id} emoji="❓" size={48} />
              <div style={{ background: '#2b2f33', borderRadius: 12, padding: 4 }}>
                <WordPicture id={id} emoji="❓" size={48} />
              </div>
            </div>
            <span className="pics-id">{id}{pictures[id] ? '' : ' (ontbreekt)'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Every word of the course with its picture at 120 px and 48 px, grouped by unit, plus the
 *  unit banner pictures on their colours and the kit's building blocks. Words still without a
 *  picture show their emoji, dimmed; abstract words (no picture in the course) are greyed and
 *  marked "geen plaatje". */
function PicturesSheet() {
  const words = units.flatMap((u) => u.lessons.flatMap((l) => l.words));
  const done = words.filter((w) => pictures[w.id]).length;
  const abstract = words.filter((w) => w.picture === false).length;
  return (
    <div className="pics-page">
      <h1>Woordplaatjes</h1>
      <p className="pics-id">{done} / {words.length} drawn · {abstract} abstract (geen plaatje: word card only, greyed here)</p>
      <h2>Bouwstenen (kit)</h2>
      <div className="pics-grid">
        {KIT_SAMPLES.map(([name, draw]) => (
          <div key={name} className="pics-cell">
            <div className="pics-row">
              <svg viewBox="0 0 120 120" width={120} height={120} aria-hidden>{draw()}</svg>
              <svg className="word-pic word-pic-small" viewBox="0 0 120 120" width={48} height={48} aria-hidden>{draw()}</svg>
            </div>
            <span className="pics-id">{name}</span>
          </div>
        ))}
      </div>
      {units.map((unit) => {
        const banner = unitPictures[unit.id];
        return (
          <section key={unit.id}>
            <div className="pics-unit">
              {[72, 48].map((px) => (
                <div key={px} className="pics-banner" style={{ background: unit.color, width: px + 16, height: px + 16 }}>
                  {banner ? <svg viewBox="0 0 120 120" width={px} height={px} aria-hidden>{banner()}</svg> : <span className="word-emoji">{unit.emoji}</span>}
                </div>
              ))}
              <div>
                <h2 style={{ margin: 0 }}>{unit.title}</h2>
                <span className="pics-id">{unit.id} · {unit.titleNl}</span>
              </div>
            </div>
            <div className="pics-grid">
              {unit.lessons.flatMap((l) => l.words).map((w) => (
                <div key={w.id} className={`pics-cell ${w.picture === false ? 'pics-abstract' : pictures[w.id] ? '' : 'pics-missing'}`}>
                  <div className="pics-row">
                    <WordPicture id={w.id} emoji={w.emoji} size={120} />
                    <WordPicture id={w.id} emoji={w.emoji} size={48} />
                  </div>
                  {w.picture === false && <span className="pics-none" lang="nl">geen plaatje</span>}
                  {w.picture === 'hook' && <span className="pics-none" lang="nl">geheugenplaatje</span>}
                  {w.picture === 'motion' && <span className="pics-none" lang="nl">beweegt (alleen woordkaart)</span>}
                  <span className="pics-nl" lang="nl">{w.nl}</span>
                  <span className="pics-id">{w.id}</span>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      {/* The "Zo zeggen ze het" card's pictures (src/content/sayings.ts lessonSayings, by saying id). */}
      <section>
        <div className="pics-unit"><div><h2 style={{ margin: 0 }}>Zo zeggen ze het</h2><span className="pics-id">lessonSayings (zg.*)</span></div></div>
        <div className="pics-grid">
          {lessonSayings.map((s) => (
            <div key={s.id} className={`pics-cell ${pictures[s.id] ? '' : 'pics-missing'}`}>
              <div className="pics-row">
                <WordPicture id={s.id} emoji={s.emoji} size={120} />
                <WordPicture id={s.id} emoji={s.emoji} size={48} />
              </div>
              <span className="pics-nl" lang="nl">{s.nl}</span>
              <span className="pics-id">{s.id}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const KIT_SAMPLES: [string, () => React.ReactNode][] = [
  ['Hand open / point', () => (<><kit.Ground cy={108} rx={40} /><kit.Hand pose="open" x={36} y={100} scale={1.05} sleeve={[kit.PAL.blue, kit.PAL.blueShade]} /><kit.Hand pose="point" x={86} y={100} skin={kit.SKIN.jada} sleeve={['#ffc929', '#e0a800']} /></>)],
  ['Hand thumb / fist / hold', () => (<><kit.Hand pose="thumb" x={24} y={96} scale={0.85} skin={kit.SKIN.amina} /><kit.Hand pose="fist" x={60} y={96} scale={0.85} skin={kit.SKIN.henk} /><kit.Hand pose="hold" x={96} y={96} scale={0.85} /></>)],
  ['Hand side: palm down, palm up', () => (<><kit.Hand pose="side" x={10} y={40} rotate={90} skin={kit.SKIN.henk} sleeve={[kit.PAL.navyLight, kit.PAL.navyShade]} /><kit.Hand pose="side" x={110} y={86} rotate={-90} skin={kit.SKIN.jada} sleeve={[kit.PAL.green, kit.PAL.greenShade]} /></>)],
  ['Hand side: up / mirrored', () => (<><kit.Hand pose="side" x={34} y={104} skin={kit.SKIN.amina} sleeve={[kit.PAL.purple, kit.PAL.purpleShade]} /><kit.Hand pose="side" x={86} y={104} mirror skin={kit.SKIN.bram} /></>)],
  ['Hand press / pinch', () => (<><rect x="10" y="78" width="34" height="12" rx="2" fill={kit.PAL.slate} /><rect x="18" y="72" width="18" height="8" rx="2" fill={kit.PAL.red} /><kit.Hand pose="press" x={44} y={118} rotate={-14} skin={kit.SKIN.henk} sleeve={[kit.PAL.blue, kit.PAL.blueShade]} /><g transform="translate(86 106) rotate(-20)"><path d={`M${kit.PINCH[0] - 11} ${kit.PINCH[1] - 21}L${kit.PINCH[0] + 10} ${kit.PINCH[1] + 19}`} stroke={kit.PAL.sky} strokeWidth="5" strokeLinecap="round" /></g><kit.Hand pose="pinch" x={86} y={106} rotate={-20} skin={kit.SKIN.amina} sleeve={[kit.PAL.green, kit.PAL.greenShade]} /></>)],
  ['Hand grip / fist', () => (<><rect x="4" y={78 + kit.GRIP[1] - 4.5} width="68" height="9" rx="3" fill={kit.PAL.steel} /><kit.Hand pose="grip" x={38} y={78} skin={kit.SKIN.jada} sleeve={[kit.PAL.orange, kit.PAL.orangeShade]} /><kit.Hand pose="fist" x={94} y={96} scale={0.85} skin={kit.SKIN.henk} /></>)],
  ['Box / Box open', () => (<><kit.Ground cy={100} rx={50} /><kit.Box x={8} y={58} w={44} h={38} depth={12} label /><kit.Box x={60} y={58} w={42} h={38} depth={12} open /></>)],
  ['Bubble + Dots / QuestionMark', () => (<><kit.Bubble x={8} y={10} w={70} h={42}><kit.Dots cx={43} cy={31} /></kit.Bubble><kit.Bubble x={46} y={62} w={60} h={40} tail="right"><kit.QuestionMark x={76} y={82} size={28} /></kit.Bubble></>)],
  ['Arrow / CurveArrow', () => (<><kit.Arrow from={[14, 30]} to={[104, 30]} /><kit.CurveArrow from={[20, 100]} to={[100, 90]} bend={30} color={kit.PAL.orange} /></>)],
  ['Sparkle / Motion / ExclaimMark', () => (<><kit.Sparkle x={30} y={30} r={14} /><kit.Sparkle x={58} y={18} r={7} color={kit.PAL.sky} /><kit.Motion x={86} y={70} dir={-90} gap={10} len={12} /><kit.ExclaimMark x={86} y={74} size={34} /><kit.Sparkle x={30} y={84} r={10} color={kit.PAL.ok} /></>)],
  ['Clock / alarm', () => (<><kit.Ground cy={108} rx={44} /><kit.Clock cx={32} cy={70} r={24} hour={3} minute={0} /><kit.Clock cx={86} cy={62} r={22} hour={7} minute={30} bells rim={kit.PAL.red} rimShade={kit.PAL.redShade} /></>)],
  ['Calendar', () => <kit.Calendar />],
  ['Tick / Cross', () => (<><kit.Tick x={34} y={58} r={26} /><kit.Cross x={86} y={58} r={26} /></>)],
  ['Bust bram / amina', () => (<><Bust who="bram" x={34} y={116} scale={0.5} /><Bust who="amina" x={88} y={116} scale={0.5} expr="pleased" flip /></>)],
  ['Bust henk / jada', () => (<><Bust who="henk" x={34} y={116} scale={0.5} /><Bust who="jada" x={88} y={116} scale={0.5} expr="joy" flip /></>)],
];

/** Saved lesson runs for the path shots (see &resume= on the path). */
function seedResume(mode: string | null, certUnit: boolean) {
  clearSave();
  if (!mode) return;
  const put = (id: string, review: boolean, at: number, repeats: number) => {
    const lesson = findLesson(id)?.lesson;
    if (!lesson) return;
    const initial = buildLesson(lesson, { review, seed: 7 });
    const queue = [...initial, ...initial.slice(2, 2 + repeats)];
    const save = makeSave({ lessonId: id, review, quiet: false, seed: 7, initial, queue, index: at, right: 3, total: 5, words: {}, run: 0, misses: 0, now: Date.now() });
    if (save) writeSave(save);
  };
  const next = certUnit ? units[1].lessons[0].id : units[0].lessons[1].id;
  const lesson = findLesson(next)?.lesson;
  if (lesson) {
    const n = buildLesson(lesson, { review: false, seed: 7 }).length;
    put(next, false, Math.min(12, n - 1), Math.max(0, 18 - n));
  }
  if (mode === 'done') put('l.hello', true, 5, 1);
}

/** Every variant of the logo at one size, each in a box the icon script can find by its id. */
function LogoSheet({ px }: { px: number }) {
  const variants = [
    ['full-round', 'full', 'round'], ['full-square', 'full', 'square'], ['full-mask', 'full', 'mask'],
    ['small-round', 'small', 'round'], ['small-square', 'small', 'square'],
  ] as const;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 16 }}>
      {variants.map(([id, variant, shape]) => (
        <div key={id} id={`icon-${id}`} style={{ width: px, height: px, lineHeight: 0 }}>
          <LogoArt size={px} variant={variant} shape={shape} />
        </div>
      ))}
      <h1 id="logo-wordmark" className="hero-logo"><LogoMark size={52} /><Wordmark /></h1>
      <h1 id="logo-wordmark-big" className="hero-logo"><LogoMark size={88} /><Wordmark /></h1>
    </div>
  );
}

/**
 * "Laat de telefoon luisteren (proef)" in the shots: a stand-in for the on-device part of
 * SpeechRecognition (available() answers `status`; install() makes it 'available'; start() hears
 * nothing). No real recognition and no microphone. Without &listen= nothing is changed.
 */
function fakeListenApi(status: string | null) {
  if (!status) return;
  const state = { status };
  class FakeRecognition {
    lang = '';
    continuous = false;
    interimResults = false;
    maxAlternatives = 1;
    onresult = null;
    onerror = null;
    onend: (() => void) | null = null;
    start() {}
    stop() { this.onend?.(); }
    abort() { this.onend?.(); }
    static available() { return Promise.resolve(state.status); }
    static install() { state.status = 'available'; return new Promise((r) => setTimeout(() => r(true), 600)); }
  }
  let local = false;
  Object.defineProperty(FakeRecognition.prototype, 'processLocally', { get: () => local, set: (v: boolean) => { local = v; }, configurable: true });
  (window as unknown as { SpeechRecognition: unknown }).SpeechRecognition = FakeRecognition;
}

