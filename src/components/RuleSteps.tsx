import { useRuleHelp } from '../i18n/regelHulp';
import { useEffect, useRef } from 'react';
import type { HelpLanguage } from '../i18n/types';
import type { CardRow, CardType, DrawnCard, RuleCharacter } from '../content/regels/types';
import { cardSpeech, payslipCard } from '../content/regels/course';
import { askWhoCard } from '../content/regels/askWho';
import { ruleIconId } from '../content/regels/ruleIcons';
import { ruleAdviceLine, ruleStaleLine } from '../content/regels/disclaimer';
import { langTag, said, ui } from '../i18n';
import { autoSpeakLong, canSay, surelySilent } from '../lib/audio';
import { getSpeakSpeed } from '../lib/speakSpeed';
import { sayMode } from '../lib/sayAloud';
import { sentences } from '../lib/dutch';
import type { Exercise, RuleExercise, RuleKind } from '../lib/exercises';
import { learnerVoice, voiceFor, type VoiceRef } from '../lib/voices';
import { Character, MeAvatar, useTalking } from './Characters';
import { type Answer, ChoiceGrid, moodFor, reactClass, SayAloudLine, useSayAloud } from './Exercises';
import { CheckIcon, InfoIcon } from './Icons';
import { SourceNote } from './SourceNote';
import { SpeakButton } from './SpeakButton';
import { SpokenWords } from './SpokenWords';
import { SpeedSlider } from './SpeedSlider';
import { useSpeakSpeed } from './useSpeakSpeed';
import { useVoices } from './useVoices';
import { DialectLine } from './Dialect';
import { WordPicture } from '../pictures';

/**
 * The work-rules track (Werkregels): one component per kind of step (src/content/regels/types.ts).
 * Everything here is plain Dutch, shown as it is (no translation, no English) and marked
 * lang="nl". The look is the lesson's own: the kraft tag, paper labels with an ink edge, the
 * answer cards of ChoiceGrid (a tap is the answer), the cast as calm narrators.
 *
 * At most three things to tap on a screen (speakers, one per text, and the lesson ✕ not
 * counted): a story, a rule card and a model sentence have only Continue; true/false has two
 * cards, the other questions at most three, and the button only comes after the tap (as in the
 * situation exercise). The rows of a drawn card (the payslip too) are not buttons.
 *
 * Every Dutch text block has one speaker (SpeakButton `long`: the phone reads it sentence by
 * sentence, or one recording of the whole text). Without a recording and without a Dutch phone
 * voice it is hidden (`needsDevice`): Dutch is never read by an English voice.
 */

interface RuleProps<K extends RuleKind> {
  ex: Extract<Exercise, { kind: K }>;
  lang?: HelpLanguage;
  /** True after the answer: the cards lock and the best one is marked. */
  locked: boolean;
  onAnswer: (a: Answer | null) => void;
  verdict?: 'right' | 'wrong';
  run?: number;
  misses?: number;
}

const NAMES: Record<RuleCharacter, string> = { bram: 'Bram', amina: 'Amina', henk: 'Henk', jada: 'Jada' };

/** One Dutch speaker for a text block (hidden when nothing can say it). `name`: what a screen
 *  reader calls it ("Afspelen: Rooster") when the whole text is right beside it anyway (a drawn
 *  card: its rows are read as a list, not twice); default "Afspelen: <the text>". */
function Say({ text, lang, voice, glyph = true, name, speed }: { text: string; lang?: HelpLanguage; voice?: VoiceRef; glyph?: boolean; name?: string; speed?: number }) {
  return <SpeakButton text={text} long needsDevice glyph={glyph} help={lang} voice={voice} label={name ? speakerName(name, lang) : undefined} speed={speed} />;
}

/** The screen-reader name of a speaker that reads a whole drawn card: "Afspelen: Loonstrook, Maart". */
export const speakerName = (what: string, lang?: HelpLanguage) => `${said(ui('playAudio', lang))}: ${what}`;

/** Answers with at least this many words in one of them are sentences ("Hij belt zelf de chef,
 *  ruim vóór 10 uur."), not a number or a word ("300 euro", "Waar"). */
export const SAY_OPTION_WORDS = 4;

const wordCount = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

/**
 * The speakers beside the answer cards (ChoiceGrid `side`), or none. When the answers are
 * sentences, every card has one (the UX evaluation, 4 November 2026: three answers of ten words
 * each, about 30 words on a screen, could not be heard), so a learner who reads little hears them
 * all. Short answers ("300 euro") have none. One speaker per answer, not one per sentence, beside
 * the card and outside its tap area: hearing an answer never picks it. An answer that is said out
 * loud (`say`) always has one, in "your" voice (the learner's character); a card without one keeps
 * its place empty, so the cards line up.
 */
export function optionSpeakers<T>(options: readonly T[], spoken: (o: T) => string, lang?: HelpLanguage, voice?: (o: T) => VoiceRef | undefined, says?: (o: T) => boolean) {
  const sentences = options.some((o) => wordCount(spoken(o)) >= SAY_OPTION_WORDS);
  const has = (o: T) => sentences || Boolean(says?.(o));
  if (!options.some(has)) return undefined;
  return (o: T) => (has(o)
    ? <span className="rule-option-say"><Say text={spoken(o)} lang={lang} voice={voice?.(o)} /></span>
    : <span className="rule-option-say" aria-hidden />);
}

/** A question with its speaker: the text a learner answers (focus lands here on a new step). */
function Question({ text, lang, who, verdict, run, misses }: {
  text: string;
  lang?: HelpLanguage;
  /** A small colleague beside a short question, nodding or tilting their head after the answer. */
  who?: RuleCharacter;
  verdict?: 'right' | 'wrong';
  run?: number;
  misses?: number;
}) {
  return (
    <div className="rule-q">
      <div className="rule-q-text">
        <h2 className="prompt rule-prompt" lang="nl">{text}</h2>
        <Say text={text} lang={lang} />
      </div>
      {who && (
        <span className="speaker-char speaker-char-sm rule-q-char">
          <Character who={who} mood={moodFor(verdict, 'thinking', true)} size={68} className={reactClass(verdict, run, misses)} />
        </span>
      )}
    </div>
  );
}

/** "Verhaal": a short story, told by one of the cast, read aloud as one block. Not graded. */
export function SceneCard({ ex, lang, onAnswer }: RuleProps<'scene'>) {
  const { step } = ex;
  const who = step.who ?? 'bram';
  const story = step.lines.join(' ');
  const voice = voiceFor(who);
  // Read once per story: the voice can change while it is read (the recorded voices arrive),
  // and the story must not start over in another voice.
  const said = useRef('');
  useEffect(() => {
    onAnswer({ correct: true });
    // (Only once it was really said: a phone without a Dutch voice says nothing, and the story
    // then waits for the recorded voices.)
    if (said.current === story) return;
    if (autoSpeakLong(story, { voice })) said.current = story;
  }, [story, voice, onAnswer]);
  // The phone reads it sentence by sentence; the narrator talks along with each.
  const talking = useTalking([story, ...sentences(story)]);
  return (
    <div className="exercise rule-scene">
      <div className="rule-stage">
        <span className="rule-stage-floor" aria-hidden />
        <span className="rule-stage-char"><Character who={who} talking={talking} size={112} /></span>
        <span className="rule-stage-say">
          <span className="rule-narrator" lang="nl">{NAMES[who]} vertelt</span>
          <Say text={story} lang={lang} voice={voice} />
        </span>
      </div>
      {/* The picture idea (step.picture) is for the illustrator; screen readers get the story. */}
      <p className="prompt rule-story" lang="nl">
        {step.lines.map((line, i) => <span key={i} className="rule-line">{line}</span>)}
      </p>
    </div>
  );
}

/** The two kinds of rule, as a small tag on the card. */
export const RULE_KIND_TAG = { geschreven: 'Wet of afspraak', ongeschreven: 'Zo gaat het meestal' } as const;

/** "Regel": the rule itself. A written rule (law, contract, cao) carries the quiet advice line. */
export function RuleCard({ ex, lang, onAnswer }: RuleProps<'rule'>) {
  const { step } = ex;
  useEffect(() => { onAnswer({ correct: true }); }, [step, onAnswer]);
  const body = step.body.join(' ');
  const advice = step.rule === 'geschreven' ? ruleAdviceLine(step.id) : undefined;
  // The law check more than 90 days old: its month and where to look (src/content/lawAge.ts).
  const stale = step.rule === 'geschreven' ? ruleStaleLine(step.id) : undefined;
  // Fase 2 ("Eén app"): the title in the help language too, under the Dutch (src/i18n/regelHulp).
  const help = useRuleHelp(lang)(step.title);
  return (
    <div className="exercise rule-card">
      <div className="rule-badges">
        <span className="rule-emoji" aria-hidden><WordPicture id={ruleIconId(step.emoji)} emoji={step.emoji} size={34} /></span>
        <span className={`rule-kind rule-kind-${step.rule}`} lang="nl">{RULE_KIND_TAG[step.rule]}</span>
        {step.key && (
          <span className="rule-key" lang="nl">
            <PocketGlyph />
            Op je spiekkaartje
          </span>
        )}
      </div>
      <div className="rule-label">
        <span className="rule-label-tape" aria-hidden />
        <h2 className="prompt rule-title" lang="nl">{step.title}</h2>
        {help && lang && <p className="rule-title-help" lang={langTag(lang.code)} dir={lang.dir}>{help}</p>}
        <div className="rule-body">
          {/* A dialect word card (regio): no speaker, the words marked as Limburgish. */}
          <p lang="nl">{step.body.map((line, i) => <span key={i} className="rule-line">{step.dialect ? <DialectLine line={line} /> : line}</span>)}</p>
          {!step.dialect && <Say text={body} lang={lang} />}
        </div>
      </div>
      {/* Where to ask for your own situation: a text block with its own speaker. */}
      {advice && <p className="rule-advice" lang="nl"><InfoGlyph /><span className="rule-advice-text">{advice}</span><Say text={advice} lang={lang} /></p>}
      {stale && <p className="rule-advice rule-stale" lang="nl" role="note">{stale}</p>}
      <SourceNote id={step.id} lang={lang} />
    </div>
  );
}

/** A small folded card (the pocket card), in the tag's ink. */
function PocketGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden focusable="false">
      <rect x="3.5" y="5" width="17" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M7 10h10M7 14h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** A quiet "i" before the advice line. */
export function InfoGlyph() {
  return (
    <svg className="rule-advice-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden focusable="false">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="7.6" r="1.3" fill="currentColor" />
    </svg>
  );
}

/** The two answers of a true/false step (always in this order). */
export const TF_OPTIONS = [{ id: 'waar', text: 'Waar' }, { id: 'nietwaar', text: 'Niet waar' }] as const;

/** "Waar of niet waar?": a statement and two cards. */
export function TrueFalse({ ex, lang, locked, onAnswer, verdict, run, misses }: RuleProps<'truefalse'>) {
  const { step } = ex;
  return (
    <div className="exercise rule-tf">
      <Question text={step.statement} lang={lang} who="bram" verdict={verdict} run={run} misses={misses} />
      <ChoiceGrid
        className="choices-tf"
        options={[...TF_OPTIONS]}
        correctId={step.answer ? 'waar' : 'nietwaar'}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        stamp={false}
        render={(o) => <span className="choice-label tf-label" lang="nl">{o.text}</span>}
      />
    </div>
  );
}

/** "Wat doe je?": a situation (with a colleague's words, if any) and three ways to handle it. */
export function WhatDo({ ex, lang, locked, onAnswer, verdict }: RuleProps<'whatdo'>) {
  const { step } = ex;
  const best = step.options.find((o) => o.best)!;
  const who = step.who ?? 'henk';
  const quoteVoice = voiceFor(who);
  const talking = useTalking(step.quote ? [step.quote] : [], Boolean(step.quote));
  // An option said out loud is "your" line (the voice of the learner's character).
  const you = learnerVoice(lang?.gender);
  return (
    <div className="exercise rule-whatdo">
      <Question text={step.situation} lang={lang} />
      {step.quote && (
        <div className="speaker rule-quote">
          <span className="speaker-char"><Character who={who} mood={moodFor(verdict, 'thinking', true)} talking={talking && !verdict} size={96} /></span>
          <div className="speaker-bubble situation-text situation-says">
            <span className="situation-quote" dir="ltr">
              <span lang="nl" className="situation-nl">“{step.quote}”</span>
              <Say text={step.quote} lang={lang} voice={quoteVoice} />
            </span>
          </div>
        </div>
      )}
      <ChoiceGrid
        className="choices-rows rule-options"
        options={step.options}
        correctId={best.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        stamp={false}
        side={optionSpeakers(step.options, (o) => o.text, lang, (o) => (o.say ? you : undefined), (o) => Boolean(o.say))}
        render={(o) => <span className="choice-label" lang="nl">{o.text}</span>}
      />
    </div>
  );
}

/** What the speaker beside a place to ask says: its name, then what it is, as two sentences. */
export const whoSpeech = (c: { label: string; what: string }) => `${c.label}. ${c.what.charAt(0).toUpperCase()}${c.what.slice(1)}.`;

/** "Wie vraag je het?": up to three places to go, each with its name, a picture and a short
 *  second line that says what the place is (ASK_WHO `what`). Part of the card: no extra tap. */
export function WhoAsk({ ex, lang, locked, onAnswer, verdict, run, misses }: RuleProps<'whoask'>) {
  const { step } = ex;
  const best = step.options.find((o) => o.best)!;
  return (
    <div className="exercise rule-whoask">
      <Question text={step.question} lang={lang} who="bram" verdict={verdict} run={run} misses={misses} />
      <ChoiceGrid
        className="choices-rows rule-options rule-who"
        options={step.options}
        correctId={best.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        stamp={false}
        // The name, a pause, and what the place is ("HR of de loonadministratie. Contract, loon en vrije dagen.").
        side={optionSpeakers(step.options, (o) => whoSpeech(askWhoCard(o.who, step.id)), lang)}
        render={(o) => (
          <>
            <span className="rule-who-pic" aria-hidden><WordPicture id={ruleIconId(askWhoCard(o.who, step.id).emoji)} emoji={askWhoCard(o.who, step.id).emoji} size={38} /></span>
            <span className="choice-label rule-who-text" lang="nl">
              <span className="rule-who-name">{askWhoCard(o.who, step.id).label}</span>
              {/* A pause between the name and what it is, in the button's name (one tap, read as one). */}
              <span className="sr-only">, </span>
              <span className="rule-who-what">{askWhoCard(o.who, step.id).what}</span>
            </span>
          </>
        )}
      />
    </div>
  );
}

/** "Zo zeg je het": the situation, and the Dutch sentence "you" say, in a speech bubble. */
export function ModelLine({ ex, lang, onAnswer, soundOff = false, onSayDone }: RuleProps<'model'> & {
  soundOff?: boolean;
  /** "Zeg het hardop" is done (its bar is full): Continue fills then (src/lib/goHold.ts). */
  onSayDone?: () => void;
}) {
  const { step } = ex;
  // "Zeg het hardop" under the sentence (the owner, 5 November 2026), in Dutch only: it plays by
  // itself, so the line shows when it has sounded (src/lib/sayAloud.ts), softly without sound.
  // The speed chosen on the slider (src/lib/speakSpeed.ts), shared with the other cards that have one.
  const [speed] = useSpeakSpeed();
  // Re-checked when the phone's voices or the recorded voices arrive (the slider shows with a voice).
  useVoices();
  const sayLine = useSayAloud(step.nl, sayMode(soundOff, surelySilent(step.nl)), () => 0);
  useEffect(() => { if (sayLine.done) onSayDone?.(); }, [sayLine.done]); // eslint-disable-line react-hooks/exhaustive-deps
  // "You" say it: a neutral person icon, with the voice of the learner's character. A recording
  // of the exact sentence is used when there is one (most "Zo zeg je het" lines of the course
  // tips have one); otherwise the phone's voice.
  const voice = learnerVoice(lang?.gender);
  // Once per line (the voice may change while it is said: see SceneCard).
  const said = useRef('');
  useEffect(() => {
    onAnswer({ correct: true });
    if (said.current === step.nl) return;
    // At the speed the learner chose on the slider below (read now: a change of the slider does not say it again).
    if (autoSpeakLong(step.nl, { voice, speed: getSpeakSpeed() })) said.current = step.nl;
  }, [step, voice, onAnswer]);
  return (
    <div className="exercise rule-model">
      {/* The situation is a text block too: its own speaker, as a question's (not the sentence's voice). */}
      <div className="rule-context-row">
        <p className="prompt rule-context" lang="nl">{step.context}</p>
        <Say text={step.context} lang={lang} />
      </div>
      <div className="tip-say rule-say-card">
        <div className="tip-say-row">
          <span className="tip-char rule-me"><MeAvatar /><span className="rule-me-name" lang="nl">Jij</span></span>
          <div className="speaker-bubble tip-bubble">
            <span className="tip-phrase-nl rule-model-nl" lang="nl"><SpokenWords text={step.nl} /></span>
            <Say text={step.nl} lang={lang} voice={voice} speed={speed} />
          </div>
        </div>
        {/* Slow the voice down to say it along with the lit words; only when something can say it
            (the UX round, 19 December 2026: a slider beside a speaker that is not there). */}
        {canSay(step.nl, voice) && <SpeedSlider lang={lang} />}
        <SayAloudLine {...sayLine} lang={lang} dutchOnly />
      </div>
    </div>
  );
}

/** A small picture beside the card's heading (decoration). The payslip keeps its plain head. */
const CARD_PIC: Partial<Record<CardType, string>> = { rooster: '🗓️', kassabon: '🧾', pakbon: '📦', etiket: '🏷️', werkbon: '📋' };

/**
 * A drawn card: a roster, a receipt, a packing slip, a label, a work order or a payslip. Not
 * buttons: tapping it does nothing (the answer is one of the cards below it). After the answer
 * (`locked`) the rows the question is about light up, and a row still to work out ("?") shows
 * the answer. `say`: one speaker that reads the card (never the row still to work out).
 */
export function DrawnCardView({ card, locked, lang, say, rowClass }: {
  card: DrawnCard;
  locked: boolean;
  lang?: HelpLanguage;
  say?: boolean;
  /** An extra class per row (the payslip's own fields). */
  rowClass?: (r: CardRow, i: number) => string;
}) {
  const pic = CARD_PIC[card.type];
  const label = card.sub ? `${card.title}, ${card.sub}` : card.title;
  return (
    <figure className={`slip card card-${card.type}${say ? ' card-says' : ''}`} aria-label={label} lang="nl">
      <div className="slip-head">
        {pic && <span className="card-pic" aria-hidden><WordPicture id="" emoji={pic} size={26} /></span>}
        <span className="slip-title">{card.title}</span>
        {card.sub && <span className="slip-period">{card.sub}</span>}
        {say && <span className="card-say"><Say text={cardSpeech(card)} lang={lang} name={label} /></span>}
      </div>
      <dl className="slip-rows">
        {card.rows.map((r, i) => {
          const hit = locked && (r.hit || r.answer !== undefined);
          return (
            <div key={i} className={['slip-row', rowClass?.(r, i), r.answer !== undefined && 'card-todo', hit && 'slip-hit'].filter(Boolean).join(' ')}>
              {/* After the answer: the row the question was about, also for a screen reader. */}
              <dt>{r.label}{hit && r.answer === undefined && <span className="sr-only"> (hier gaat het om)</span>}</dt>
              {r.answer !== undefined
                ? <dd>{locked ? r.answer : <><span className="card-q" aria-hidden>?</span><span className="sr-only">nog uitrekenen</span></>}</dd>
                : r.value && <dd>{r.value}</dd>}
            </div>
          );
        })}
      </dl>
    </figure>
  );
}

/** A drawn payslip with a question; the row it is about lights up after the answer. Drawn as
 *  the `loonstrook` card (DrawnCardView), with its own fields as row classes. */
export function PayslipStep({ ex, lang, locked, onAnswer }: RuleProps<'payslip'>) {
  const { step } = ex;
  const best = step.options.find((o) => o.best)!;
  const card = payslipCard(step);
  return (
    <div className="exercise rule-payslip">
      <Question text={step.question} lang={lang} />
      <DrawnCardView card={card} locked={locked} lang={lang} say rowClass={(_r, i) => `slip-${step.slip.rows[i].field}`} />
      <ChoiceGrid
        className="choices-rows rule-options"
        options={step.options}
        correctId={best.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        stamp={false}
        side={optionSpeakers(step.options, (o) => o.text, lang)}
        render={(o) => <span className="choice-label" lang="nl">{o.text}</span>}
      />
    </div>
  );
}

/**
 * "Reken het uit" / "Lees het kaartje": a drawn card (rooster, kassabon, pakbon, etiket,
 * werkbon), a question about it and three answer cards. After the answer the card lights up
 * what it was about, and the feedback shows the steps of the sum (RuleFeedbackBody).
 */
export function CardStep({ ex, lang, locked, onAnswer }: RuleProps<'card'>) {
  const { step } = ex;
  const best = step.options.find((o) => o.best)!;
  return (
    <div className={`exercise rule-cardstep${step.sum ? ' rule-sum' : ''}`}>
      <Question text={step.question} lang={lang} />
      <DrawnCardView card={step.card} locked={locked} lang={lang} say />
      <ChoiceGrid
        className="choices-rows rule-options"
        options={step.options}
        correctId={best.id}
        locked={locked}
        lang={lang}
        onAnswer={onAnswer}
        stamp={false}
        side={optionSpeakers(step.options, (o) => o.text, lang)}
        render={(o) => <span className="choice-label" lang="nl">{o.text}</span>}
      />
    </div>
  );
}

/** The tag above a card step: a sum, or reading the card. */
export const cardTag = (step: { sum?: string[] }) => (step.sum?.length ? 'Reken het uit' : 'Lees het kaartje');

/** What the feedback label says after a rules question. */
export interface RuleVerdict {
  title: string;
  /** The picked option's own feedback. */
  own?: string;
  /** After another choice: the best answer. Its lead ("Het beste antwoord") is the title then. */
  best?: { lead: string; text: string; what?: string };
  /** A card's sum: its steps, in words and numbers ("20 × 15 = 300 euro."). */
  sum?: string[];
  /** The core of why, one or two short sentences (always in view). */
  why: string;
  /** More (where it is written, an exception): behind an ⓘ "Meer uitleg" ("Vloertaal rustiger"). */
  more?: string;
}

/** The feedback for a graded rules step: right or not, the picked option's own line, the best
 *  answer after another pick, and the why. `given`: the id of the picked option. */
export function ruleVerdict(ex: RuleExercise, correct: boolean, given?: string): RuleVerdict | null {
  switch (ex.kind) {
    case 'truefalse':
      return {
        title: correct ? 'Goed zo!' : 'Het goede antwoord is:',
        best: correct ? undefined : { lead: 'Het goede antwoord', text: ex.step.answer ? 'Waar' : 'Niet waar' },
        why: ex.step.why,
        more: ex.step.whyMore,
      };
    case 'whatdo':
    case 'payslip':
    case 'card': {
      const opts: readonly { id: string; text: string; best: boolean; feedback: string }[] = ex.step.options;
      const picked = opts.find((o) => o.id === given);
      const best = opts.find((o) => o.best)!;
      const lead = ex.kind === 'card' && ex.step.sum?.length ? 'Het goede antwoord' : 'Het beste antwoord';
      return {
        title: correct ? 'Goed zo!' : `${lead} is:`,
        // Right: no own line ('Goed. Zo weet …'): the answer is green, the why says it ("Vloertaal rustiger").
        own: correct ? undefined : picked?.feedback,
        best: correct ? undefined : { lead, text: best.text },
        ...(ex.kind === 'card' && ex.step.sum?.length ? { sum: ex.step.sum } : {}),
        why: ex.step.why,
        more: ex.step.whyMore,
      };
    }
    case 'whoask': {
      const picked = ex.step.options.find((o) => o.id === given);
      const best = ex.step.options.find((o) => o.best)!;
      return {
        title: correct ? 'Goed zo!' : 'Het beste antwoord is:',
        // Right: no own line ('Goed. Zo weet …'): the answer is green, the why says it ("Vloertaal rustiger").
        own: correct ? undefined : picked?.feedback,
        best: correct ? undefined : { lead: 'Het beste antwoord', text: askWhoCard(best.who, ex.step.id).label, what: askWhoCard(best.who, ex.step.id).what },
        why: ex.step.why,
        more: ex.step.whyMore,
      };
    }
    default:
      return null;
  }
}

/** The text of the feedback label (Dutch), for the screen reader's status line. */
export function ruleAnnouncement(v: RuleVerdict): string {
  const end = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);
  // A wrong pick: "Het beste antwoord is: <best>", then the picked option's own line.
  const head = v.best ? `${v.title} ${end(v.best.text)}` : v.title;
  return [head, v.own, ...(v.sum ?? []), v.why].filter(Boolean).map((s) => end(s!)).join(' ');
}

/** The feedback label's body for a rules question: the own line, the best answer, the why with
 *  its speaker. (The title is the label's heading, LessonPlayer.) */
export function RuleFeedbackBody({ v, lang }: { v: RuleVerdict; lang?: HelpLanguage }) {
  return (
    <>
      {/* The heading is the lead ("Het beste antwoord is:"); the answer itself green with a check. */}
      {v.best && (
        <p className="rule-fb-best feedback-answer" lang="nl">
          <span className="feedback-answer-check" aria-hidden><CheckIcon size={20} /></span>
          {v.best.what
            ? <span className="rule-fb-who"><strong>{v.best.text}</strong><span className="sr-only">, </span><span className="rule-who-what">{v.best.what}</span></span>
            : <strong>{v.best.text}</strong>}
        </p>
      )}
      {/* The picked answer's own line is a text block too: its own speaker, as the why's. */}
      {v.own && (
        <div className="rule-fb-own-row">
          <p className="rule-fb-own" lang="nl">{v.own}</p>
          <Say text={v.own} lang={lang} />
        </div>
      )}
      {v.sum && (
        <div className="rule-fb-sum">
          <div className="rule-fb-sum-body">
            <span className="feedback-kicker" lang="nl">Zo reken je het</span>
            <p lang="nl">{v.sum.map((line, i) => <span key={i} className="rule-line">{line}</span>)}</p>
          </div>
          <Say text={v.sum.join(' ')} lang={lang} />
        </div>
      )}
      {(v.best || v.own || v.sum) && <hr className="feedback-rule" />}
      <div className="feedback-why rule-fb-why">
        <p lang="nl">{v.why}</p>
        <Say text={v.why} lang={lang} />
      </div>
      {/* Where it is written, an exception: behind an ⓘ, opened in place. */}
      {v.more && (
        <details className="info-more rule-fb-more" lang="nl">
          <summary className="info-more-summary"><InfoIcon size={18} /><span>Meer uitleg</span></summary>
          {/* Up to 80 words: one speaker for the whole block (read sentence by sentence). */}
          <div className="info-more-body rule-fb-more-body">
            <p>{v.more}</p>
            <Say text={v.more} lang={lang} />
          </div>
        </details>
      )}
    </>
  );
}
