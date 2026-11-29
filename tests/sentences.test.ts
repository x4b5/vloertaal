import { describe, expect, it } from 'vitest';
import { sentences } from '../src/lib/dutch';

/**
 * The sentence splitter (sentences() in src/lib/dutch.ts) in every help language and script: the
 * app shows a tip one sentence per line, paired with the English sentence by sentence
 * (tests/sentenceCounts.test.ts counts them). Examples per script of what ends a sentence and what
 * does not: abbreviations, a German date, quotes (“…”, «…», „…“, French « … »), the Spanish ¿ ¡,
 * and scripts without capitals (Arabic, Persian, Dari, Tigrinya), where the case of the next word
 * says nothing.
 */

describe('sentences: Latin and Cyrillic script (capitals)', () => {
  it('Dutch and English: a stop and a space before no small letter', () => {
    expect(sentences('Zie bv. een helm. Dan ga je.')).toEqual(['Zie bv. een helm.', 'Dan ga je.']);
    expect(sentences('Bel de FNV (np. FNV Bouw) of de cao. Vraag het.')).toEqual(['Bel de FNV (np. FNV Bouw) of de cao.', 'Vraag het.']);
    expect(sentences('Is it urgent? Ask now. Wait… then go.')).toEqual(['Is it urgent?', 'Ask now.', 'Wait… then go.']);
    expect(sentences('Use one, e.g. a helmet. Then go.')).toEqual(['Use one, e.g. a helmet.', 'Then go.']);
    expect(sentences('It is ok. Then go.')).toEqual(['It is ok.', 'Then go.']);
    expect(sentences('Room No. 5 is closed. Mr. Jansen knows.')).toEqual(['Room No. 5 is closed.', 'Mr. Jansen knows.']);
    expect(sentences('(Ask first.) Then do it.')).toEqual(['(Ask first.)', 'Then do it.']);
  });

  it('English: a quoted Dutch sentence ends the sentence before a capital only', () => {
    expect(sentences('Say "Goedemorgen." Then smile.')).toEqual(['Say "Goedemorgen."', 'Then smile.']);
    expect(sentences('Say "Goedemorgen." to everyone.')).toEqual(['Say "Goedemorgen." to everyone.']);
    expect(sentences('For example: «Ik ben te laat. Sorry! Groet, Ali». Then call.')).toEqual(['For example: «Ik ben te laat. Sorry! Groet, Ali».', 'Then call.']);
  });

  it('German: a date ("1. Mai") and the abbreviations do not end a sentence; a number before a sentence does', () => {
    expect(sentences('Die Steuererklärung muss vor dem 1. Mai gemacht sein. Du kannst um mehr Zeit bitten.')).toHaveLength(2);
    expect(sentences('Im Niederländischen kommt der Tag vor dem Monat: 3-6 ist der 3. Juni, nicht der 6. März. „Tot en met“ heißt, dass der letzte Tag mitzählt.')).toHaveLength(2);
    expect(sentences('Am 3., 4. und 5. Juni.')).toEqual(['Am 3., 4. und 5. Juni.']);
    expect(sentences('Vom 6. März bis zum 6. Mai. Dann frei.')).toEqual(['Vom 6. März bis zum 6. Mai.', 'Dann frei.']);
    expect(sentences('Ruf 112. Was dann?')).toEqual(['Ruf 112.', 'Was dann?']);
    expect(sentences('Das dauert bis 2026. Mai ist ein Monat.')).toHaveLength(2);
    expect(sentences('Kauf z. B. Lebensmittel. Sonst nichts.')).toEqual(['Kauf z. B. Lebensmittel.', 'Sonst nichts.']);
    expect(sentences('Kauf z.B. Brot bzw. Milch, d. h. Essen. Mehr nicht.')).toHaveLength(2);
    expect(sentences('Zimmer Nr. 5 ist zu. Dr. Smit weiß es.')).toEqual(['Zimmer Nr. 5 ist zu.', 'Dr. Smit weiß es.']);
  });

  it('Polish, Ukrainian, Bulgarian: np., напр., т. е., ul., ok. before a number', () => {
    expect(sentences('Weź np. Kask Pro. Potem idź.')).toEqual(['Weź np. Kask Pro.', 'Potem idź.']);
    expect(sentences('To kosztuje ok. 5 euro. Zapłać.')).toEqual(['To kosztuje ok. 5 euro.', 'Zapłać.']);
    expect(sentences('Jest ok. Idź.')).toEqual(['Jest ok.', 'Idź.']);
    expect(sentences('Biuro jest na ul. Długiej. Idź tam.')).toEqual(['Biuro jest na ul. Długiej.', 'Idź tam.']);
    expect(sentences('Візьми, напр. Каску. Потім іди.')).toEqual(['Візьми, напр. Каску.', 'Потім іди.']);
    expect(sentences('Това е т. е. Иван. Добре.')).toEqual(['Това е т. е. Иван.', 'Добре.']);
    expect(sentences('Офисът е на ул. Витоша 5. Там.')).toEqual(['Офисът е на ул. Витоша 5.', 'Там.']);
  });

  it('Romanian: the article after a hyphen ("BSN-ul.") is no abbreviation', () => {
    expect(sentences('Formularul îți cere BSN-ul. Ce faci?')).toEqual(['Formularul îți cere BSN-ul.', 'Ce faci?']);
    expect(sentences('Actualizează-ți CV-ul. Caută de lucru. Citește cao-ul.')).toHaveLength(3);
  });

  it('Spanish: ¿ ¡ start a sentence, after a stop and after a closing quote', () => {
    expect(sentences('¿Llegas tarde? ¡Avisa! Luego trabaja.')).toEqual(['¿Llegas tarde?', '¡Avisa!', 'Luego trabaja.']);
    expect(sentences('Si llegas tarde, ¿qué haces?')).toEqual(['Si llegas tarde, ¿qué haces?']);
    expect(sentences('Tu jefe dice «Hola.» ¿Qué haces?')).toEqual(['Tu jefe dice «Hola.»', '¿Qué haces?']);
    expect(sentences('Di «Hola.» a todos.')).toEqual(['Di «Hola.» a todos.']);
    expect(sentences('El Sr. García llega, p. ej. hoy. Bien.')).toEqual(['El Sr. García llega, p. ej. hoy.', 'Bien.']);
  });

  it('Portuguese: p. ex. and Sr. go on', () => {
    expect(sentences('Leva, p. ex. Luvas. O Sr. Silva chega. Bom.')).toEqual(['Leva, p. ex. Luvas.', 'O Sr. Silva chega.', 'Bom.']);
  });

  it('French: « … » with spaces inside, and a space before ? and !', () => {
    expect(sentences('Dis « Bonjour. » Puis pars.')).toEqual(['Dis « Bonjour. »', 'Puis pars.']);
    expect(sentences('Il dit « Stop ! » et part.')).toEqual(['Il dit « Stop ! » et part.']);
    expect(sentences('Tu ne sais pas ? Touche « Je ne sais pas ». Ce n’est pas grave.')).toEqual(['Tu ne sais pas ?', 'Touche « Je ne sais pas ».', 'Ce n’est pas grave.']);
  });

  it('Turkish and Somali: örn. goes on; a short word ("yak.") still ends a sentence', () => {
    expect(sentences('örn. Ali gelir. Sonra git.')).toEqual(['örn. Ali gelir.', 'Sonra git.']);
    expect(sentences('Hava karanlıkken lambalarını yak. Bisiklet yolunda git.')).toHaveLength(2);
    expect(sentences('Waxaad u baahan tahay VCA. Ka dib shaqo bilow.')).toHaveLength(2);
  });
});

describe('sentences: scripts without capitals', () => {
  it('Arabic: ؟ always ends one, and so does a stop after an Arabic word, before a small Latin word too', () => {
    expect(sentences('هل أنت بخير؟ نعم')).toEqual(['هل أنت بخير؟', 'نعم']);
    expect(sentences('وقّع هنا الآن. cao مهم.')).toEqual(['وقّع هنا الآن.', 'cao مهم.']);
    expect(sentences('اتصل بـ112. cao هنا')).toEqual(['اتصل بـ112.', 'cao هنا']);
    expect(sentences('تحتاج إلى VCA. تدفع ثمن الدورة.')).toEqual(['تحتاج إلى VCA.', 'تدفع ثمن الدورة.']);
    // A quoted message stays one sentence; the question after it is the next.
    expect(sentences('زميل يقول: «Nee, dat is fout. Die doos moet daar». ماذا تفعل؟')).toEqual(['زميل يقول: «Nee, dat is fout. Die doos moet daar».', 'ماذا تفعل؟']);
  });

  it('Persian and Dari: the verb after a quoted Dutch sentence keeps the sentence going', () => {
    expect(sentences('کار می‌کنی. iDIN هم لازم است.')).toEqual(['کار می‌کنی.', 'iDIN هم لازم است.']);
    expect(sentences('سرپرستت می‌گوید: «Pak jij even de heftruck? Het is makkelijk». چه کار می‌کنی؟')).toHaveLength(2);
    expect(sentences('آمر شما «Dit kan beter.» می‌گوید. چه می‌کنید؟')).toEqual(['آمر شما «Dit kan beter.» می‌گوید.', 'چه می‌کنید؟']);
  });

  it('Tigrinya: ። ፧ always end one; the verb after a quoted Dutch sentence does not start a new one', () => {
    expect(sentences('ሰላም። ሰላም፧ እሺ')).toEqual(['ሰላም።', 'ሰላም፧', 'እሺ']);
    expect(sentences('ተቖጻጻሪትካ «Dit kan beter.» ትብል። እንታይ ትገብር?')).toEqual(['ተቖጻጻሪትካ «Dit kan beter.» ትብል።', 'እንታይ ትገብር?']);
    expect(sentences('ኣብ ስራሕ ኣሎ. cao ኣሎ። ok?')).toEqual(['ኣብ ስራሕ ኣሎ.', 'cao ኣሎ።', 'ok?']);
    expect(sentences('ብዙሕ ስራሕ ዘለዎ ንግሆ። ተቖጻጻሪኻ «Pak jij even de heftruck? Het is makkelijk.» ይብለካ። ፎርክሊፍት ዘዊርካ ኣይትፈልጥን።')).toHaveLength(3);
  });
});

describe('sentences: what stays as it was', () => {
  it('keeps every character: the sentences joined with their spaces are the text', () => {
    for (const t of ['Am 1. Mai frei.  Dann nicht.', 'ሰላም። ሰላም፧ እሺ', '«Hola.» ¿Qué?', 'Dis « Bonjour. » Puis pars.']) {
      const parts = sentences(t);
      let at = 0;
      for (const p of parts) {
        at = t.indexOf(p, at);
        expect(at, p).toBeGreaterThanOrEqual(0);
        at += p.length;
      }
      expect(parts.join('').replace(/\s/g, '')).toBe(t.replace(/\s/g, ''));
    }
  });

  it('one sentence without a stop, and an empty text', () => {
    expect(sentences('Geen punt hier')).toEqual(['Geen punt hier']);
    expect(sentences('')).toEqual(['']);
  });
});
