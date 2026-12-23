#!/usr/bin/env node
/**
 * Vloertaal: the ink line of "Inkt en kleur" (src/lib/inkStyle.ts), made beforehand, so that a phone
 * only draws one more path per picture and never runs a filter.
 *
 * Draws the pictures in Chromium, takes its silhouette (without the ground shadow),
 * leaves out what is thin (arrows, motion lines: a line round those clogs at 48 px), makes it a
 * little bigger with an uneven edge, and writes that outline to src/pictures/inkLines/ (a small file
 * per topic; src/pictures/inkStore.ts reads them). Run it again after a change to a drawing or a new
 * one: it only draws what changed (tests/inkStyle.test.ts fails until then).
 *
 *   npx vite                                    # dev server on :5173
 *   node scripts/ink/make-ink.cjs               # what changed; --all for every picture
 *
 * Needs Playwright with Chromium.
 */
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const { join } = require('node:path');
const { gzipSync } = require('node:zlib');

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf(name); return i < 0 ? def : argv[i + 1]; };
const BASE = opt('--base', 'http://localhost:5173');
const ALL = argv.includes('--all');
const DIR = join(__dirname, '../../src/pictures/inkLines');
const HASHES = join(__dirname, '../../tests/fixtures/inkHashes.json');
const PAGES = 4;

/** Runs in the page: the outline of every picture on it. */
async function outlines() {
  const S = 5;
  let PAD = 4, N = (120 + 2 * PAD) * S;
  const LINE = 1.25;   // how far the ink reaches outside the drawing, in picture units
  const WOBBLE = 0.45; // how much that varies
  const THIN = 2.6;    // a loose part that is nowhere wider than twice this gets no line
  /** Distance in px to the nearest pixel where `on` holds (two-pass chamfer). */
  const distance = (on) => {
    const d = new Float32Array(N * N).fill(1e6);
    for (let i = 0; i < d.length; i++) if (on(i)) d[i] = 0;
    const pass = (from, to, step, near) => {
      for (let y = from; y !== to; y += step) for (let x = from; x !== to; x += step) {
        const i = y * N + x;
        for (const [dx, dy, c] of near) {
          const X = x + dx, Y = y + dy;
          if (X >= 0 && Y >= 0 && X < N && Y < N && d[Y * N + X] + c < d[i]) d[i] = d[Y * N + X] + c;
        }
      }
    };
    pass(0, N, 1, [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.414], [1, -1, 1.414]]);
    pass(N - 1, -1, -1, [[1, 0, 1], [0, 1, 1], [1, 1, 1.414], [-1, 1, 1.414]]);
    return d;
  };
  const noise = (x, y) => (Math.sin(x * 0.19 + 1.3 * Math.sin(y * 0.11)) + Math.sin(y * 0.23 + 1.7 * Math.sin(x * 0.13 + 2))) / 2;
  const CODE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/!#$%&()*,-.:;<=>?@[]^_{|}';
  /** Does the still picture go on outside its own square, left, right or above? */
  const sticksOut = async (svg) => {
    const c = svg.cloneNode(true);
    c.querySelectorAll('.pic-ground, .pic-ink').forEach((e) => e.remove());
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    c.setAttribute('viewBox', '-80 -24 280 144'); c.setAttribute('width', 280); c.setAttribute('height', 144);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c));
    await img.decode();
    const cv = document.createElement('canvas'); cv.width = 280; cv.height = 144;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, 280, 144).data;
    for (let i = 0; i < 280 * 144; i++) { const x = i % 280, y = Math.floor(i / 280); if (px[i * 4 + 3] > 40 && (y < 23 || x < 79 || x > 200)) return true; }
    return false;
  };
  const out = {};
  for (const svg of document.querySelectorAll('svg.word-pic')) {
    const id = svg.parentElement.querySelector('span')?.textContent;
    if (!id) continue;
    // On the intro card a picture that moves is not cut off at its own square (styles.css, "The card
    // is the frame"), so its line goes on outside it: an arm that comes in from the side.
    const moves = !!svg.querySelector('[class*="mv-"]') && await sticksOut(svg);
    PAD = moves ? 84 : 4; N = (120 + 2 * PAD) * S;
    const copy = svg.cloneNode(true);
    copy.querySelectorAll('.pic-ground, .pic-ink').forEach((e) => e.remove());
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('viewBox', `${-PAD} ${-PAD} ${120 + 2 * PAD} ${120 + 2 * PAD}`);
    copy.setAttribute('width', N); copy.setAttribute('height', N);
    // Otherwise the picture is cut off at its own box, as in the app.
    const box = `<clipPath id="own"><path d="${moves ? 'M-80 -24h280v156H-80z' : 'M0 0h120v120H0z'}"/></clipPath><g clip-path="url(#own)">${copy.innerHTML}</g>`;
    copy.innerHTML = box;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    await img.decode();
    const cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, N, N).data;
    const solid = new Uint8Array(N * N);
    for (let i = 0; i < solid.length; i++) solid[i] = px[i * 4 + 3] > 235 ? 1 : 0; // see-through parts (a glow, glass) get no ink: it would show through
    // Loose parts, and how thick each is at its thickest.
    const inside = distance((i) => !solid[i]);
    const seen = new Uint8Array(N * N);
    for (let s = 0; s < solid.length; s++) {
      if (!solid[s] || seen[s]) continue;
      const part = [s]; seen[s] = 1; let thick = 0;
      for (let k = 0; k < part.length; k++) {
        const i = part[k], x = i % N; thick = Math.max(thick, inside[i]);
        for (const j of [x > 0 ? i - 1 : -1, x < N - 1 ? i + 1 : -1, i - N, i + N]) if (j >= 0 && j < solid.length && solid[j] && !seen[j]) { seen[j] = 1; part.push(j); }
      }
      if (thick < THIN * S) for (const i of part) solid[i] = 0;
    }
    if (!solid.includes(1)) continue;
    const away = distance((i) => solid[i]);
    const f = (x, y) => (x < 0 || y < 0 || x >= N || y >= N || away[y * N + x] > 3 * S ? -9 : (LINE + WOBBLE * noise(x / S - PAD + 4, y / S - PAD + 4)) * S - away[y * N + x]);
    // Marching squares: directed edges, walked into closed loops.
    const next = new Map();
    const cut = (x1, y1, x2, y2) => { const a = f(x1, y1), b = f(x2, y2), t = a / (a - b); return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]; };
    for (let y = -1; y < N; y++) for (let x = -1; x < N; x++) {
      const c = [f(x, y) > 0, f(x + 1, y) > 0, f(x + 1, y + 1) > 0, f(x, y + 1) > 0];
      const n = c[0] * 8 + c[1] * 4 + c[2] * 2 + c[3] * 1;
      if (n === 0 || n === 15) continue;
      const E = { t: () => [`h${x},${y}`, cut(x, y, x + 1, y)], r: () => [`v${x + 1},${y}`, cut(x + 1, y, x + 1, y + 1)], b: () => [`h${x},${y + 1}`, cut(x, y + 1, x + 1, y + 1)], l: () => [`v${x},${y}`, cut(x, y, x, y + 1)] };
      const T = { 1: ['lb'], 2: ['br'], 3: ['lr'], 4: ['rt'], 5: ['lt', 'rb'], 6: ['bt'], 7: ['lt'], 8: ['tl'], 9: ['tb'], 10: ['tr', 'bl'], 11: ['tr'], 12: ['rl'], 13: ['rb'], 14: ['bl'] }[n];
      for (const [a, b] of T) { const [ka, pa] = E[a](); const [kb] = E[b](); next.set(ka, [kb, pa]); }
    }
    let d = '';
    while (next.size) {
      const first = next.keys().next().value; const loop = [];
      for (let k = first; next.has(k);) { const [to, p] = next.get(k); next.delete(k); loop.push(p); k = to; }
      let area = 0;
      loop.forEach((p, i) => { const q = loop[(i + 1) % loop.length]; area += p[0] * q[1] - q[0] * p[1]; });
      if (Math.abs(area) / 2 < 6 * S * S) continue; // a speck
      // Fewer points (Douglas-Peucker), then half units, relative, one character per step (inkStore.ts, inkPath).
      const thin = (p, eps) => {
        if (p.length < 3) return p;
        const [a, b] = [p[0], p[p.length - 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; let far = 0, at = 0;
        for (let i = 1; i < p.length - 1; i++) { const q = p[i]; const h = L < 1e-6 ? Math.hypot(q[0] - a[0], q[1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / L; if (h > far) { far = h; at = i; } }
        return far <= eps ? [a, b] : [...thin(p.slice(0, at + 1), eps).slice(0, -1), ...thin(p.slice(at), eps)];
      };
      const half = loop.length >> 1;
      const pts = [...thin(loop.slice(0, half + 1), 0.35 * S).slice(0, -1), ...thin([...loop.slice(half), loop[0]], 0.35 * S).slice(0, -1)].map(([x, y]) => [Math.round((x / S - PAD + 0.5 / S) * 2), Math.round((y / S - PAD + 0.5 / S) * 2)]);
      const step = (v) => (Math.abs(v) <= 43 ? CODE[v + 43] : `~${CODE[Math.floor((v + 2000) / 87)]}${CODE[(v + 2000) % 87]}`);
      let X = 0, Y = 0;
      d += (d ? ' ' : '') + pts.map(([x, y]) => { const s = step(x - X) + step(y - Y); X = x; Y = y; return s; }).join('');
    }
    if (d) out[id] = d;
  }
  return out;
}

(async () => {
  const browser = await playwright.chromium.launch();
  const open = async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.goto(`${BASE}/?shot=picgrid&ids=w.helm`, { waitUntil: 'load' });
    await page.waitForSelector('svg.word-pic');
    return page;
  };
  const start = await open();
  // Every picture as text (its hash says whether it changed) and the file its line goes in: that of
  // the first topic with the word, else one for the rest.
  const { markup, fileOf } = await start.evaluate(async () => {
    const { units } = await import('/src/content/curriculum.ts');
    const art = await import('/src/pictures/index.ts');
    const { SIGNS } = await import('/src/pictures/inkStore.ts');
    const { pictureMarkup } = await import('/src/dev/pictureMarkup.ts');
    const { emojiIconId } = await import('/src/content/tipIcons.ts');
    await art.loadPictures();
    const all = { ...art.iconPictures, ...art.pictures };
    const markup = {}, fileOf = {};
    for (const id of Object.keys(all)) if (!SIGNS.has(id)) markup[id] = pictureMarkup(all[id]);
    units.forEach((u, i) => {
      for (const id of u.lessons.flatMap((l) => [l.emoji && emojiIconId(l.emoji), ...l.words.map((w) => w.id)])) if (id && markup[id]) fileOf[id] ??= `f${i}`;
    });
    return { markup, fileOf };
  });
  await start.close();
  const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 8);
  const old = !ALL && existsSync(HASHES) ? JSON.parse(readFileSync(HASHES, 'utf8')) : {};
  const hashes = Object.fromEntries(Object.keys(markup).sort().map((id) => [id, hash(markup[id])]));
  const lines = {};
  if (existsSync(DIR)) for (const f of readdirSync(DIR)) if (f !== 'index.ts') for (const m of readFileSync(join(DIR, f), 'utf8').matchAll(/^  '([^']+)': '([^']+)',$/gm)) lines[m[1]] = m[2];
  const todo = Object.keys(hashes).filter((id) => old[id] !== hashes[id]);
  for (const id of Object.keys(lines)) if (!hashes[id] || todo.includes(id)) delete lines[id];
  const parts = [];
  for (let i = 0; i < todo.length; i += 40) parts.push(todo.slice(i, i + 40));
  await Promise.all(Array.from({ length: Math.min(PAGES, parts.length) }, async () => {
    for (let ids = parts.shift(); ids; ids = parts.shift()) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
      await page.goto(`${BASE}/?shot=picgrid&inkt=0&ids=${ids.join(',')}`, { waitUntil: 'load' });
      await page.waitForSelector('svg.word-pic');
      Object.assign(lines, await page.evaluate(outlines));
      await page.close();
    }
  }));
  await browser.close();
  const HEAD = '// Made by scripts/ink/make-ink.cjs from the drawings themselves. Do not edit by hand.\n';
  const files = {};
  for (const id of Object.keys(lines).sort()) (files[fileOf[id] ?? 'fx'] ??= []).push(id);
  if (existsSync(DIR)) for (const f of readdirSync(DIR)) rmSync(join(DIR, f));
  let kb = 0;
  for (const [file, ids] of Object.entries(files)) {
    const body = ids.map((id) => `  '${id}': '${lines[id]}',`).join('\n');
    kb += gzipSync(body, { level: 9 }).length / 1024;
    writeFileSync(join(DIR, `${file}.ts`), `${HEAD}export default {\n${body}\n} as Record<string, string>;\n`);
  }
  writeFileSync(join(DIR, 'index.ts'), `${HEAD}export default {\n${Object.entries(files).map(([f, ids]) => `  ${f}: '${ids.join(' ')}',`).join('\n')}\n} as Record<string, string>;\n`);
  writeFileSync(HASHES, `${JSON.stringify(hashes, null, 0).replace(/,/g, ',\n')}\n`);
  console.log(`${todo.length} drawn, ${Object.keys(lines).length} lines in ${Object.keys(files).length} files, ${Math.round(kb)} kB gzip`);
})().catch((e) => { console.error(e); process.exit(1); });
