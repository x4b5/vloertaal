import { describe, expect, it } from 'vitest';
import { castFor, sentenceCast, snapColleague } from '../src/components/Characters';
import { units } from '../src/content/curriculum';

const WOMEN = ['amina', 'jada'];

describe('who says a sentence with the speaker\'s own name', () => {
  it('a woman says she is Sara, in every exercise', () => {
    const sara = { id: 's.pronouns.1', nl: 'Ik ben Sara. Wie ben jij?' };
    expect(castFor(sara.id)).toBe('henk');
    expect(WOMEN).toContain(sentenceCast(sara));
    expect(snapColleague(sara)).toBe('jada');
    expect(WOMEN).toContain(sentenceCast({ id: 's.people.1', nl: 'Mijn naam is Sara.' }));
  });

  it('a man says he is Ali', () => {
    const ali = { id: 's.hello.2', nl: 'Goedemorgen, ik ben Ali.' };
    expect(WOMEN).not.toContain(sentenceCast(ali));
    expect(snapColleague(ali)).toBe('henk');
  });

  it('a colleague who says their own name says the line, even against the pick', () => {
    expect(sentenceCast({ id: 's.pronouns.1', nl: 'Ik ben Jada. Wie ben jij?' })).toBe('jada');
    expect(snapColleague({ id: 's.hello.2', nl: 'Goedemorgen, ik ben Amina.' })).toBe('amina');
  });

  it('every other sentence keeps its colleague', () => {
    const plain = { id: 's.pronouns.2', nl: 'Wij zijn collega’s.' };
    expect(sentenceCast(plain)).toBe(castFor(plain.id));
    expect(sentenceCast({ id: 's.hello.1', nl: 'Hallo, ik ben nieuw.' })).toBe(castFor('s.hello.1'));
  });

  it('knows every first name a lesson sentence introduces itself with', () => {
    const named = /\b(?:ik ben|ik heet|mijn naam is)\s+([A-Z][a-zë]+)/;
    // The cast's own names too: those lines are the colleague's own (namedSpeaker).
    const known = /\b(?:ik ben|ik heet|mijn naam is)\s+(Sara|Dewi|Ali|Mark|Jayden|Bram|Amina|Henk|Jada)\b/i;
    for (const unit of units) for (const lesson of unit.lessons) for (const s of lesson.sentences ?? []) {
      if (named.test(s.nl)) expect(known.test(s.nl), s.nl).toBe(true);
    }
  });
});
