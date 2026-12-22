import { useState } from 'react';
import { taalCourseUnits } from '../content/curriculum';
import { weekMessage } from '../content/pro';
import { taalNlId } from '../content/taalBe/ids';
import { groupByTheme } from '../content/themes';
import { weekChoices, weekLink } from '../lib/week';
import { CheckIcon } from './Icons';
import '../week.css';

/**
 * The coach's side of "Weekopdracht" (src/lib/week.ts), in Dutch only, on "Voor begeleiders en
 * werkgevers": a topic, one sentence of it for at work, and the message for the group as it will be
 * sent. Shares with the phone's share sheet, or copies the message. Nothing is kept or counted here.
 */
export function WeekMaker() {
  const groups = groupByTheme(taalCourseUnits())
    .map((g) => ({ ...g, units: g.units.filter((u) => weekChoices(u).length > 0) }))
    .filter((g) => g.units.length > 0);
  const units = groups.flatMap((g) => g.units);
  const [unitId, setUnitId] = useState(() => (units[0] ? taalNlId(units[0].id) : ''));
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const unit = units.find((u) => taalNlId(u.id) === unitId) ?? units[0];
  if (!unit) return null;
  const choices = weekChoices(unit);
  const pick = choices.find((c) => c.lesson.id === lessonId) ?? choices[0];
  const text = weekMessage(unit.titleNl, pick.line.nl);
  const url = weekLink(pick.lesson.id);
  const message = `${text}\n\n${url}`;
  const send = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: 'Weekopdracht van Vloertaal', text: `${text}\n`, url }); return; }
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch (e) {
      // The coach closed the share sheet: nothing more to do.
      if ((e as DOMException | undefined)?.name === 'AbortError') return;
      window.prompt('Kopieer dit bericht:', message);
    }
  };
  return (
    <div className="week-maker">
      <label htmlFor="week-unit">Onderwerp</label>
      <select id="week-unit" value={taalNlId(unit.id)} onChange={(e) => { setUnitId(e.target.value); setLessonId(null); setCopied(false); }}>
        {groups.map((g) => (
          <optgroup key={g.key} label={g.theme?.titleNl ?? 'Meer'}>
            {g.units.map((u) => <option key={u.id} value={taalNlId(u.id)}>{u.titleNl}</option>)}
          </optgroup>
        ))}
      </select>
      <fieldset>
        <legend>De zin voor deze week</legend>
        {choices.map(({ lesson, line }) => (
          <label key={lesson.id} className="week-choice">
            <input type="radio" name="week-line" checked={lesson.id === pick.lesson.id} onChange={() => { setLessonId(lesson.id); setCopied(false); }} />
            <span>{line.nl}</span>
          </label>
        ))}
      </fieldset>
      <strong>Dit stuur je naar de groep</strong>
      <p className="week-message">{message}</p>
      <button type="button" className="btn btn-primary week-send" onClick={send}>
        {copied ? <><CheckIcon size={18} /> Gekopieerd: plak het in de groepsapp</> : 'Deel de weekopdracht'}
      </button>
    </div>
  );
}
