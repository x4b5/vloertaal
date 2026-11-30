/**
 * A4 posters with a QR code, in a help language: `npx tsx scripts/posters/gen.tsx ar ti so`.
 * Writes HTML to scripts/posters/out/<lang>/ and out/lijst.tsv (lang, file, QR name, link); then
 * render.ts prints the PDFs and make.sh checks each one (no missing glyphs, QR reads right).
 * What is on each poster comes from posters.ts (the app's own texts); this file only draws it.
 */
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import words from '../../src/pictures/words';
import icons from '../../src/pictures/icons';
import { LANG_CODES, languageMeta } from '../../src/i18n/meta';
import type { LangCode } from '../../src/i18n/types';
import { esc } from '../../src/lib/plainPage';
import { posterTexts, type PosterTexts } from './texts';
import { postersFor, type Poster, type PosterWord } from './posters';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');
const pictures = { ...icons, ...words } as Record<string, ComponentType>;

/** A picture as an SVG file in out/icons (made once), as a path from a poster's folder. */
function pictureFile(id: string): string {
  const file = join(OUT, 'icons', `${id}.svg`);
  if (!existsSync(file)) {
    const draw = pictures[id];
    if (!draw) throw new Error(`posters: no picture ${id}`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderToStaticMarkup(createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 120 120' }, createElement(draw))));
  }
  return `../icons/${id}.svg`;
}

const li = (body: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const POINT_ICONS = [
  li('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  li('<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>'),
  li('<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>'),
  li('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'),
];

/** Every help language in its own script, Dutch alphabetical as on the Dutch poster. */
const LANGS = [...languageMeta.map((l) => l.nativeName), 'English'].sort((a, b) => a.localeCompare(b, 'nl')).join(' · ');

const FONTS = [
  '<link rel="stylesheet" href="../../../../node_modules/@fontsource-variable/lexend/index.css">',
  '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;700;800&family=Noto+Sans+Ethiopic:wght@400;500;700;800&display=block" rel="stylesheet">',
].join('\n');

/** Long Dutch compounds break only where their parts meet. */
const BREAKS: Record<string, string> = {
  veiligheidsschoenen: 'veiligheids&shy;schoenen', handschoenen: 'hand&shy;schoenen', veiligheidsbril: 'veiligheids&shy;bril',
  huisnummer: 'huis&shy;nummer', straatnaam: 'straat&shy;naam', verzamelplaats: 'verzamel&shy;plaats', brandblusser: 'brand&shy;blusser',
  vluchtroute: 'vlucht&shy;route', nooduitgang: 'nood&shy;uitgang',
};
const dutch = (nl: string) => esc(nl).split(' ').map((w) => BREAKS[w] ?? w).join(' ');

function head(p: Poster, sub: string): string {
  const kicker = p.kicker ? `<p class="kicker">${esc(p.kicker)}</p>` : '';
  const hero = p.hero ? `<img class="hero" src="${pictureFile(p.hero)}" alt="">` : '';
  return `<div class="head"><div>${kicker}<h1>${esc(p.title)}</h1><p class="sub">${esc(sub)}</p></div>${hero}</div>`;
}

function card(p: Poster): string {
  const word = (w: PosterWord) => `<div><img src="${pictureFile(w.picture)}" alt=""><span><b lang="nl" dir="ltr">${dutch(w.nl)}</b><i>${esc(w.gloss)}</i></span></div>`;
  const body = p.words.length
    ? `<div class="twords">${p.words.map(word).join('\n')}</div>`
    : `<div class="topics">${p.topics.map((x) => `<div><img src="${pictureFile(x.picture)}" alt="">${esc(x.label)}</div>`).join('\n')}</div>`;
  return `<section class="card"><h2>${esc(p.card)}</h2>${body}</section>`;
}

function page(p: Poster, t: PosterTexts): string {
  const dir = languageMeta.find((l) => l.code === p.lang)?.dir ?? 'ltr';
  return `<!doctype html>
<html lang="${p.lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<title>${esc(p.file)}</title>
${FONTS}
<link rel="stylesheet" href="../../poster.css">
</head>
<body>
<main class="page ${p.kind}${p.hero ? ' has-hero' : ''}">
  <header class="brand">
    <img src="../../../../public/icon.svg" alt="">
    <div><div class="word">vloertaal<span>.</span></div><div class="tag" lang="nl">Nederlands voor op de werkvloer</div></div>
    <div class="label" lang="nl"><b>${esc(p.label)}</b><span>${esc(p.language)}</span></div>
  </header>
  ${head(p, t.sub)}
  <section class="main">
    <div class="qr"><img src="../qr/${p.qr}.svg" alt="QR"></div>
    <div class="points">
      ${t.points.map((x, i) => `<div class="point"><div class="ic">${POINT_ICONS[i]}</div><span>${esc(x)}</span></div>`).join('\n      ')}
    </div>
  </section>
  <div class="scan"><span class="arrow">↑</span> ${esc(t.scan)} <span class="url" dir="ltr">vloertaal.nl</span></div>
  ${card(p)}
  <p class="langs" dir="ltr">${esc(LANGS)}</p>
  <div class="stripe" aria-hidden="true"></div>
</main>
</body>
</html>
`;
}

function main(args: string[]): void {
  const langs = args.length ? args : ['ar', 'ti', 'so'];
  const bad = langs.filter((l) => !(LANG_CODES as readonly string[]).includes(l));
  if (bad.length) throw new Error(`posters: unknown language ${bad.join(', ')} (known: ${LANG_CODES.join(' ')})`);
  const list: string[] = [];
  for (const lang of langs as LangCode[]) {
    const t = posterTexts(lang);
    mkdirSync(join(OUT, lang), { recursive: true });
    for (const p of postersFor(lang)) {
      writeFileSync(join(OUT, lang, `${p.file}.html`), page(p, t));
      list.push([p.lang, p.file, p.qr, p.target].join('\t'));
    }
  }
  writeFileSync(join(OUT, 'lijst.tsv'), `${list.join('\n')}\n`);
  process.stdout.write(`${list.length} posters → ${OUT}\n`);
}

main(process.argv.slice(2));
