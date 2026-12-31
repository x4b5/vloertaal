#!/usr/bin/env node
/**
 * Writes the drawing of the start screen to public/welkom, one file per layer (the hall an .svg, the rest .webp), from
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
    // More than one: the arm has its own pencil line behind the drawing (src/pictures/potlood.ts)
    const parts = [...s.querySelectorAll(sel)];
    const keep = (el) => parts.some((p) => p.contains(el) || el.contains(p));
    for (const other of [...s.querySelectorAll('*')]) if (!keep(other) && !other.closest('defs, clipPath') && other.tagName !== 'defs' && other.tagName !== 'clipPath') other.remove();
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
    const arm = svg.querySelector('[data-licht] .mv-wave');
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

/** In the page: a layer as a see-through picture, three times its size. The pencil strokes made the drawing itself too heavy. */
async function webp(svg) {
  const img = new Image();
  img.src = URL.createObjectURL(new Blob([svg.replace('<svg ', '<svg width="1080" height="582" ')], { type: 'image/svg+xml' }));
  await img.decode();
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 582;
  c.getContext('2d').drawImage(img, 0, 0);
  return c.toDataURL('image/webp', 0.78).split(',')[1];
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
    // The hall has no pencil: lighter as a drawing
    const file = id === 'werkvloer' ? Buffer.from(svg) : Buffer.from(await page.evaluate(webp, svg), 'base64');
    const naam = `${id}.${id === 'werkvloer' ? 'svg' : 'webp'}`;
    fs.writeFileSync(path.join(map, naam), file);
    console.log(`wrote public/welkom/${naam}`, `${(file.length / 1024).toFixed(1)} kB`);
  }
  console.log('turning points:', points);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
