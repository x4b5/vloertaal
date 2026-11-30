/**
 * Reads the text back out of each printed poster (pdftotext) and checks that every app string on
 * it is there: a glyph the fonts lack would come back missing or as U+FFFD.
 * Usage: npx tsx scripts/posters/check-text.ts (after gen.tsx and render.ts; reads out/lijst.tsv)
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { LangCode } from '../../src/i18n/types';
import { postersFor } from './posters';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');

/**
 * Text as compared: NFKC (Arabic presentation forms to letters), no spaces, direction marks,
 * Arabic vowel signs or hyphens ("Af-" at a line end comes back as "Af").
 */
export const bare = (s: string): string =>
  s.normalize('NFKC').replace(/[\s\u200e\u200f\u202a-\u202e\u064b-\u0652\u0670\u00ad-]/g, '');

/**
 * Is every word of this string in the PDF? Word by word, because pdftotext puts the lines of a
 * wrapped right-to-left text in another order; a missing glyph still makes its word missing.
 */
const allWordsIn = (pdf: string, s: string): boolean =>
  s.split(/\s+/).map(bare).filter(Boolean).every((w) => pdf.includes(w));

let failed = false;
for (const row of readFileSync(join(OUT, 'lijst.tsv'), 'utf8').trim().split('\n')) {
  const [lang, file] = row.split('\t') as [LangCode, string];
  const poster = postersFor(lang).find((p) => p.file === file);
  if (!poster) throw new Error(`check-text: no poster ${file}`);
  const pdf = bare(execFileSync('pdftotext', [join(OUT, lang, `${file}.pdf`), '-']).toString());
  const missing = poster.shown.filter((w) => !allWordsIn(pdf, w));
  if (pdf.includes('�')) missing.push('U+FFFD');
  if (missing.length) {
    failed = true;
    process.stdout.write(`FOUT tekst: ${file}: ${missing.join(' | ')}\n`);
  } else {
    process.stdout.write(`ok  ${file}: alle teksten terug te lezen\n`);
  }
}
process.exit(failed ? 1 : 0);
