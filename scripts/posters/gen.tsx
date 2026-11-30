/**
 * A4 posters with a QR code, in a help language: `npx tsx scripts/posters/gen.tsx ar ti so`.
 * Writes HTML to scripts/posters/out/<lang>/ and out/lijst.tsv (file, QR name, link); then
 * render.ts prints the PDFs and check.sh checks each one (no missing glyphs, QR reads right).
 * Texts come from the app (texts.ts), pictures from src/pictures: nothing is translated here.
 */
import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import words from '../../src/pictures/words';
import icons from '../../src/pictures/icons';
import { unitIcons } from '../../src/content/unitIcons';
import { LANG_CODES } from '../../src/i18n/meta';
import { languageMeta } from '../../src/i18n/meta';
import type { LangCode } from '../../src/i18n/types';
import { esc } from '../../src/lib/plainPage';
import { posterTexts, type PosterTexts } from './texts';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'out');
const SITE = 'https://vloertaal.nl/';
const pictures = { ...icons, ...words } as Record<string, ComponentType>;

/** A poster: its file name, the QR's name and where the QR goes, and its topics. */
export interface Poster {
  lang: LangCode;
  file: string;
  qr: string;
  target: string;
  topics: string[];
}

/** The general poster's eight topics, as on the Dutch and English posters. */
const GENERAL_TOPICS = ['u.firstday', 'u.time', 'u.help', 'u.pay', 'u.safety', 'u.house', 'u.teamwork', 'u.leave'];

/** A unit's picture as an SVG file in out/icons (made once), as a path from a poster's folder. */
function iconFile(unitId: string): string {
  const id = unitIcons[unitId];
  const draw = id ? pictures[id] : undefined;
  if (!draw) throw new Error(`posters: no picture for ${unitId}`);
  const file = join(OUT, 'icons', `${id}.svg`);
  if (!existsSync(file)) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderToStaticMarkup(createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 120 120' }, createElement(draw))));
  }
  return `../icons/${id}.svg`;
}

/** The app opens in this language (?taal=), at this unit if one is given (?unit=). */
export function qrTarget(lang: LangCode, unitSlug?: string): string {
  const q = new URLSearchParams();
  if (unitSlug) q.set('unit', unitSlug);
  q.set('taal', lang);
  return `${SITE}?${q.toString()}`;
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

function page(p: Poster, t: PosterTexts): string {
  const dir = languageMeta.find((l) => l.code === p.lang)?.dir ?? 'ltr';
  return `<!doctype html>
<html lang="${p.lang}" dir="${dir}">
<head>
<meta charset="utf-8">
<title>Vloertaal poster</title>
${FONTS}
<link rel="stylesheet" href="../../poster.css">
</head>
<body>
<main class="page">
  <header class="brand">
    <img src="../../../../public/icon.svg" alt="">
    <div>
      <div class="word">vloertaal<span>.</span></div>
      <div class="tag" lang="nl">Nederlands voor op de werkvloer</div>
    </div>
  </header>
  <div class="head"><div>
    <h1>${esc(t.title)}</h1>
    <p class="sub">${esc(t.sub)}</p>
  </div></div>
  <section class="main">
    <div class="qr"><img src="../qr/${p.qr}.svg" alt="QR"></div>
    <div class="points">
      ${t.points.map((x, i) => `<div class="point"><div class="ic">${POINT_ICONS[i]}</div><span>${esc(x)}</span></div>`).join('\n      ')}
    </div>
  </section>
  <div class="scan"><span class="arrow">↑</span> ${esc(t.scan)} <span class="url" dir="ltr">vloertaal.nl</span></div>
  <section class="card">
    <h2>${esc(t.learn)}</h2>
    <div class="topics">
      ${p.topics.map((id) => `<div><img src="${iconFile(id)}" alt="">${esc(t.unit(id))}</div>`).join('\n      ')}
    </div>
  </section>
  <p class="langs" dir="ltr">${esc(LANGS)}</p>
  <div class="stripe" aria-hidden="true"></div>
</main>
</body>
</html>
`;
}

/** The posters of one language. For now the general one; sectors and topics follow. */
function postersFor(lang: LangCode): Poster[] {
  const tag = lang.toUpperCase();
  return [{ lang, file: `Vloertaal poster - Algemeen (${tag})`, qr: `algemeen-${lang}`, target: qrTarget(lang), topics: GENERAL_TOPICS }];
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
