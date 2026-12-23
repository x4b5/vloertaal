#!/usr/bin/env node
/**
 * Vloertaal: the ink line of "Inkt en kleur" (src/lib/inkStyle.ts), made beforehand, so that a phone
 * only draws one more path per picture and never runs a filter.
 *
 * Draws each picture of a topic in Chromium, takes its silhouette (without the ground shadow),
 * leaves out what is thin (arrows, motion lines: a line round those clogs at 48 px), makes it a
 * little bigger with an uneven edge, and writes that outline to src/pictures/inkLines.ts.
 * Run it again after a change to one of these drawings.
 *
 *   npx vite                                    # dev server on :5173
 *   node scripts/ink/make-ink.cjs               # the first topic, u.firstday
 *
 * Needs Playwright with Chromium.
 */
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }
const { writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { gzipSync } = require('node:zlib');

const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf(name); return i < 0 ? def : argv[i + 1]; };
const BASE = opt('--base', 'http://localhost:5173');
const UNIT = opt('--unit', 'u.firstday');

/** Runs in the page: the outline of every picture on it. */
async function outlines() {
  const S = 5, PAD = 4, N = (120 + 2 * PAD) * S;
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
  const out = {};
  for (const svg of document.querySelectorAll('svg.word-pic')) {
    const id = svg.parentElement.querySelector('span')?.textContent;
    if (!id) continue;
    const copy = svg.cloneNode(true);
    copy.querySelectorAll('.pic-ground, .pic-ink').forEach((e) => e.remove());
    copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    copy.setAttribute('viewBox', `${-PAD} ${-PAD} ${120 + 2 * PAD} ${120 + 2 * PAD}`);
    copy.setAttribute('width', N); copy.setAttribute('height', N);
    // The picture is cut off at its own box, as in the app.
    const box = `<clipPath id="own"><path d="M0 0h120v120H0z"/></clipPath><g clip-path="url(#own)">${copy.innerHTML}</g>`;
    copy.innerHTML = box;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    await img.decode();
    const cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, N, N).data;
    const solid = new Uint8Array(N * N);
    for (let i = 0; i < solid.length; i++) solid[i] = px[i * 4 + 3] > 140 ? 1 : 0;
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
    const f = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? -9 : (LINE + WOBBLE * noise(x / S, y / S)) * S - away[y * N + x]);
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
      // Fewer points (Douglas-Peucker), then one decimal, relative.
      const thin = (p, eps) => {
        if (p.length < 3) return p;
        const [a, b] = [p[0], p[p.length - 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9; let far = 0, at = 0;
        for (let i = 1; i < p.length - 1; i++) { const q = p[i]; const h = L < 1e-6 ? Math.hypot(q[0] - a[0], q[1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - q[1]) - (a[0] - q[0]) * (b[1] - a[1])) / L; if (h > far) { far = h; at = i; } }
        return far <= eps ? [a, b] : [...thin(p.slice(0, at + 1), eps).slice(0, -1), ...thin(p.slice(at), eps)];
      };
      const half = loop.length >> 1;
      const pts = [...thin(loop.slice(0, half + 1), 0.22 * S).slice(0, -1), ...thin([...loop.slice(half), loop[0]], 0.22 * S).slice(0, -1)].map(([x, y]) => [Math.round((x / S - PAD + 0.5 / S) * 10), Math.round((y / S - PAD + 0.5 / S) * 10)]);
      const num = (v) => String(v / 10).replace(/^(-?)0\./, '$1.');
      let [X, Y] = pts[0]; d += `M${num(X)} ${num(Y)}l`;
      d += pts.slice(1).map(([x, y]) => { const s = `${num(x - X)} ${num(y - Y)}`; X = x; Y = y; return s; }).join(' ').replace(/ -/g, '-') + 'z';
    }
    if (d) out[id] = d;
  }
  return out;
}

(async () => {
  const browser = await playwright.chromium.launch();
  const open = async (query) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.goto(`${BASE}/?shot=picgrid&${query}`, { waitUntil: 'load' });
    await page.waitForSelector('svg.word-pic');
    return page;
  };
  const start = await open('ids=w.helm');
  const ids = await start.evaluate(async (unit) => {
    const { units } = await import('/src/content/curriculum.ts');
    const art = await import('/src/pictures/index.ts');
    await art.loadPictures();
    const { pictures, iconPictures } = art;
    const { emojiIconId } = await import('/src/content/tipIcons.ts');
    const u = units.find((x) => x.id === unit);
    const all = [emojiIconId(u.emoji), ...u.lessons.flatMap((l) => [l.emoji && emojiIconId(l.emoji), ...l.words.map((w) => w.id)])];
    return [...new Set(all)].filter((id) => id && (pictures[id] || iconPictures[id])).sort();
  }, UNIT);
  await start.close();
  const page = await open(`ids=${ids.join(',')}`);
  const lines = await page.evaluate(outlines);
  await browser.close();
  const body = Object.keys(lines).sort().map((id) => `  '${id}': '${lines[id]}',`).join('\n');
  console.log(`${Object.keys(lines).length} pictures, ${Math.round(body.length / 1024)} kB, ${Math.round(gzipSync(body, { level: 9 }).length / 1024)} kB gzip`);
  writeFileSync(join(__dirname, '../../src/pictures/inkLines.ts'), `// Made by scripts/ink/make-ink.cjs from the drawings themselves. Do not edit by hand.\nexport default {\n${body}\n} as Record<string, string>;\n`);
})().catch((e) => { console.error(e); process.exit(1); });
