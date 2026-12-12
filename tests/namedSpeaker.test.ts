import { describe, expect, it } from 'vitest';
import { CAST, namedSpeaker, sentenceCast, snapColleague } from '../src/components/Characters';
import { courseUnits } from '../src/content/courses';

// "Gebruik de naam van het personage zelf" (the owner, 6 December 2026): Henk said "Goedemorgen,
// ik ben Ali." A colleague who gives a name in a line gives their own.
describe('a colleague says their own name', () => {
  it('"ik ben" and a phone greeting\'s "met" name the speaker; "werk met Henk" does not', () => {
    expect(namedSpeaker('Goedemorgen, ik ben Amina.')).toBe('amina');
    expect(namedSpeaker('Hallo, met Bram.')).toBe('bram');
    expect(namedSpeaker('Ik ben Henk. Ik help je.')).toBe('henk');
    expect(namedSpeaker('Mijn naam is Jada.')).toBe('jada');
    expect(namedSpeaker('Ik heet Bram.')).toBe('bram');
    expect(namedSpeaker('Ik werk vandaag met Jada.')).toBeUndefined();
    expect(namedSpeaker('Hallo, ik ben nieuw.')).toBeUndefined();
  });

  it('a line with a colleague\'s name is theirs in every exercise, also in "Snap je het?"', () => {
    for (const who of CAST) {
      const name = who[0].toUpperCase() + who.slice(1);
      const s = { id: `s.test.${who}`, nl: `Goedemorgen, ik ben ${name}.` };
      expect(sentenceCast(s)).toBe(who);
      expect(snapColleague(s)).toBe(who);
    }
  });

  it('no sentence of the course gives a name that is not a colleague\'s ("ik ben Ali" said by Henk)', () => {
    const giving = /\b(?:[Ii]k ben|[Ii]k heet|[Mm]ijn naam is) ([A-Z]\p{L}+)\b|^\p{L}+, met ([A-Z]\p{L}+)\b/u;
    const wrong: string[] = [];
    for (const unit of courseUnits()) {
      for (const lesson of unit.lessons) {
        for (const s of lesson.sentences) {
          const m = giving.exec(s.nl);
          if (m && !namedSpeaker(s.nl)) wrong.push(`${s.id}: ${s.nl}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  });

  it('"Goedemorgen, ik ben Amina." is said by Amina, who waves in its picture', () => {
    const hello = courseUnits().flatMap((u) => u.lessons).flatMap((l) => l.sentences).find((s) => s.id === 's.hello.2')!;
    expect(hello.nl).toBe('Goedemorgen, ik ben Amina.');
    expect(sentenceCast(hello)).toBe('amina');
  });
});

describe('a tip whose phrase gives a colleague\'s name (the owner, 12 December 2026: "ik ben Ali" from Henk was odd)', () => {
  it('"Hoi, ik ben Henk." and "Goedemorgen, ik ben Henk." are said by Henk, for every learner', async () => {
    const { tipCast } = await import('../src/components/Characters');
    const { cultureTips } = await import('../src/content/culture');
    for (const id of ['c.names', 'c.arrive', 'c.callin']) {
      const tip = cultureTips.find((t) => t.id === id)!;
      expect(tip.phrase.nl).toMatch(/(ik ben|met) Henk\./);
      for (const g of [undefined, 'm', 'f', 'x'] as const) expect(tipCast(tip, g)).toBe('henk');
    }
  });
  it('no tip phrase names someone who is not in the cast ("ik ben Ali")', async () => {
    const { cultureTips } = await import('../src/content/culture');
    // Not yet: c.neighbours ("Hallo, ik ben Ali. Ik woon hiernaast."), a neighbour, not a colleague (kept for now).
    for (const t of cultureTips) if (t.id !== 'c.neighbours') expect(t.phrase.nl, t.id).not.toMatch(/\b(ik ben|met) Ali\b/i);
  });
});
