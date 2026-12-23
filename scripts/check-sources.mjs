#!/usr/bin/env node
// Which official pages behind the tips and the work rules changed or disappeared since we last
// compared them with our text (src/content/sources/sources.json, "Bron" in the app).
//
//   npm run sources                 opens every page and lists: changed, gone, no date to compare
//   npm run sources -- --json       the same as JSON
//   npm run sources -- --read KEY…  after reading a page: writes its date (or its fingerprint) and today
//
// Half of the pages give no date. Of those scripts/sources-fingerprints.json keeps a short fingerprint
// of the words on the page: other words, other fingerprint, so "changed: read and compare" too.
//
// It changes nothing. For a changed page: read the page, compare it with the statements the list
// names (src/content/sources/sourceOf.json), correct the text where needed, and only then run
// `npm run sources -- --read KEY` (it puts the page's new date in `updated` and today in `checked`). Exit code 1 when there is something to read.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const dir = new URL('../src/content/sources/', import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, dir), 'utf8'));
const sources = read('sources.json');
const sourceOf = read('sourceOf.json');
const printsFile = new URL('sources-fingerprints.json', import.meta.url);
const prints = JSON.parse(readFileSync(printsFile, 'utf8'));

const day = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

/** The words a visitor reads, without the code of the page. */
const wordsOf = (html) => html
  .replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;|&#160;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

/** The date a page gives for itself, in its code or in its text, or undefined. */
function pageDate(html) {
  const metas = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const name of [/DCTERMS\.modified/i, /article:modified_time/i, /last-modified/i]) {
    const meta = metas.find((m) => name.test(m));
    const found = meta?.match(/content\s*=\s*["'](\d{4}-\d{2}-\d{2})/i)?.[1];
    if (found) return found;
  }
  const json = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/)?.[1];
  if (json) return json;
  // Autoriteit Persoonsgegevens: "Deze pagina is bijgewerkt op <time datetime=…>".
  const time = html.match(/bijgewerkt op\s*<time[^>]*datetime="(\d{4}-\d{2}-\d{2})/i)?.[1];
  if (time) return time;
  // RVA: "Laatste bijwerking: 01.09.2026".
  const short = wordsOf(html).match(/laatst(?:e|elijk)?\s+(?:gewijzigd|bijgewerkt|wijziging|bijwerking|aanpassing|update)[^0-9]{0,20}(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})/i);
  return short ? day(short[3], short[2], short[1]) : undefined;
}

const fingerprint = (html) => createHash('sha256').update(html.startsWith('%PDF') ? html : wordsOf(html)).digest('hex').slice(0, 12);

/** curl and not fetch: it follows the proxy settings of the machine it runs on. */
async function open(url) {
  try {
    const { stdout } = await run('curl', ['-sL', '--compressed', '-m', '40', '-w', '\n%{http_code}', url], { maxBuffer: 64 * 1024 * 1024, encoding: 'latin1' });
    const at = stdout.lastIndexOf('\n');
    return { status: Number(stdout.slice(at + 1)), html: stdout.slice(0, at) };
  } catch {
    return { status: 0, html: '' };
  }
}

async function check([key, source]) {
  const { status, html } = await open(source.url);
  const live = pageDate(html);
  const print = fingerprint(html);
  // 0: the page did not answer (no network, or blocked here): not the same as gone.
  const state = status === 0 ? 'unreachable'
    : status !== 200 ? 'gone'
      : live ? (live === source.updated ? 'same' : 'changed')
        : prints[key] === print ? 'same' : 'changed';
  const usedBy = Object.keys(sourceOf).filter((id) => sourceOf[id].includes(key));
  return { key, state, status, updated: source.updated, live, print, checked: source.checked, url: source.url, usedBy };
}

const at = process.argv.indexOf('--read');
const only = at < 0 ? undefined : process.argv.slice(at + 1).filter((a) => !a.startsWith('--'));
const todo = Object.entries(sources).filter(([key]) => !only || only.includes(key));
const results = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let next = todo.shift(); next; next = todo.shift()) results.push(await check(next));
}));
results.sort((a, b) => a.key.localeCompare(b.key));

if (only) {
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' });
  for (const r of results) {
    if (r.status !== 200) { console.log(`${r.key}: no answer (${r.status}), nothing written`); continue; }
    const { updated: _, checked: __, ...rest } = sources[r.key];
    // A PDF gives no date to a script: keep the one a person read in it.
    const updated = r.live ?? (r.url.endsWith('.pdf') ? r.updated : undefined);
    sources[r.key] = { ...rest, ...(updated && { updated }), checked: today };
    if (r.live) delete prints[r.key];
    else prints[r.key] = r.print;
    console.log(`${r.key}: read ${today}`);
  }
  const lines = (o) => `{\n${Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`;
  writeFileSync(new URL('sources.json', dir), lines(sources));
  writeFileSync(printsFile, lines(Object.fromEntries(Object.entries(prints).sort(([a], [b]) => a.localeCompare(b)))));
  process.exit(0);
}
if (process.argv.includes('--json')) {
  console.log(JSON.stringify(results, null, 2));
} else {
  const of = (state) => results.filter((r) => r.state === state);
  const show = (title, rows) => {
    if (!rows.length) return;
    console.log(`\n${title}: ${rows.length}`);
    for (const r of rows) console.log(`- ${r.key} (${r.updated ?? 'no date'} → ${r.live ?? r.status}) ${r.url}\n  ${r.usedBy.join(', ')}`);
  };
  console.log(`${results.length} pages, ${of('same').length} the same as when we checked them.`);
  show('Changed: read and compare', of('changed'));
  show('Gone: find the new page', of('gone'));
  show('Did not answer: try again', of('unreachable'));
}
process.exitCode = results.some((r) => r.state !== 'same') ? 1 : 0;
