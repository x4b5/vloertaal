import { describe, expect, it } from 'vitest';
import { ALONE_TAKE, APP_TAKE, BSO_TAKE, CAO_TAKE, LETTERS_TAKE, minTake, recordAs, sayAs, SPELLED_TAKE } from '../src/lib/sayAs';

describe('sayAs: how a voice is told to pronounce a line', () => {
  it('says "app" like the English word, always "epp" (never "ep.", read as "episode")', () => {
    expect(sayAs('app')).toBe('epp');
    expect(sayAs('de app')).toBe('de epp');
    expect(sayAs('Ik kijk elke dag in de app.')).toBe('Ik kijk elke dag in de epp.');
    expect(sayAs('Elke dag kijk ik in de app.')).toBe('Elke dag kijk ik in de epp.');
    expect(sayAs('de vertaalapp')).toBe('de vertaalepp');
    expect(sayAs('de groepsapp')).toBe('de groepsepp');
    expect(sayAs('Oké, ik app in de pauze.')).toBe('Oké, ik epp in de pauze.');
    expect(sayAs('appen')).toBe('eppen');
    expect(sayAs('Hij stuurt een appje.')).toBe('Hij stuurt een eppje.');
    expect(sayAs('Ze appt de chef.')).toBe('Ze eppt de chef.');
    for (const t of ['app', 'de app', 'Ik kijk elke dag in de app.']) expect(sayAs(t)).not.toMatch(/\bep\b/);
  });
  it('needs take 9: the older clips with "app" (said wrong, 10 November 2026) are not played', () => {
    expect(minTake('app')).toBe(APP_TAKE);
    expect(minTake('Ik kijk elke dag in de app.')).toBe(APP_TAKE);
    expect(minTake('de groepsapp')).toBe(APP_TAKE);
    expect(minTake('de appel')).toBe(0);
  });

  it('says "ID" letter by letter', () => {
    expect(sayAs('Mag ik even uw ID zien?')).toBe('Mag ik even uw ie-dee zien?');
    expect(sayAs('Een goed idee')).toBe('Een goed idee');
  });

  it('says "NL-Alert" without "streepje" and "bso" letter by letter (27 December 2026)', () => {
    expect(sayAs('de NL-Alert')).toBe('de en-el alert');
    expect(sayAs('nl-alert')).toBe('en-el alert');
    expect(sayAs('de bso')).toBe('de BSO');
    expect(minTake('nl-alert')).toBe(SPELLED_TAKE);
    expect(minTake('bso')).toBe(BSO_TAKE);
  });

  it('cuts "hoesten" and "lachen" from a line: on their own the voice coughed and laughed (27 December 2026)', () => {
    for (const t of ['hoesten', 'lachen']) {
      const { say, cutFrom } = recordAs(t);
      expect(say.slice(cutFrom)).toBe(`${t}.`);
      expect(minTake(t)).toBe(17);
    }
    expect(minTake('Waarom lachen jullie?')).toBe(0);
  });

  it('leaves other words alone', () => {
    for (const t of ['de appel', 'het apparaat', 'kappen', 'stappen', 'trappen', 'de apotheek', 'happen']) expect(sayAs(t)).toBe(t);
  });
});

describe('WW, UWV and OR with the Dutch letter names (the owner, 21 December 2026: "double u double u")', () => {
  it('says wee-wee, uu-wee-vee and oo-er, also in a sentence and before a hyphen', () => {
    expect(sayAs('Ik wil WW aanvragen. Wat moet ik doen?')).toBe('Ik wil wee-wee aanvragen. Wat moet ik doen?');
    expect(sayAs('Ik vraag WW aan bij het UWV.')).toBe('Ik vraag wee-wee aan bij het uu-wee-vee.');
    expect(sayAs('de WW-uitkering')).toBe('de wee-wee-uitkering');
    expect(sayAs('Kan de OR daar iets mee?')).toBe('Kan de oo-er daar iets mee?');
  });
  it('leaves the same letters in lower case and inside words alone', () => {
    for (const t of ['of of or', 'de WWW', 'ORDE', 'de order', 'Word']) expect(sayAs(t)).toBe(t);
  });
  it('needs take 14: the older clips (English letter names) are not played', () => {
    expect(minTake('Ik wil WW aanvragen. Wat moet ik doen?')).toBe(LETTERS_TAKE);
    expect(minTake('het UWV')).toBe(LETTERS_TAKE);
    expect(minTake('Kan de OR daar iets mee?')).toBe(LETTERS_TAKE);
    expect(minTake('de order')).toBe(0);
  });
});

describe('"cao" letter by letter (the owner, 5 November 2026)', () => {
  it('says cee-aa-oo, also with capitals and in a sentence', () => {
    expect(sayAs('de cao')).toBe('de cee-aa-oo');
    expect(sayAs('Welke cao geldt voor mij?')).toBe('Welke cee-aa-oo geldt voor mij?');
    expect(sayAs('CAO')).toBe('cee-aa-oo');
    expect(sayAs('cacao')).toBe('cacao');
  });
  it('needs take 5: an older recording of a line with cao is not played', () => {
    expect(minTake('Welke cao geldt voor mij?')).toBe(CAO_TAKE);
    expect(minTake('het loon')).toBe(0);
  });
  it('makes the tile "ben" again (heard as "din", 8 November 2026), and not the sentences with it', () => {
    expect(minTake('ben')).toBe(ALONE_TAKE);
    expect(minTake('Ben')).toBe(ALONE_TAKE);
    expect(minTake('Hallo, ik ben nieuw.')).toBe(0);
    expect(minTake('benen')).toBe(0);
  });
});

describe('a word that reads as an abbreviation when it stands alone (the owner, 8 November 2026)', () => {
  it('says the tile "tot" with an exclamation mark, not "tot." (= "total")', () => {
    expect(sayAs('tot')).toBe('tot!');
    expect(sayAs('Tot')).toBe('tot!');
  });

  it('spells the tiles "wc" and "digid" out', () => {
    expect(sayAs('wc')).toBe('wee cee');
    expect(minTake('wc')).toBe(ALONE_TAKE + 1);
    expect(sayAs('digid')).toBe('die-gie-dee');
  });

  it('gives the phone voice "duh" for the tile "de", not the letter "dee" (the owner, 9 December 2026)', () => {
    expect(sayAs('de')).toBe('duh');
    expect(sayAs('De')).toBe('duh');
    expect(minTake('de')).toBe(16); // the last word of a line, said on its own (23 December 2026)
    expect(sayAs('de helm')).toBe('de helm');
    expect(minTake('Pak de helm.')).toBe(0);
  });

  it('leaves the word alone inside a line', () => {
    expect(sayAs('tot ziens')).toBe('tot ziens');
    expect(sayAs('Ik werk tot vijf uur.')).toBe('Ik werk tot vijf uur.');
  });

  it('asks for a new recording of the tile, not of the line', () => {
    expect(minTake('tot')).toBe(ALONE_TAKE);
    expect(minTake('tot ziens')).toBe(0);
  });

  it('records again the tiles that came out wrong, as they are written', () => {
    for (const t of ['ben', 'heb', 'per', 'trap', 'band']) {
      expect(sayAs(t)).toBe(t);
      expect(minTake(t)).toBe(ALONE_TAKE);
    }
    expect(minTake('Ik ben Ali.')).toBe(0);
  });
});

describe('the tiles "de" and "we" (the owner, 12 December 2026: "Duhhh", cut off; "we" as English "wee")', () => {
  it('are cut from a line ("we" its first word, "de" its last), in a new take', async () => {
    const { recordAs, minTake } = await import('../src/lib/sayAs');
    const de = recordAs('de');
    expect(de.say.slice(de.cutFrom)).toBe('De.');
    expect(de.cutAt).toBeUndefined();
    expect(recordAs('We')).toEqual({ say: 'We gaan.', cutAt: 3 });
    expect(minTake('de')).toBe(16);
    expect(minTake('we')).toBe(10);
    expect(recordAs('Ik ben er.').cutAt).toBeUndefined();
  });
});
