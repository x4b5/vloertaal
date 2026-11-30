/**
 * Reads the text back out of each printed poster (pdftotext) and checks that every app string on
 * it is there: a glyph the fonts lack would come back missing or as U+FFFD. Spaces, direction marks
 * and Arabic vowel signs are left out of the comparison, since pdftotext moves them about.
 * Usage: npx tsx scripts/posters/check-text.ts (after gen.tsx and render.ts; reads out/lijst.tsv)
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { LangCode } from '../../src/i18n/types';
import { posterTexts } from './texts';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');

/** Text as compared: NFKC (Arabic presentation forms to letters), no spaces, marks or vowel signs. */
export const bare = (s: string): string =>
  s.normalize('NFKC').replace(/[\s‎‏‪-‮ً-ْٰ]/g, '');

let failed = false;
for (const row of readFileSync(join(OUT, 'lijst.tsv'), 'utf8').trim().split('\n')) {
  const [lang, file] = row.split('\t') as [LangCode, string];
  const t = posterTexts(lang);
  const pdf = bare(execFileSync('pdftotext', [join(OUT, lang, `${file}.pdf`), '-']).toString());
  const want = [t.title, t.sub, ...t.points, t.scan, t.learn];
  const missing = want.filter((w) => !pdf.includes(bare(w)));
  if (pdf.includes('�')) missing.push('U+FFFD');
  if (missing.length) {
    failed = true;
    process.stdout.write(`FOUT tekst: ${file}: ${missing.join(' | ')}\n`);
  } else {
    process.stdout.write(`ok  ${file}: alle teksten terug te lezen\n`);
  }
}
process.exit(failed ? 1 : 0);
