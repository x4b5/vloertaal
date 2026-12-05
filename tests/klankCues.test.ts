import { describe, expect, it } from 'vitest';
import { KLANKEN, findKlank } from '../src/content/klankMond';
import { klankCues } from '../src/content/klankCues';

const cues = (id: string) => klankCues(findKlank(id)!);

describe('the tiles of "Hoe zeg je het?" (mouth, lips, tongue, length)', () => {
  it('tell uu and oe apart by the tongue only: front for uu, back for oe', () => {
    expect(cues('uu').start).toMatchObject({ lips: 'forward', height: 'high', place: 'front' });
    expect(cues('oe').start).toMatchObject({ lips: 'forward', height: 'high', place: 'back' });
  });
  it('give wide lips to ee and ie, wide and tight to ie, relaxed to aa', () => {
    expect(cues('ee').start.lips).toBe('wideTight');
    expect(cues('ie').start.lips).toBe('wideTight');
    expect(cues('aa').start).toMatchObject({ jaw: 'open', lips: 'relaxed', height: 'low' });
  });
  it('make a, e, i, o and u short and the rest long', () => {
    for (const k of KLANKEN) expect(klankCues(k).length).toBe(['a', 'e', 'i', 'o', 'u'].includes(k.id) ? 'short' : 'long');
  });
  it('show where a moving sound ends (ui, ij, ou), not the small glide of ee, eu, oo', () => {
    expect(cues('ui').end).toMatchObject({ jaw: 'closed', lips: 'forward' });
    expect(cues('ij').end).toMatchObject({ jaw: 'closed', lips: 'wideTight' });
    expect(cues('ou').end).toMatchObject({ lips: 'forward', place: 'back' });
    for (const id of ['ee', 'eu', 'oo']) expect(cues(id).end).toBeUndefined();
  });
  it('never call round lips wide (ui stays round all the way; ij never round)', () => {
    for (const k of KLANKEN) {
      const c = klankCues(k);
      for (const p of [c.start, c.end].filter(Boolean)) {
        if (p!.lips === 'wide' || p!.lips === 'wideTight') expect(k.start.round).toBeLessThan(0.2);
      }
    }
    expect([cues('ui').start.lips, cues('ui').end!.lips].every((l) => l === 'round' || l === 'forward')).toBe(true);
  });
});
