#!/usr/bin/env node
/**
 * Makes public/woorden/*.webp (320 × 320), the pictures on the word lists for search engines
 * (/pl/learn-dutch/health/ …, src/lib/wordMedia.ts), and src/content/wordImages.json, the list of them.
 * The drawings are the app's own (src/pictures): run it again after a round of new drawings.
 *
 * Usage: `npx vite` in one terminal, then `node scripts/icons/make-woorden.cjs`
 * (`--base=http://localhost:5174` for a dev server on another port). Then raise V in src/lib/wordMedia.ts.
 */
const fs = require('fs');
const path = require('path');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const base = process.argv.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:5173';
const root = path.resolve(__dirname, '..', '..');
const map = path.join(root, 'public', 'woorden');

/** In the page: a PNG as WebP, base64. */
async function webp(png) {
  const img = new Image();
  img.src = `data:image/png;base64,${png}`;
  await img.decode();
  const canvas = Object.assign(document.createElement('canvas'), { width: img.width, height: img.height });
  canvas.getContext('2d').drawImage(img, 0, 0);
  return canvas.toDataURL('image/webp', 0.8).split(',')[1];
}

/** Pictures on one page: all of them at once draw very slowly (the pencil, src/pictures/potlood.ts). */
const DEEL = 60;

(async () => {
  const browser = await playwright.chromium.launch();
  const page = async (van) => {
    const p = await browser.newPage({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await p.goto(`${base}/?shot=woorden&van=${van}&tot=${van + DEEL}`);
    await p.waitForSelector('#woorden .potlood', { state: 'attached', timeout: 120_000 });
    await p.waitForTimeout(3000);
    return p;
  };
  const first = await page(0);
  const total = Number(await first.$eval('#woorden', (el) => el.dataset.totaal));
  await first.close();
  fs.rmSync(map, { recursive: true, force: true });
  fs.mkdirSync(map, { recursive: true });
  const list = {};
  const taken = new Set();
  let bytes = 0;
  for (let van = 0; van < total; van += DEEL) {
    const p = await page(van);
    for (const cell of await p.$$('#woorden > [data-id]')) {
      const { id, slug } = await cell.evaluate((el) => ({ ...el.dataset }));
      if (!(await cell.$('svg'))) { console.warn(`no drawing: ${id}`); continue; }
      if (taken.has(slug)) throw new Error(`two words are called ${slug}`);
      taken.add(slug);
      const file = Buffer.from(await p.evaluate(webp, (await cell.screenshot()).toString('base64')), 'base64');
      fs.writeFileSync(path.join(map, `${slug}.webp`), file);
      list[id] = slug;
      bytes += file.length;
    }
    await p.close();
  }
  fs.writeFileSync(path.join(root, 'src', 'content', 'wordImages.json'), `${JSON.stringify(list, null, 1)}\n`);
  await browser.close();
  console.log(`wrote ${taken.size} pictures, ${Math.round(bytes / 1024)} kB`);
})().catch((e) => { console.error(e); process.exit(1); });
