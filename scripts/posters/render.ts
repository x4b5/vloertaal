/**
 * Prints every poster HTML in scripts/posters/out/<lang>/ as an A4 PDF beside it (Chromium, the
 * one Playwright brings). Waits for the web fonts (Noto Arabic and Ethiopic) before printing.
 * Usage: npx tsx scripts/posters/render.ts [lang …]
 */
import { chromium } from '@playwright/test';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');

/**
 * Runs in the page: lowers --fit (poster.css) in small steps until the last line sits above the
 * yellow-black stripe. A long title (Somali) gets smaller letters, not a cut-off page. Returns the
 * factor, or null if even 60% does not fit. A string, so tsx adds no helpers the page lacks.
 */
const FIT_TO_PAGE = `(() => {
  const page = document.querySelector('.page');
  const last = document.querySelector('.langs');
  const stripe = document.querySelector('.stripe');
  if (!page || !last || !stripe) return null;
  const fits = () => last.getBoundingClientRect().bottom <= stripe.getBoundingClientRect().top - 10;
  for (let fit = 1; fit >= 0.6; fit -= 0.02) {
    page.style.setProperty('--fit', fit.toFixed(2));
    if (fits()) return fit;
  }
  return null;
})()`;

async function main(langs: string[]): Promise<void> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const lang of langs) {
      for (const f of readdirSync(join(OUT, lang)).filter((x) => x.endsWith('.html'))) {
        const html = join(OUT, lang, f);
        await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const fit = await page.evaluate<number | null>(FIT_TO_PAGE);
        if (fit === null) throw new Error(`${lang}/${f}: the text does not fit on one page, even at the smallest size`);
        await page.pdf({ path: html.replace(/\.html$/, '.pdf'), format: 'A4', printBackground: true, margin: { top: '0', right: '0', bottom: '0', left: '0' } });
        process.stdout.write(`pdf: ${lang}/${f.replace(/\.html$/, '.pdf')}\n`);
      }
    }
  } finally {
    await browser.close();
  }
}

main(process.argv.slice(2)).catch((e: unknown) => {
  process.stderr.write(`render: ${e instanceof Error ? e.message : String(e)}\n`);
  process.exit(1);
});
