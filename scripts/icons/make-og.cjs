#!/usr/bin/env node
/**
 * Makes public/og-image.png (1200 × 630), the picture an app shows with a shared link to the site:
 * the name sign with the logo from src/dev/LogoArt.tsx, above the hazard strip.
 *
 * and public/delen/<language>.png, the same sign for the pages in that language (/pl/, /ar/ …,
 * src/lib/plainPage.ts shareImage) with the heading of its page about learning Dutch
 * (src/content/learn.ts) instead of the Dutch line. Lexend has no Cyrillic, Arabic or Ethiopic letters:
 * those come from Noto Sans, which must be on the computer (Ubuntu: `apt install fonts-noto-core`).
 *
 * Usage: `npx vite` in one terminal, then `node scripts/icons/make-og.cjs`
 * (`--base=http://localhost:5174` for a dev server on another port). When the picture changes, raise
 * the `?v=` behind og-image.png in index.html and src/lib/ (and SHARE_V in src/lib/plainPage.ts), or chat apps keep showing the old one.
 */
const fs = require('fs');
const path = require('path');
const { klein } = require('./palet-png.cjs');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const base = process.argv.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:5173';
const out = path.resolve(__dirname, '..', '..', 'public', 'og-image.png');

const delen = path.resolve(__dirname, '..', '..', 'public', 'delen');

const page = (logo, line, lang, dir) => `
<style>
  body { margin: 0; }
  .og { position: fixed; inset: 0; z-index: 9; background: #e6e2dc; color: #1f2327; font-family: 'Lexend Variable', 'Noto Sans', 'Noto Sans Arabic', 'Noto Sans Ethiopic', sans-serif; }
  .og-sign { position: absolute; left: 122px; top: 142px; width: 952px; height: 344px; box-sizing: border-box; display: flex; align-items: center; gap: 40px;
    padding: 0 44px; background: #ecd6b5; border: 4px solid #1f2327; border-radius: 12px; transform: rotate(-1.5deg); }
  .og-sign svg { width: 262px; height: 262px; flex: none; }
  .og-name { font-size: 116px; line-height: 1; font-weight: 700; letter-spacing: -0.02em; }
  .og-name span { color: #c68a00; }
  .og-line { margin-top: 24px; font-size: 44px; line-height: 1.24; font-weight: 500; }
  .og-long { font-size: 38px; font-weight: 600; line-height: 1.3; text-align: start; text-wrap: balance; }
  .og-strip { position: absolute; left: 0; right: 0; bottom: 0; height: 28px; background: repeating-linear-gradient(135deg, #1f2327 0 34.6px, #ffc61a 34.6px 69.2px); }
</style>
<div class="og">
  <div class="og-sign">${logo}<div><div class="og-name">vloertaal<span>.</span></div><div class="og-line${lang === 'nl' ? '' : ' og-long'}" lang="${lang}" dir="${dir}">${line}</div></div></div>
  <div class="og-strip"></div>
</div>`;

(async () => {
  const browser = await playwright.chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await p.goto(`${base}/?shot=logo&px=120`);
  await p.waitForSelector('#icon-full-round svg');
  await p.waitForTimeout(500);
  const logo = await p.$eval('#icon-full-round svg', (el) => el.outerHTML);
  const texts = await p.evaluate(async () => {
    const [{ LEARN }, { LANG_PAGES }] = await Promise.all([import('/src/content/learn.ts'), import('/src/lib/langPages.ts')]);
    return LANG_PAGES.map(({ code, tag, dir }) => ({ code, tag, dir, line: LEARN[code].h1 }));
  });
  fs.mkdirSync(delen, { recursive: true });
  for (const t of [{ code: 'nl', tag: 'nl', dir: 'ltr', line: 'Nederlands voor<br>op de werkvloer' }, ...texts]) {
    // On the same page, so the app's own font (Lexend) and the logo's joints work.
    await p.evaluate((html) => { document.querySelector('.og')?.remove(); document.body.insertAdjacentHTML('beforeend', html); }, page(logo, t.line, t.tag, t.dir));
    await p.evaluate(() => Promise.all([document.fonts.load('700 116px "Lexend Variable"'), document.fonts.load('500 44px "Lexend Variable"'), document.fonts.load('600 38px "Lexend Variable"')]));
    await p.evaluate(() => document.fonts.ready);
    const file = t.code === 'nl' ? out : path.join(delen, `${t.code}.png`);
    fs.writeFileSync(file, await klein(p, await p.screenshot()));
    console.log(`wrote ${path.relative(process.cwd(), file)}`);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
