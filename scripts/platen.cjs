#!/usr/bin/env node
/*
 * Vloertaal: which shape of a flat drawing gets the depth of "Echt licht" (docs/tekenstijl.md). A phone, a
 * sheet, a clock or a cupboard turns a little away from us and gets a side: the slab is the biggest filled
 * shape of its drawing. This script finds its place among the shapes and writes src/pictures/platen.ts and,
 * for the pictures of the first topics, src/pictures/platenEerste.ts.
 * Run it again after a change to one of those drawings (tests/echtLicht.test.ts fails until then).
 *
 *   npx vite --port 5173 &                      # the dev server
 *   node scripts/platen.cjs                     # every picture in the table again
 *   node scripts/platen.cjs --add w.x,w.y       # these as well; --deep: as a deep thing (a cupboard)
 *   node scripts/platen.cjs --remove w.x        # these stay flat
 */
const { createHash } = require('node:crypto');
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { chromium } = require('playwright');

const TABLE = join(__dirname, '../src/pictures/platen.ts');
const FIRST = join(__dirname, '../src/pictures/platenEerste.ts');
const HASHES = join(__dirname, '../tests/fixtures/platen.json');
const BASE = process.env.BASE || 'http://127.0.0.1:5173';
const option = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1].split(',') : []);
/** One step of depth on the card: to the right and a little up. */
const STEP = [0.95, -0.42];

/** Runs on the page: per picture the slab's place and the step of depth in the slab's own coordinates. */
function slabs([x, y]) {
  const found = {};
  for (const cell of document.querySelectorAll('.pics-cell')) {
    const g = cell.querySelector('[data-licht]');
    if (!g) continue;
    const shapes = [...g.querySelectorAll('[fill]')]
      .filter((el) => !el.closest('.pic-side'))
      .map((el, i) => { const r = el.getBoundingClientRect(); return { el, i, size: r.width * r.height }; })
      .filter(({ el }) => /^url\(#licht/.test(el.getAttribute('fill')) && !el.closest('.pic-ground, defs, clipPath, mask'));
    // The first of the biggest ones: a sheet and the edge under it are as good as equal in size.
    const biggest = shapes.find(({ size }) => size > 0.98 * Math.max(...shapes.map((s) => s.size)));
    if (!biggest) continue;
    let m = new DOMMatrix();
    for (let p = biggest.el; p !== g; p = p.parentNode) {
      const t = p.getAttribute('transform') && p.transform.baseVal.consolidate();
      if (t) m = new DOMMatrix([t.matrix.a, t.matrix.b, t.matrix.c, t.matrix.d, 0, 0]).multiply(m);
    }
    const step = m.inverse().transformPoint({ x, y });
    found[cell.querySelector('.pics-id').textContent.trim()] = [biggest.i, step.x.toFixed(2) * 1, step.y.toFixed(2) * 1];
  }
  return found;
}

(async () => {
  const source = readFileSync(TABLE, 'utf8');
  const firstSource = readFileSync(FIRST, 'utf8');
  const deep = new Set(option('--deep'));
  const ids = new Set([...option('--add'), ...deep]);
  for (const [, key, list] of (source + firstSource).matchAll(/^  '([^']+)': '([^']+)',$/gm)) for (const id of list.split(' ')) { ids.add(id); if (key[0] === 'd') deep.add(id); }
  for (const id of option('--remove')) ids.delete(id);

  const browser = await chromium.launch();
  const parts = [];
  for (let list = [...ids]; list.length; list = list.slice(110)) parts.push(list.slice(0, 110));
  const found = {};
  const markup = {};
  const first = new Set();
  await Promise.all(parts.map(async (part) => {
    const page = await browser.newPage();
    await page.goto(`${BASE}/?shot=pictures&ids=${part.join(',')}`);
    await page.waitForSelector('.pics-cell [data-licht]', { state: 'attached' });
    await page.waitForTimeout(1000);
    Object.assign(found, await page.evaluate(slabs, STEP));
    Object.assign(markup, await page.evaluate(async (list) => {
      const { pictures, loadPictures } = await import('/src/pictures/index.ts');
      const { pictureMarkup } = await import('/src/dev/pictureMarkup.ts');
      await loadPictures();
      const art = await import('/src/pictures/index.ts');
      return Object.fromEntries(list.filter((id) => art.pictures[id] ?? pictures[id]).map((id) => [id, pictureMarkup(art.pictures[id])]));
    }, part));
    for (const id of await page.evaluate(async () => Object.keys((await import('/src/pictures/wordsFirst.ts')).default))) first.add(id);
  }));
  await browser.close();

  for (const [file, text, own] of [[TABLE, source, (id) => !first.has(id)], [FIRST, firstSource, (id) => first.has(id)]]) {
    const rows = {};
    for (const id of Object.keys(found).filter(own).sort()) {
      const [n, x, y] = found[id];
      const straight = x === STEP[0] && y === STEP[1];
      (rows[`${deep.has(id) ? 'd' : ''}${n}${straight ? '' : `,${x},${y}`}`] ??= []).push(id);
    }
    const table = Object.keys(rows).map((key) => `  '${key}': '${rows[key].join(' ')}',\n`).join('');
    writeFileSync(file, text.replace(/(const PLATEN: Record<string, string> = \{\n)[^]*?(\};)/, (_, a, b) => a + table + b));
  }
  const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
  writeFileSync(HASHES, `${JSON.stringify(Object.fromEntries(Object.keys(found).sort().map((id) => [id, hash(markup[id])]))).replace(/,/g, ',\n')}\n`);
  console.log(`${Object.keys(found).length} slabs`, [...ids].filter((id) => !found[id]).join(' '));
})().catch((e) => { console.error(e); process.exit(1); });
