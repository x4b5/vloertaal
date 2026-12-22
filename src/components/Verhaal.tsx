import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { VERHAAL, VERHAAL_UI, type VerhaalRegel, type VerhaalTekst } from '../content/verhaal';
import { gloss, mapText, ui, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { autoSpeak, sounds, stopSpeech } from '../lib/audio';
import { breakable } from '../lib/dutch';
import { STORY_PARTS } from '../lib/verhaal';
import { learnerVoice, voiceFor } from '../lib/voices';
import { Bi } from './Bi';
import { Character, useTalking, type CharacterId } from './Characters';
import { ChromeBack } from './ChromeBack';
import { ChoiceGrid, type Answer } from './Exercises';
import { ModeSay, SayRow } from './HelpSay';
import { CheckIcon, ChevronIcon } from './Icons';
import { NlPair } from './NlPair';
import { SpeakButton } from './SpeakButton';
import { ThemeBackdrop } from './ThemeScene';
import { useFreshCards } from './useFreshScreen';

/**
 * "Het verhaal" (src/content/verhaal.ts, docs/verhaal.md): one part, as a comic of a few pictures.
 * The cover (what happened last time, and Continue or Later), then one line a page with who says
 * it, then what the learner says (3 options), then the reply with the open end.
 *
 * Calm like the rest: nothing goes on by itself, one line a page, the Dutch large with its meaning
 * under it, and no points: a wrong pick shows the line that fits. At most three things to tap on a
 * page (the speaker, Continue, Later), or the options.
 */
type Page = 'cover' | number | 'end';

const text = (t: VerhaalTekst, lang?: HelpLanguage): Bilingual => gloss(t.id, t.en, lang);
const partOf = (n: number, lang?: HelpLanguage) =>
  mapText(text(VERHAAL_UI.deel, lang), (s) => s.replace('{n}', String(n)).replace('{m}', String(STORY_PARTS)));
const partNl = (n: number) => VERHAAL_UI.deel.nl.replace('{n}', String(n)).replace('{m}', String(STORY_PARTS));
const voiceOf = (wie: VerhaalRegel['wie'], lang?: HelpLanguage) => (wie === 'briefje' ? learnerVoice(lang?.gender) : voiceFor(wie));
const nameOf = (who: CharacterId) => who[0].toUpperCase() + who.slice(1);

export function StoryScreen({ n, again = false, lang, onSeen, onLater, onDone, onBack, startAt = 'cover', pickForShot }: {
  /** The part, 1 to STORY_PARTS. */
  n: number;
  /** Read again from "Het verhaal" on the Hulp tab: no Later, and no "tomorrow". */
  again?: boolean;
  lang?: HelpLanguage;
  /** The end is on screen: the part counts as read. */
  onSeen?: () => void;
  onLater?: () => void;
  onDone: () => void;
  /** From the cover back to where it was opened (only `again`: after a lesson there is Later). */
  onBack?: () => void;
  /** Screenshots: the page to open on, and an option picked there. */
  startAt?: Page;
  pickForShot?: number;
}) {
  const part = VERHAAL[n - 1];
  const [page, setPage] = useState<Page>(startAt);
  const [answer, setAnswer] = useState<Answer | null>(pickForShot === undefined ? null : { correct: pickForShot === part.goed, done: true, given: [part.opties[pickForShot].id] });
  const mainRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const fresh = useFreshCards(String(page));
  const rtl = lang?.dir === 'rtl';
  const last = part.regels.length - 1;
  const line = page === 'cover' ? undefined : page === 'end' ? part.slot : part.regels[page];
  const asking = page === last;

  useEffect(() => {
    return stopSpeech;
  }, []);
  // A new page: it is said by itself (not in "Without sound"), and the focus goes to it.
  useEffect(() => {
    if (line && !answer) autoSpeak(line.nl, false, 'nl', voiceOf(line.wie, lang));
    if (page === 'end') onSeen?.();
    if (first.current) { first.current = false; return; }
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [page]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = useCallback(() => {
    // The second tap of a double tap would skip a line that was never read.
    if (fresh()) return;
    stopSpeech();
    if (page === 'cover') setPage(0);
    else if (page === 'end') onDone();
    else if (page < last) setPage(page + 1);
    else { setAnswer(null); setPage('end'); }
  }, [page, last, onDone, fresh]);
  const previous = () => {
    stopSpeech();
    setAnswer(null);
    setPage(page === 'end' ? last : page === 0 || page === 'cover' ? 'cover' : page - 1);
  };
  const onAnswer = (a: Answer | null) => {
    if (!a || answer) return;
    if (a.correct) sounds.correct();
    setAnswer(a);
    // What fits is said in the learner's own voice, also after another pick.
    window.setTimeout(() => autoSpeak(part.opties[part.goed].nl, false, 'nl', learnerVoice(lang?.gender)), 350);
  };

  const canGo = !asking || Boolean(answer);
  const go = ui('continue', lang);
  const later = ui('certLater', lang);
  return (
    <div className="player story" dir={rtl ? 'rtl' : undefined}>
      <div className="screen-head story-head">
        {(page !== 'cover' || onBack) && <ChromeBack lang={lang} onBack={page === 'cover' ? onBack! : previous} />}
        {page === 'cover'
          ? <h1 className="story-kicker"><NlPair nlFirst nl={VERHAAL_UI.titel.nl} nlClass="story-kicker-nl" text={text(VERHAAL_UI.titel, lang)} /></h1>
          : <h1 className="story-kicker"><span className="story-kicker-nl" lang="nl" dir="ltr">{breakable(part.titel.nl)}</span></h1>}
      </div>
      <div className="player-body story-body" ref={mainRef} tabIndex={-1}>
        {page === 'cover' ? (
          <Cover n={n} lang={lang} />
        ) : (
          <>
            <Line key={line!.id} line={line!} plek={part.plek} lang={lang} small={asking} happy={page === 'end'} />
            {asking && (
              <section className="story-ask">
                <h2 className="story-ask-title">
                  {part.schrijft
                    ? <NlPair nlFirst nl={VERHAAL_UI.schrijf.nl} nlClass="story-ask-nl" text={text(VERHAAL_UI.schrijf, lang)} />
                    : <NlPair nlFirst nl="Wat zeg jij?" nlClass="story-ask-nl" text={ui('whatDoYouSay', lang)} />}
                </h2>
                <ChoiceGrid
                  className="choices-rows story-choices"
                  options={part.opties}
                  correctId={part.opties[part.goed].id}
                  locked={Boolean(answer)}
                  stamp={false}
                  lang={lang}
                  onAnswer={onAnswer}
                  render={(o) => (
                    <span className="choice-text">
                      <span lang="nl" dir="ltr" className="choice-nl">{breakable(o.nl)}</span>
                      <Bi className="story-choice-help" text={text(o, lang)} />
                    </span>
                  )}
                />
              </section>
            )}
            {page === 'end' && (
              <div className="story-end" role="status">
                <Dots n={n} />
                {n === STORY_PARTS
                  ? <Bi className="story-end-text" text={text(VERHAAL_UI.uit, lang)} />
                  : !again && <Bi className="story-end-text" text={text(VERHAAL_UI.morgen, lang)} />}
              </div>
            )}
          </>
        )}
      </div>
      <footer className="player-foot">
        <div className="foot-inner">
          <div className="foot-actions story-actions">
            {canGo && (
              <SayRow text={go.help} lang={lang}>
                <button type="button" className="btn btn-go btn-primary story-go" onClick={next}>
                  <Bi className="btn-label" text={go} />
                  <span className="btn-block" aria-hidden><ChevronIcon size={26} /></span>
                </button>
              </SayRow>
            )}
            {page === 'cover' && onLater && (
              <SayRow text={later.help} lang={lang}>
                <button type="button" className="btn btn-ghost story-later" onClick={onLater}><Bi text={later} /></button>
              </SayRow>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

/** The parts as dots, the ones read filled: how far the story is. */
function Dots({ n }: { n: number }) {
  return (
    <span className="story-dots" aria-hidden>
      {VERHAAL.map((a) => <span key={a.n} className={a.n <= n ? 'story-dot story-dot-on' : 'story-dot'} />)}
    </span>
  );
}

/** The place, with who is there. */
function Stage({ plek, small, children }: { plek: Parameters<typeof ThemeBackdrop>[0]['theme']; small?: boolean; children: ReactNode }) {
  return (
    <div className={`story-stage ${small ? 'story-stage-small' : ''}`} aria-hidden>
      <ThemeBackdrop theme={plek} />
      <div className="story-stage-cast">{children}</div>
    </div>
  );
}

function Cover({ n, lang }: { n: number; lang?: HelpLanguage }) {
  const part = VERHAAL[n - 1];
  const before = n > 1 ? VERHAAL[n - 2].slot : undefined;
  // Who is in this part, in the order they speak (at most three fit beside each other).
  const cast = [...new Set([...part.regels.map((r) => r.wie), part.slot.wie].filter((w): w is CharacterId => w !== 'briefje'))].slice(0, 3);
  const title = text(part.titel, lang);
  return (
    <section className="story-cover">
      <Stage plek={part.plek}>{cast.map((who) => <Character key={who} who={who} size={cast.length > 2 ? 118 : 140} />)}</Stage>
      <div className="story-cover-text">
        <p className="story-part"><NlPair nlFirst nl={partNl(n)} text={partOf(n, lang)} nlClass="story-part-nl" className="story-part-help" /></p>
        <h2 className="story-title">
          <span lang="nl" dir="ltr" className="story-title-nl">{breakable(part.titel.nl)}</span>
          <Bi className="story-title-help" text={title} />
        </h2>
        <Dots n={n - 1} />
      </div>
      {before && (
        <div className="story-before">
          <p className="story-before-label"><NlPair nlFirst nl={VERHAAL_UI.vorige.nl} text={text(VERHAAL_UI.vorige, lang)} /></p>
          <div className="story-before-line">
            <span aria-hidden><Character who={before.wie as CharacterId} crop="head" size={44} /></span>
            <p>
              <span className="story-before-nl" lang="nl" dir="ltr">{breakable(before.nl)}</span>
              <Bi className="story-help" text={text(before, lang)} />
            </p>
          </div>
        </div>
      )}
      <ModeSay text={title.help} lang={lang} auto />
    </section>
  );
}

/** One line: who says it in the place where it happens, or the note itself. */
function Line({ line, plek, lang, small, happy }: { line: VerhaalRegel; plek: Parameters<typeof ThemeBackdrop>[0]['theme']; lang?: HelpLanguage; small?: boolean; happy?: boolean }) {
  const talking = useTalking([line.nl], false);
  const help = text(line, lang);
  const note = line.wie === 'briefje';
  const speaker = <SpeakButton glyph text={line.nl} voice={voiceOf(line.wie, lang)} help={lang} needsDevice />;
  return (
    <section className={`story-line ${note ? 'story-line-note' : ''}`}>
      <Stage plek={plek} small={small}>
        {note ? <NotePaper /> : <Character who={line.wie as CharacterId} mood={happy ? 'pleased' : 'idle'} talking={talking} size={small ? 104 : 168} />}
      </Stage>
      <div className={note ? 'story-paper' : 'story-bubble'}>
        {!note && <span className="story-who">{nameOf(line.wie as CharacterId)}</span>}
        <p className="story-say">
          <span className="story-nl" lang="nl" dir="ltr">{breakable(line.nl)}</span>
          {speaker}
        </p>
        <Bi className="story-help" text={help} />
        <ModeSay text={help.help} lang={lang} auto />
      </div>
    </section>
  );
}

/** The folded note as it lies there: paper and a few blue lines (the blue pen is a clue). */
function NotePaper() {
  return (
    <svg className="story-note-pic" viewBox="0 0 120 96" width="150" focusable="false">
      <path d="M14 16l84-8 8 74-84 8z" fill="#fffdf4" stroke="#8a7f68" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M98 8l8 74-20-14z" fill="#e9e1cb" />
      <path d="M28 34q8-6 14 0t14 0 14-1M30 50q9-6 16 0t16-1M32 66q8-5 14 0t10-1" fill="none" stroke="#2f5fb3" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** "Het verhaal" from the Hulp tab: the parts read so far, each to read again (a list: one tap a row). */
export function StoryList({ read, lang, onBack, onOpen }: { read: number; lang?: HelpLanguage; onBack: () => void; onOpen: (n: number) => void }) {
  return (
    <div className="screen story-list" dir={lang?.dir === 'rtl' ? 'rtl' : undefined}>
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1 className="sm-title"><NlPair nlFirst nl={VERHAAL_UI.titel.nl} nlClass="sm-title-nl" text={text(VERHAAL_UI.titel, lang)} /></h1>
      </div>
      <p className="muted story-list-part"><NlPair nlFirst nl={partNl(read)} text={partOf(read, lang)} /></p>
      <ul className="hub-links" data-list="story">
        {VERHAAL.slice(0, read).map((a) => (
          <li key={a.n}>
            <button type="button" className="hub-card" onClick={() => onOpen(a.n)}>
              <span className="hub-icon story-list-n" aria-hidden>{a.n}</span>
              <span className="hub-text"><NlPair content nlFirst nl={a.titel.nl} nlClass="hub-nl" text={text(a.titel, lang)} /></span>
              <CheckIcon size={22} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
