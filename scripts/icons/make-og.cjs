#!/usr/bin/env node
/**
 * Makes public/og-image.png (1200 × 630), the picture an app shows with a shared link to the site:
 * the name sign with the logo from src/dev/LogoArt.tsx, above the hazard strip.
 *
 * Usage: `npx vite` in one terminal, then `node scripts/icons/make-og.cjs`
 * (`--base=http://localhost:5174` for a dev server on another port). When the picture changes, raise
 * the `?v=` behind og-image.png in index.html and src/lib/, or chat apps keep showing the old one.
 */
const fs = require('fs');
const path = require('path');
const { klein } = require('./palet-png.cjs');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

const base = process.argv.find((a) => a.startsWith('--base='))?.slice(7) ?? 'http://localhost:5173';
const out = path.resolve(__dirname, '..', '..', 'public', 'og-image.png');

const page = (logo) => `
<style>
  body { margin: 0; }
  .og { position: fixed; inset: 0; z-index: 9; background: #e6e2dc; color: #1f2327; font-family: 'Lexend Variable', sans-serif; }
  .og-sign { position: absolute; left: 122px; top: 142px; width: 952px; height: 344px; box-sizing: border-box; display: flex; align-items: center; gap: 40px;
    padding: 0 44px; background: #ecd6b5; border: 4px solid #1f2327; border-radius: 12px; transform: rotate(-1.5deg); }
  .og-sign svg { width: 262px; height: 262px; flex: none; }
  .og-name { font-size: 116px; line-height: 1; font-weight: 700; letter-spacing: -0.02em; }
  .og-name span { color: #c68a00; }
  .og-line { margin-top: 24px; font-size: 44px; line-height: 1.24; font-weight: 500; }
  .og-strip { position: absolute; left: 0; right: 0; bottom: 0; height: 28px; background: repeating-linear-gradient(135deg, #1f2327 0 34.6px, #ffc61a 34.6px 69.2px); }
</style>
<div class="og">
  <div class="og-sign">${logo}<div><div class="og-name">vloertaal<span>.</span></div><div class="og-line">Nederlands voor<br>op de werkvloer</div></div></div>
  <div class="og-strip"></div>
</div>`;

(async () => {
  const browser = await playwright.chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await p.goto(`${base}/?shot=logo&px=120`);
  await p.waitForSelector('#icon-full-round svg');
  await p.waitForTimeout(500);
  const logo = await p.$eval('#icon-full-round svg', (el) => el.outerHTML);
  // On the same page, so the app's own font (Lexend) and the logo's joints work.
  await p.evaluate((html) => { document.body.insertAdjacentHTML('beforeend', html); }, page(logo));
  await p.evaluate(() => Promise.all([document.fonts.load('700 116px "Lexend Variable"'), document.fonts.load('500 44px "Lexend Variable"')]));
  await p.evaluate(() => document.fonts.ready);
  fs.writeFileSync(out, await klein(p, await p.screenshot()));
  await browser.close();
  console.log('wrote public/og-image.png');
})().catch((e) => { console.error(e); process.exit(1); });
