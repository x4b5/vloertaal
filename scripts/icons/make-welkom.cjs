#!/usr/bin/env node
/**
 * Writes the drawing of the start screen to public/welkom/*.svg, one file per layer, from
 * src/dev/WelkomArt.tsx. The browser draws it first, because the soft light on the figures is put on
 * in the page (src/pictures/licht.ts). What moves on the start screen (the sails, the waving arm and the
 * eyes that blink) comes in files of its own: src/components/Crew.tsx puts them on top of each other and
 * the styles in index.html move them.
 *
 * Usage: `npx vite` in one terminal, then `node scripts/icons/make-welkom.cjs`
 * (`--base=http://localhost:5174` for a dev server on another port). It prints the turning points for the
 * styles in index.html. After a change, raise V in src/components/Crew.tsx and run `npm run splash`.
 */
const fs = require('fs');
const path = require('path');
const losSvg = require('./los-svg.cjs');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const base = process.argv.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:5173';
const map = path.resolve(__dirname, '..', '..', 'public', 'welkom');

/** In the page: every layer as a file of its own, with the gradients it uses. */
function layers() {
  const file = (svg) => window.losSvg(svg, '0 0 360 194');
  /** Only this part, in its own place. */
  const only = (svg, sel) => {
    const s = svg.cloneNode(true);
    const part = s.querySelector(sel);
    for (let el = part; el !== s; el = el.parentElement) for (const other of [...el.parentElement.children]) if (other !== el && other.tagName !== 'defs' && other.tagName !== 'clipPath') other.remove();
    return s;
  };
  const without = (svg, ...sel) => {
    const s = svg.cloneNode(true);
    for (const q of sel) s.querySelectorAll(q).forEach((el) => el.remove());
    return s;
  };
  const files = {};
  const points = {};
  for (const box of document.querySelectorAll('#welkom-alles > div')) {
    const id = box.id.slice(7);
    const svg = box.querySelector('svg');
    const eyes = svg.querySelector('.ch-eyes');
    if (eyes) {
      const [a, b] = [eyes.getBoundingClientRect(), svg.getBoundingClientRect()];
      points[`ogen-${id}`] = [(a.x + a.width / 2 - b.x) / b.width, (a.y + a.height / 2 - b.y) / b.height].map((v) => `${(v * 100).toFixed(1)}%`).join(' ');
      files[`ogen-${id}`] = file(only(svg, '.ch-eyes'));
    }
    const arm = svg.querySelector('.mv-wave');
    if (arm) {
      const m = arm.parentElement.getCTM();
      const [x, y] = getComputedStyle(arm).transformOrigin.split(' ').map(parseFloat);
      const k = 1080 / 360;
      points.arm = [(m.a * x + m.c * y + m.e) / k / 3.6, (m.b * x + m.d * y + m.f) / k / 1.94].map((v) => `${v.toFixed(1)}%`).join(' ');
      files.arm = file(only(svg, '.mv-wave'));
    }
    files[id] = file(without(svg, '.ch-eyes', '.mv-wave'));
  }
  return { files, points };
}

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 600 }, reducedMotion: 'reduce' });
  await page.goto(`${base}/?shot=welkom`);
  await page.waitForSelector('#welkom-bram svg .ch-eyes');
  await page.waitForTimeout(500);
  await page.evaluate(`window.losSvg = ${losSvg}`);
  const { files, points } = await page.evaluate(layers);
  fs.mkdirSync(map, { recursive: true });
  for (const [id, svg] of Object.entries(files)) {
    fs.writeFileSync(path.join(map, `${id}.svg`), svg);
    console.log(`wrote public/welkom/${id}.svg`, `${(svg.length / 1024).toFixed(1)} kB`);
  }
  console.log('turning points:', points);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
