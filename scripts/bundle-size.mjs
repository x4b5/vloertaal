#!/usr/bin/env node
// The size of what a phone downloads, after `npm run build` (`npm run size`, also in
// .github/workflows/deploy.yml). Fails when a part grows over its limit below, so a change that
// makes the start heavier on a cheap phone and a slow line shows up on the pull request instead
// of on the work floor. Sizes are gzip (level 9), as the server sends them.
//
//  - start file: the app's own file (assets/index-*.js), which every first screen waits for;
//  - start: everything the first screen downloads before it can draw (the start file, the files it
//    imports, the stylesheet);
//  - first home: the start plus the files the home waits for after the language is picked, or that
//    come right behind it: the word pictures of the first topics (the other pictures come after it), the lesson texts, the tips, and the biggest help
//    language (without its sector files). Counted since 22 December 2026: 'start' alone hid that a
//    first visit is about three times as much. The recorded sound comes on top (the current topic
//    is saved on the phone, src/lib/offline.ts: about 4 MB for the first one);
//  - dist: every file of the build except the recorded sound (*.mp3, which grows with each
//    recording and is fetched per clip), so also the help languages, pictures and site pages;
//  - tip pages: the workplace tips as web pages in every language (/pl/tip/…, src/lib/tipPages.ts),
//    over a thousand small pages for search engines. No phone downloads them with the app (the
//    service worker does not keep them), so they have a limit of their own and do not count in dist;
//  - web pictures: the pictures only the site pages use (woorden/*.webp on the word lists, each loaded
//    when it scrolls into view, src/lib/wordMedia.ts; delen/*.png, the share picture per language). As
//    with the tip pages, no phone downloads them with the app. 25 December 2026: 967 + 15 of them.
//
// Raising a limit is allowed, but on purpose: say why in the pull request. The owner's request,
// 4 November 2026 (fase 3, "snel op een goedkope telefoon").
//
//   node scripts/bundle-size.mjs [dist] [--json]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

/**
 * Limits in kB (1 kB = 1024 bytes), gzip. Set on 4 November 2026 about 10% above what the build was
 * then: start file 252 kB, start 367 kB (with React and the picture kit in assets/vendor-*.js, 71 kB,
 * and the stylesheet), dist 2942 kB.
 * Raised on 5 November 2026 (start file 280 → 295, start 400 → 415): the lessons and tips of the
 * course are in the start file (the path needs them), and seven new lessons came (Vervoer en
 * bezorging, Voedselverwerking, Je goed voelen, Een nieuwe collega helpen, Weer aan het werk) at
 * 283.8 / 403.0 kB. Next step instead of raising again: load the long tip texts only when a tip
 * opens (docs/fasen or EIGENAAR-TODO: "ophogen of meer lui laden").
 * dist 3300 → 3400 (also 5 November 2026): "Goed communiceren" and "Feedback en overleg" (eight
 * lessons, in 13 help languages) at 3300.5 kB. The start file stays under its limit (291.6 kB).
 * dist 3400 → 3550 (also 5 November 2026): Somali, a 14th help language (its own pack, loaded only
 * for a Somali learner), at 3412.3 kB. The start file did not grow with it (291.9 kB).
 * dist 3550 → 3600 (10 November 2026, the owner's choice): the review's fase 0 to 2 (docs/sporen.md),
 * new texts in 14 help languages and the work rules' key lines in Polish, Romanian and Bulgarian
 * (each loaded only when needed), at 3580.6 kB; it was over already (3552.7 kB). The start file went
 * down instead, 298.3 → 290.2 kB: the sentences of "Wat zeg je?" (src/content/regels/zegHetData.ts)
 * come with the work rules' pack, not with every first screen.
 * dist 3600 → 3650 (10 November 2026): the SEO/GEO round (#356: questions and answers on the 56
 * work-rules pages, the publisher on every page, a sitemap of 1300 addresses) and "Wat vind je van
 * Vloertaal?" (#357) at 3610.1 kB. Nothing of it is in the first screen (start file 291.2 kB); the
 * 1140 tip pages have their own limit below. The size check on main was red from #356 on.
 * start file 295 → 305, start 415 → 425, dist 3650 → 3850 and tip pages 4300 → 4800 (14 November
 * 2026, the owner's choice): every sector unit at four lessons, 17 new lessons with their tips in
 * 14 help languages, 95 word pictures and 17 × 15 tip pages, at 302.5 / 422.6 / 3797.0 / 4745.7 kB.
 * The lessons and tips are in the start file, so it grew with them (+2.5%). The next step is still
 * the one named above: load the long tip texts only when a tip opens, instead of raising again.
 * tip pages 4800 → 5000 (14 November 2026, the owner's choice): Logistiek at four lessons per unit,
 * 4 new tips = 60 pages, at 304.1 / 424.1 / 3836.4 / 4899.5 kB. Only the tip pages limit moved: they
 * are separate web pages, not part of what a learner's phone loads. The three other limits are
 * nearly reached, so no more lessons before the tip texts load on demand.
 * start file 305 → 307 and start 425 → 427 (14 November 2026, the owner's choice, TEMPORARY): with
 * the four Logistiek lessons the build on GitHub came to 305.0 / 425.0 kB (304.1 / 424.1 kB on a
 * Mac: the two differ by almost 1 kB), so main was red. The tips now have files of their own
 * (src/content/workTips.ts, cultureTipsBase.ts), which by itself adds 0.6 kB; the next step loads
 * them after the first screen. Set both back to 305 / 425 or lower with that step.
 * start file 307 → 280 and start 427 → 400 (14 November 2026): that step. The "Zo werkt het hier"
 * tips (138 tips with their long texts, 43.9 kB) load apart from the start, next to the word
 * pictures (src/lib/tips.ts; tests/tipsLoket.test.ts keeps them out), at 261.7 / 381.7 kB on a Mac
 * (GitHub measures almost 1 kB more). The limits are lower than before the tips moved, with room
 * for the basis units to grow to four lessons: a lesson without its tip is about 0.3 kB.
 * dist 3850 → 4350 and tip pages 5000 → 6500 (14 November 2026, the owner's choice): the basis units
 * grow to four lessons, about 40 lessons, one unit at a time ("Hulp vragen" first, three lessons).
 * A lesson with its tip in 14 help languages is about 11 kB of dist and 15 tip pages (about 50 kB).
 * Raised once for the whole round instead of at every unit; neither is what a first screen waits
 * for (a learner loads one help language, and no phone loads the tip pages): start file and start
 * keep their own, lower limits.
 * tip pages 6500 → 7500 (21 November 2026, the owner's choice): the sector units of Bouw, Productie
 * and Techniek (34 lessons since 20 November) filled the room, at 6406.3 kB; a new unit of four
 * lessons with its tips is about 200 kB of tip pages. Room for about five more units. The tip pages
 * load on the site only, never on a phone's first screen.
 * The lesson texts out of the start file (22 November 2026, the owner's choice): the words,
 * sentences and chats of the work, sector and culture units (src/content/work.ts, 41.5 kB gz) come
 * in a file of their own, asked for right away next to the start (index.html, modulepreload) and
 * waited for like the help language's file (src/content/lessonTexts.ts); the start file keeps
 * their skeleton (names and ids, src/content/workSkeleton.ts). Start file 278.6 -> 243.4 kB, start
 * 398.9 -> 363.7 kB. The limits stay: a new unit adds about 0.3 kB to the start file now (its
 * skeleton), so there is room for many units. dist does not change: the weight moved.
 * dist 4350 -> 4800 (22 November 2026, the owner's choice): at 4312.9 kB, and a sector unit of four
 * lessons in 14 help languages adds about 45 kB to dist. Room for about ten more units. dist is
 * every file together: a phone loads one help language and never the tip pages.
 * dist 4800 -> 5400 and tip pages 7500 -> 10500 (23 November 2026, the owner's choice): six new
 * sectors (12 units, 48 lessons, 288 pictures) in 14 help languages put dist at 4897.6 kB and the tip
 * pages at 9434.7 kB (48 new tips in 15 languages). About 10% room; the start is unchanged (374.8 kB).
 * dist 5400 -> 6000 and tip pages 10500 -> 12300 (23 November 2026, as the owner chose for the round
 * before): the second units of Schoonmaak, Horeca, Zorg and Winkel, "Werken via een uitzendbureau" and
 * the basis units at four lessons (46 lessons, 203 pictures, 46 tips in 15 languages) put dist at
 * 5530.3 kB and the tip pages at 11112.5 kB. About 10% room again; the start grew only by the new
 * lessons' skeleton (382.0 kB).
 * A help language's file in parts, and the long voice index out of dist (29 November 2026, the
 * owner's request "een eerste scherm wacht alleen op wat het nodig heeft"; measured on a clean
 * checkout). About 70% of a help language's file was its work translations, every sector's own
 * units included (assets/ti-*.js 310.3 kB, ar 274.5, pl 209.9), while a learner works in one
 * sector at most. The build now cuts src/i18n/work/<lang>.ts (scripts/workSectors.ts): the core
 * (every title, every basis unit's texts) stays in the language's file, the words, sentences, chats
 * and tips that only one sector's units use go in a file per sector (assets/ti-care-*.js, 3 to
 * 17 kB). The first screen waits for the core and the learner's own sector (and the sectors of the
 * lessons they finished); a lesson, a list or a review waits for every sector file, which load in
 * the background as soon as the first screen is up (src/lib/workNeed.ts, App.tsx). Downloaded at
 * the first screen: ti 310.3 -> 196.0 kB plus the own sector (Productie 16.7, Bouw 12.6, Zorg 7.3;
 * without a sector nothing more), ar 274.5 -> 176.6 (+3.6 to 14.8), pl 209.9 -> 144.3 (+2.8 to
 * 11.2). The start file had to stay as it was with the new loading code: "why this reply fits" after
 * a wrong chat pick (src/content/chatWhy.ts, 7 kB gz of English, only needed in a lesson) now comes
 * with the tips (src/lib/tips.ts), so start file 263.7 -> 257.2 kB, start 386.3 -> 379.8 kB.
 * dist 5855.2 -> 5781.5 kB: the sector files, zipped one by one, add about 13 kB per language
 * (190 kB in all), and public/audio-el/voices.json (the long voice index, 263 kB gz, which no app
 * since 8 November reads: vite.config.ts voicesIndexFile) is no longer copied into dist. The
 * limits stay; a checkout with the generated public/audio/clips.json measured about 64 kB more
 * dist (no longer: vite.config.ts NOT_IN_DIST keeps it out of dist, 29 November 2026).
 * dist 6000 -> 6400 (4 December 2026, the owner's choice): "Wat is er gebeurd?" and "Waarom? Een
 * reden geven" (eight lessons with their tips in 14 help languages, 20 word pictures) put dist at
 * 6024.9 kB. The start did not grow (start file 262.7 kB, start 387.3 kB). Room for about eight
 * more units of four lessons.
 * tip pages 12300 -> 13000 (4 December 2026, the owner's choice): the four new lessons of that day
 * (laatste werkdag, foto, two lessons of sayings) put the tip pages at 12295.7 kB, and "Klanten
 * helpen" (u.customers) comes next. Room for about 14 more lessons with a tip. No phone downloads
 * these pages with the app.
 * dist 6400 -> 7000 and tip pages 13000 -> 14500 (4 December 2026, the owner's choice): the sector
 * Dieren (eight lessons with tips in 14 help languages, 44 word pictures) put dist at 6231.8 kB and
 * the tip pages at 12902.0 kB, and the sector Hotel en recreatie comes next (the same size). The
 * start stays (start file 265.4 kB, start 389.9 kB): a learner loads one help language and the
 * pictures of the lesson, and no phone loads the tip pages. Room for about three more sectors.
 * 5 December 2026: the start was at 392.1 kB, 8 kB under its limit. The notes of the Belgian
 * inventory (src/content/taalBe/inventory.ts, `why`: what changes in Belgium, for the authors) were
 * in the start file of every learner, though the app never reads them: the build now leaves them
 * out (scripts/beInventoryLean.ts). Start file 267.1 -> 258.2 kB, start 392.1 -> 383.2 kB.
 * 6 December 2026 (the owner's choice, before the four remaining sector rounds): the start was at
 * 399.1 kB, 0.9 kB under its limit. The Belgian lessons and tips (src/content/taalBe/units, about
 * 24 kB gz), which only a learner in Belgium plays, are now a file of their own, loaded only for
 * such a learner (src/content/taalBe loadBeTaal, tests/beTaalApart.test.ts): start file 271.0 ->
 * 248.0 kB, start 399.1 -> 376.2 kB. The plain pages' look is one shared file (src/lib/plainPage.ts
 * SITE_CSS) instead of a copy in each page: tip pages 14296.8 -> 10158.0 kB (about 1 kB less per
 * page), dist 6782.8 -> 6620.5 kB.
 * dist 7000 -> 7600 (the same day, the owner's choice): the four remaining sector rounds (Buiten
 * werken; Zorg, kinderen en dieren; Service en veiligheid; Winkel, horeca en recreatie: 12 topics in
 * 14 help languages, with their pictures) add about 150 kB of dist each. Raised once for the four
 * of them; a phone loads one help language, never all of dist.
 * dist 7600 -> 7900 (23 December 2026): the eight topics about daily life the owner asked for (22 lessons
 * with tips in 14 help languages, 121 word pictures, docs/dagelijks-leven.md) put dist at 7703.7 kB.
 * The start came to 400.3 kB with them, 0.3 kB over: instead of raising that limit, the test "Wat ken
 * je al?" (src/components/Toets.tsx) is a file of its own now (src/lazyScreens.tsx): 396.0 kB.
 * start 400 -> 402 and first home 1450 -> 1455 (23 December 2026): the one-line tip about a hard sound
 * on the word card (src/lib/wordKlank.ts) put them at 400.5 and 1450.4 kB; the start was 399.7 before.
 * The next step is to move something out of the start again, not to raise these once more.
 * (24 December 2026: the privacy link on the first page, in 14 languages, came to 402.1 kB; "Wat is er
 * nieuw?" and the card for a colleague are files of their own now, src/lazyScreens.tsx.)
 * dist 7900 -> 8000 (26 December 2026, the owner's choice): the round that redraws the weaker word pictures,
 * people and hands first, put dist at 7897.9 kB. The limits of the start and the first home stay.
 * dist 8000 -> 8100 (27 December 2026, the owner's choice): the people at a table are drawn again, with
 * shoulders, arms and hands that are right. The limits of the start and the first home stay.
 * dist 8100 -> 8200 (28 December 2026, the owner's choice): every picture was judged one by one and some 250
 * got a film where that shows the word better. The limits of the start and the first home stay.
 * dist 8200 -> 8300 (29 December 2026, the owner's choice): the hands are drawn again grip by grip, each traced from
 * a hand in 3D; a grip is about 2 kB. The limits of the start and the first home stay.
 * first home 1455 -> 975 (24 December 2026, the owner's choice): a new learner waits only for the
 * word pictures of the first topics (src/pictures/wordsFirst.ts); all the others (about 530 kB) come
 * behind them. Lowered to about 5% above what it is now, so it stays that way.
 */
export const LIMITS = {
  'start file': 280,
  start: 402,
  // 24 December 2026: only the pictures of the first topics (see above).
  // 31 December 2026: 975 -> 978 (the owner's choice): the traced hand round the hammer of "het werk", 2.4 kB.
  'first home': 978,
  dist: 8300,
  // 10 November 2026: 76 tips in 15 languages (1140 pages and 15 lists) at 3872 kB, about 3.4 kB a page.
  // 14 November 2026: 93 tips in 15 languages at 4746 kB; later that day 97 tips at 4900 kB.
  // 14 November 2026: room for the basis units at four lessons (see above).
  // 21 November 2026: room for about five more sector units (see above).
  // 23 November 2026: six new sectors, 48 tips more (see above); later that day 46 more.
  // 4 December 2026: two new sectors, Dieren and Hotel en recreatie (see above).
  // 25 December 2026: 14500 → 15000, pictures and sound on the 495 word lists (about 1.5 kB a page), at 14637 kB.
  'tip pages': 15000,
  // 25 December 2026: about 6 MB, room for new words.
  'web pictures': 8000,
};

/** The files behind 'first home' (assets/<name>-*.js): the word pictures, the lesson texts, the tips. */
export const FIRST_HOME = ['wordsFirst', 'work', 'culture'];

/**
 * A page of the workplace tips (/pl/tip/, /pl/tip/<tip>/): counted on its own, see above. Also the word
 * lists for search (/pl/learn-dutch/…, src/lib/learnPages.ts, 23 December 2026): site pages too, that no
 * phone downloads with the app.
 */
export const isTipPage = (file) => /^[a-z]{2,3}\/(tip|learn-dutch)\//.test(file);

/** A picture only the site pages use: see 'web pictures' above. */
export const isWebPicture = (file) => /^(woorden|delen)\//.test(file);

const gz = (buf) => gzipSync(buf, { level: 9 }).length;
const kb = (n) => (n / 1024).toFixed(1);

/** The JS files a module imports statically ("./x.js" next to it), not import(). */
export function staticImports(code) {
  const out = new Set();
  for (const m of code.matchAll(/(?:^|[;}\s])import\s*(?:[\w$*{}\s,]+?\s*from\s*)?["'](\.\/[^"']+\.js)["']/g)) out.add(m[1]);
  return [...out];
}

/** The start file, the files the first screen needs, and their gzip sizes, from a built dist. */
export function measure(dist) {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const entry = /<script type="module"[^>]*src="\.\/(assets\/index-[\w-]+\.js)"/.exec(html)?.[1];
  if (!entry) throw new Error(`no assets/index-*.js in ${dist}/index.html`);
  const start = new Set();
  const walk = (file) => {
    if (start.has(file)) return;
    start.add(file);
    for (const dep of staticImports(readFileSync(join(dist, file), 'utf8'))) walk(join(file, '..', dep).replace(/\\/g, '/'));
  };
  walk(entry);
  for (const m of html.matchAll(/<link rel="(?:stylesheet|modulepreload)"[^>]*href="\.\/(assets\/[^"]+)"/g)) start.add(m[1]);
  const size = (file) => gz(readFileSync(join(dist, file)));
  const chunks = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js'));
  /** A file with the files it imports, each file once (and none of the start). */
  const seen = new Set();
  const withImports = (file) => {
    if (seen.has(file) || start.has(file)) return 0;
    seen.add(file);
    return staticImports(readFileSync(join(dist, file), 'utf8')).reduce((n, dep) => n + withImports(join(file, '..', dep).replace(/\\/g, '/')), size(file));
  };
  const biggest = (re) => {
    const [top] = chunks.filter((f) => re.test(f)).map((f) => `assets/${f}`).sort((a, b) => size(b) - size(a));
    return top ? withImports(top) : 0;
  };
  const startSize = [...start].reduce((a, f) => a + size(f), 0);
  // One file each, and one help language ("ar-HmQBE_fM.js"; its sector files are "ar-care-….js").
  const home = FIRST_HOME.map((name) => [name, [...start].some((f) => f.startsWith(`assets/${name}-`)) ? 0 : biggest(new RegExp(`^${name}-[\\w-]{8}\\.js$`))]);
  home.push(['help language', biggest(/^[a-z]{2,3}-[\w-]{8}\.js$/)]);
  let all = 0;
  let audio = 0;
  let tips = 0;
  let web = 0;
  const files = [];
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) visit(path);
      else if (name.endsWith('.mp3')) audio += statSync(path).size;
      else {
        const n = /\.(png|webp|ico|woff2?|mp3)$/.test(name) ? statSync(path).size : gz(readFileSync(path));
        const file = relative(dist, path).replace(/\\/g, '/');
        if (isTipPage(file)) tips += n;
        else if (isWebPicture(file)) web += n;
        else {
          all += n;
          files.push([file, n]);
        }
      }
    }
  };
  visit(dist);
  return {
    entry,
    startFiles: [...start].sort(),
    sizes: { 'start file': size(entry), start: startSize, 'first home': startSize + home.reduce((a, [, n]) => a + n, 0), dist: all, 'tip pages': tips, 'web pictures': web },
    home,
    audio,
    largest: files.sort((a, b) => b[1] - a[1]).slice(0, 12),
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const args = process.argv.slice(2);
  const dist = args.find((a) => !a.startsWith('--')) ?? 'dist';
  const r = measure(dist);
  if (args.includes('--json')) {
    console.log(JSON.stringify(r, null, 1));
  } else {
    console.log(`Start file: ${r.entry}`);
    console.log(`Start (${r.startFiles.length} files): ${r.startFiles.join(', ')}`);
    for (const [k, n] of Object.entries(r.sizes)) console.log(`  ${k.padEnd(10)} ${kb(n).padStart(8)} kB gz   (limit ${LIMITS[k]} kB)`);
    console.log(`  first home = start + ${r.home.map(([k, n]) => `${k} ${kb(n)}`).join(' + ')}`);
    console.log(`  recorded sound (*.mp3, no limit) ${(r.audio / 1024 / 1024).toFixed(1)} MB`);
    console.log('Largest files (kB gz):');
    for (const [f, n] of r.largest) console.log(`  ${kb(n).padStart(8)}  ${f}`);
  }
  const over = Object.entries(r.sizes).filter(([k, n]) => n / 1024 > LIMITS[k]);
  for (const [k, n] of over) console.error(`::error title=Bundelgrootte::${k} is ${kb(n)} kB gz, meer dan de grens van ${LIMITS[k]} kB (scripts/bundle-size.mjs).`);
  process.exit(over.length ? 1 : 0);
}
