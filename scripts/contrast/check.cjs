#!/usr/bin/env node
/**
 * Vloertaal: do the word pictures read on both cards? (docs/tekenstijl.md: "Pictures sit on a
 * white card (light mode) or a dark-grey card (dark mode, about #1f2b33). They must read on both.")
 *
 * Draws every word picture (or the ids given) at icon size (48 px) on the white card and on the
 * dark card, and counts the pixels that stand out clearly from the card. A picture that keeps
 * little on the dark card next to the white one (black or navy objects) is listed first; then the
 * pictures that keep little on the white card (white objects without a grey shade side). It
 * measures, it does not judge: look at what it lists (`?shot=pictures&ids=…`) before you change a
 * drawing. 5 December 2026: it found the black rubbish bag, the gate, the walkie-talkie and six
 * more nearly lost on the dark card, and the white duvet on the white card.
 *
 *   npx vite                                          # dev server on :5173
 *   node scripts/contrast/check.cjs                   # every picture, the 20 weakest each way
 *   node scripts/contrast/check.cjs --top 40
 *   node scripts/contrast/check.cjs w.hek,w.zwaar     # only these
 *   node scripts/contrast/check.cjs --base http://localhost:5180
 *
 * Needs Playwright with Chromium.
 */
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf(name); if (i < 0) return def; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const BASE = opt('--base', 'http://localhost:5173');
const TOP = Number(opt('--top', 20));
const ONLY = argv[0] ? argv[0].split(',') : null;

const SIZE = 48;
const WHITE = '#ffffff';
const DARK = '#1f2b33';
// A pixel stands out when its R, G and B differ from the card's by more than this, summed.
const STANDS_OUT = 90;
const BATCH = 150;

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
  await page.goto(`${BASE}/?shot=pictures&ids=w.koe`, { waitUntil: 'networkidle' });
  const ids = ONLY ?? (await page.evaluate(async () => Object.keys((await import('/src/pictures/words.ts')).default)));

  const rows = [];
  for (let i = 0; i < ids.length; i += BATCH) {
    const batch = ids.slice(i, i + BATCH);
    await page.goto(`${BASE}/?shot=pictures&ids=${batch.join(',')}`, { waitUntil: 'networkidle' });
    // Only the 48 px picture of each cell, once on white and once on the dark card.
    await page.addStyleTag({ content: `
      .pics-grid { display: grid !important; grid-template-columns: repeat(10, ${SIZE * 2 + 24}px) !important; gap: 4px !important; }
      .pics-cell { padding: 0 !important; background: none !important; border: 0 !important; }
      .pics-cell > .pics-row.intro-card, .pics-id { display: none !important; }
      .pics-row { gap: 8px !important; padding: 0 !important; }
      .pics-row > :first-child { display: none !important; }
      .pics-row > :nth-child(2) { background: ${WHITE}; padding: 4px; }
      .pics-row > :nth-child(3) { background: ${DARK} !important; border-radius: 0 !important; }` });
    await page.waitForTimeout(400);
    const shot = (await page.screenshot({ fullPage: true })).toString('base64');
    const counts = await page.evaluate(async ({ shot, SIZE, STANDS_OUT }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${shot}`;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const count = (el) => {
        const r = el.getBoundingClientRect();
        const x0 = Math.round(r.x + scrollX), y0 = Math.round(r.y + scrollY);
        const w = Math.round(r.width), h = Math.round(r.height);
        const d = ctx.getImageData(x0, y0, w, h).data;
        const bg = [d[0], d[1], d[2]];
        let n = 0;
        for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - bg[0]) + Math.abs(d[k + 1] - bg[1]) + Math.abs(d[k + 2] - bg[2]) > STANDS_OUT) n++;
        return n;
      };
      return [...document.querySelectorAll('.pics-cell')].map((c) => {
        const kids = c.querySelector('.pics-row:not(.intro-card)').children;
        return [count(kids[1]), count(kids[2])];
      });
    }, { shot, SIZE, STANDS_OUT });
    batch.forEach((id, j) => rows.push({ id, white: counts[j][0], dark: counts[j][1] }));
    process.stderr.write(`${Math.min(i + BATCH, ids.length)}/${ids.length}\r`);
  }
  await browser.close();
  process.stderr.write('\n');

  const show = (title, list) => {
    console.log(`\n${title}`);
    console.log('  white  dark  dark/white  id');
    for (const r of list) console.log(`  ${String(r.white).padStart(5)} ${String(r.dark).padStart(5)}  ${(r.dark / Math.max(1, r.white)).toFixed(2).padStart(9)}  ${r.id}`);
  };
  const ratio = (r) => r.dark / Math.max(1, r.white);
  show(`Weakest on the dark card (${DARK}), against the white one:`, [...rows].sort((a, b) => ratio(a) - ratio(b)).slice(0, TOP));
  show(`Weakest on the white card, against the dark one:`, [...rows].sort((a, b) => ratio(b) - ratio(a)).slice(0, TOP));
  console.log(`\n${rows.length} pictures. Look at them: ${BASE}/?shot=pictures&ids=<id>,<id>`);
})();
