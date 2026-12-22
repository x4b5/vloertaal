import { useState, type ReactNode } from 'react';
import { gloss, mapText, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { WEEK_TOLD } from '../content/pro';
import { dropAsk } from '../lib/dropAsk';
import { breakable } from '../lib/dutch';
import { dutchUi } from '../lib/track';
import { learnerVoice } from '../lib/voices';
import type { WeekHere } from '../lib/week';
import { Bi } from './Bi';
import { Character } from './Characters';
import { ChromeBack } from './ChromeBack';
import { ModeSay, SayRow } from './HelpSay';
import { CheckIcon } from './Icons';
import { NlPair } from './NlPair';
import { SpeakButton } from './SpeakButton';
import { useFreshCards } from './useFreshScreen';
import '../week.css';

/**
 * "Weekopdracht" (src/lib/week.ts, docs/weekopdracht.md): a coach's task for the group, opened by the
 * link in the group chat. Three steps, one at a time to tap: do the lesson, say its sentence at
 * work, tell the group. In Werkregels there is no lesson step: the sentence, and "Gelukt?".
 *
 * Nobody sees what a learner does here: "Vertel het je groep" opens the phone's own share sheet, with
 * a text the learner sends or not.
 */
export function WeekPage({ task, lessonDone, lang, onBack, onLesson, onSaid }: {
  task: WeekHere;
  lessonDone: boolean;
  lang?: HelpLanguage;
  onBack: () => void;
  onLesson: () => void;
  onSaid: () => void;
}) {
  const { line, said, lesson } = task;
  const rtl = lang?.dir === 'rtl';
  const [copied, setCopied] = useState(false);
  // Werkregels: all in Dutch, so no lesson of the language course, no moment and no meaning.
  const rules = dutchUi(lang);
  const first = !rules && !lessonDone && !said;
  // The second tap of a double tap must not answer the next step.
  const fresh = useFreshCards(said ? 'said' : first ? 'lesson' : 'ask', 600);
  const title = ui('weekTask', lang);
  const say = ui('weekSay', lang);
  const when = line.when && !rules ? mapText(gloss(line.when.id, line.when.en, lang), dropAsk) : undefined;
  const meaning = line.en && !rules ? gloss(line.id, line.en, lang) : undefined;
  const tell = ui('weekTell', lang);
  const share = async () => {
    const text = WEEK_TOLD.replace('{zin}', line.nl);
    try {
      if (navigator.share) { await navigator.share({ text }); return; }
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (e) {
      // The learner closed the share sheet: nothing more to do.
      if ((e as DOMException | undefined)?.name === 'AbortError') return;
      window.prompt('Kopieer dit bericht:', text);
    }
  };
  return (
    <div className="screen week-page" dir={rtl ? 'rtl' : undefined}>
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1 className="sm-title"><NlPair nlFirst nl="Weekopdracht" nlClass="sm-title-nl" text={title} /></h1>
      </div>
      <ModeSay text={title.help} lang={lang} auto />
      <ol className="week-steps">
        {!rules && (
          <Step n={1} done={lessonDone || said} now={first}>
            <NlPair nlFirst nl="Doe de les" nlClass="week-step-nl" className="week-step-help" text={ui('weekLesson', lang)} />
            {first && <Bi className="week-lesson" text={gloss(lesson.titleId ?? lesson.id, lesson.title, lang)} />}
          </Step>
        )}
        <Step n={rules ? 1 : 2} done={said} now={!first && !said}>
          <NlPair nlFirst nl="Zeg dit deze week op je werk" nlClass="week-step-nl" className="week-step-help" text={say} />
          {/* The moment only while this is the step to do, and no meaning once it is said: a page to take in at a glance. */}
          {when && !first && !said && <Bi className="week-when" text={when} />}
          <div className="week-say">
            <p className="week-say-nl" lang="nl" dir="ltr">{breakable(line.nl)}</p>
            <SpeakButton text={line.nl} glyph help={lang} voice={learnerVoice(lang?.gender)} />
          </div>
          {meaning && !said && <Bi className="week-say-help" text={meaning} />}
          <ModeSay text={[say.help, when?.help, meaning?.help].filter(Boolean).join('. ')} lang={lang} />
        </Step>
        <Step n={rules ? 2 : 3} now={said}>
          <NlPair nlFirst nl="Vertel het je groep" nlClass="week-step-nl" className="week-step-help" text={tell} />
        </Step>
      </ol>
      {said ? (
        <div className="week-foot">
          <span className="week-cheer" aria-hidden><Character who="bram" mood="cheer" size={92} /></span>
          <SayRow text={tell.help} lang={lang}>
            <button type="button" className="btn btn-primary week-btn week-tell" onClick={() => { if (!fresh()) void share(); }}>
              {copied ? <CheckIcon size={24} /> : null}
              <NlPair nlFirst nl={copied ? 'Gekopieerd' : 'Vertel het je groep'} nlClass="week-btn-nl" text={tell} />
            </button>
          </SayRow>
        </div>
      ) : first ? (
        <div className="week-foot">
          <SayRow text={ui('weekLesson', lang).help} lang={lang}>
            <button type="button" className="btn btn-primary week-btn week-do" onClick={() => { if (!fresh()) onLesson(); }}>
              <NlPair nlFirst nl="Doe de les" nlClass="week-btn-nl" text={ui('weekLesson', lang)} />
            </button>
          </SayRow>
        </div>
      ) : (
        <section className="week-foot week-ask" aria-labelledby="week-ask">
          <h2 id="week-ask"><NlPair nlFirst nl="Heb je dit op je werk gezegd?" nlClass="week-ask-nl" text={ui('geluktAsk', lang)} /></h2>
          <div className="week-answers">
            <SayRow text={ui('geluktNotYet', lang).help} lang={lang}>
              <button type="button" className="btn btn-ghost week-btn week-notyet" onClick={() => { if (!fresh()) onBack(); }}>
                <NlPair nlFirst nl="Nog niet" nlClass="week-btn-nl" text={ui('geluktNotYet', lang)} />
              </button>
            </SayRow>
            <SayRow text={ui('geluktYes', lang).help} lang={lang}>
              <button type="button" className="btn btn-primary week-btn week-yes" onClick={() => { if (!fresh()) onSaid(); }}>
                <NlPair nlFirst nl="Ja, gelukt" nlClass="week-btn-nl" text={ui('geluktYes', lang)} />
              </button>
            </SayRow>
          </div>
        </section>
      )}
    </div>
  );
}

/** A step: its number, a check once done; the one to do now stands out, the rest steps back. */
function Step({ n, done, now, children }: { n: number; done?: boolean; now?: boolean; children: ReactNode }) {
  return (
    <li className={`week-step ${done ? 'week-step-done' : ''} ${now ? 'week-step-now' : ''}`} aria-current={now ? 'step' : undefined}>
      <span className="week-step-n" aria-hidden>{done ? <CheckIcon size={22} /> : n}</span>
      <div className="week-step-text">{children}</div>
    </li>
  );
}
