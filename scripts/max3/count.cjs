#!/usr/bin/env node
/**
 * Vloertaal "max 3 choices per screen" counter.
 *
 * Opens each named state in Chromium, counts the visible, enabled, tappable elements (in view or
 * reachable by scrolling), leaves out the fixed chrome (the bottom nav, the lesson ✕, the back
 * arrow `.chrome-back`, the "Melden" flag `.lesson-report` and its switch `.about-tester`, the coach's
 * "NL" button in the lesson's header `.lesson-nl` (the Dutch under every text, for who reads along; the
 * owner, 14 December 2026: a header tool like the ✕ and the flag, not a choice), and the small
 * way out "Ik kan nu niet luisteren" `.skip-sound`, owner's choice 31 October 2026, and its twin in the test
 * "Wat ken je al?", "Ik weet het niet" `.toets-idk`, stap 3, and the small links under the first page
 * `.onb-pro-links a`: the privacy statement, 24 December 2026, and the row on the home that folds out the
 * titles of the other lessons, `.rb-more`, the owner's choice of the same day) and speaker/play buttons, and
 * prints screen -> count -> elements with PASS/FAIL against the limit.
 *
 * A state FAILS when
 *  - more than --limit things can be tapped (list states: see below);
 *  - one item has more than one Dutch speaker (speakerDupes). The help-language read-aloud
 *    (`.help-say`) is counted on its own (helpSpeakers), never as a Dutch speaker, and at most
 *    one per item too (helpSpeakerDupes: a situation's answer card has one beside it);
 *  - a tappable is invisible (opacity 0 on it or an ancestor) or a React click handler sits on an
 *    element without a pointer cursor (a hidden or unmarked tap target);
 *  - an `expect` selector of the state is not on screen (the flow ended somewhere else).
 * A list state ({ list: true }, the named exception) is checked, not waved through: it needs a
 * list (ul / ol / .lang-grid / .set-rows, or the colours of "Welke kleur wil je?": a group of cards
 * with a swatch) whose rows are one kind, with at most one tap per row
 * and no extra per-row buttons; outside its lists at most --limit things to tap (the back arrow is
 * chrome). A sentence built with all its tiles at once (stap 3, `ul.tile-all`) is such a list:
 * each tile is one row (one tap: the word; its speaker is not counted, as everywhere), a placed
 * tile leaves an empty row without a tap; outside it at most --limit.
 *
 * Usage:
 *   node count.cjs                       # every state, one configuration
 *   node count.cjs route:mid lesson:*    # some states (a trailing * is a prefix match)
 *   node count.cjs --matrix              # the matrix: pl at 390x844 light, ar at 360x640 dark,
 *                                        # nl (the work-rules track) at 360x640 light
 *   node count.cjs --list                # list state names
 *   node count.cjs 'url:/?shot=meaning&lang=pl'   # any ad-hoc URL
 * Options:
 *   --base http://localhost:5173   dev server (start it with `npx vite`)
 *   --lang pl                      help language for the shot states and the flows (default pl)
 *   --viewport 390x844             phone size (default 390x844)
 *   --theme light|dark             the phone's colour scheme (default light)
 *   --matrix [cfg,cfg]             several configurations, each lang@WxH[:dark]; default
 *                                  "pl@390x844,ar@360x640:dark,nl@360x640". The nl configuration
 *                                  is the work-rules track: its own states (defineRuleStates)
 *   --limit 3                      the bar
 *   --out DIR                      write DIR[/<config>]/<state>.png and .json, and audit.json
 *   --no-shots                     skip screenshots
 *   --json                         print the result as JSON instead of the table
 *   --fail-exit                    exit code 1 when any state fails (for CI)
 *   --counter FILE                 another in-page counter in the format of v8/mycount.js (the
 *                                  tester's independent counter; see v8/count-mine.cjs)
 * Needs playwright at /opt/node22/lib/node_modules (or NODE_PATH) and its chromium.
 */
const path = require('path');
const fs = require('fs');
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/node22/lib/node_modules/playwright'); }

/* ------------------------------------------------------------------ options */
const argv = process.argv.slice(2);
const opt = (name, def) => { const i = argv.indexOf(name); if (i < 0) return def; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const flag = (name) => { const i = argv.indexOf(name); if (i < 0) return false; argv.splice(i, 1); return true; };
const optOrFlag = (name, def) => { const i = argv.indexOf(name); if (i < 0) return null; const v = argv[i + 1]; if (v && !v.startsWith('-') && /@/.test(v)) { argv.splice(i, 2); return v; } argv.splice(i, 1); return def; };
const BASE = opt('--base', 'http://localhost:5173');
const ONE = { lang: opt('--lang', 'pl'), vp: opt('--viewport', '390x844'), theme: opt('--theme', 'light') };
const MATRIX = optOrFlag('--matrix', 'pl@390x844,ar@360x640:dark,nl@360x640');
const LIMIT = Number(opt('--limit', 3));
const OUT = opt('--out', null);
const NO_SHOTS = flag('--no-shots');
const AS_JSON = flag('--json');
const FAIL_EXIT = flag('--fail-exit');
const LIST = flag('--list');
const COUNTER = opt('--counter', null);
const COUNTER_SRC = COUNTER ? fs.readFileSync(path.resolve(COUNTER), 'utf8') : null;
const parseCfg = (s) => { const m = /^(\w+)@(\d+x\d+)(?::(dark|light))?$/.exec(s.trim()); if (!m) throw new Error(`bad --matrix entry: ${s}`); return { lang: m[1], vp: m[2], theme: m[3] ?? 'light' }; };
const CONFIGS = MATRIX ? MATRIX.split(',').map(parseCfg) : [ONE];
const cfgName = (c) => `${c.lang}@${c.vp}${c.theme === 'dark' ? ':dark' : ''}`;

/* ------------------------------------------------------------------ helpers used in steps */
const settle = (page, ms = 700) => page.waitForTimeout(ms);
/** Click the n-th (0-based) visible element matching `sel`. */
async function tap(page, sel, n = 0) {
  const loc = page.locator(sel).filter({ visible: true }).nth(n);
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  await loc.click({ timeout: 4000 });
  await settle(page, 350);
}
/** Click the visible element matching `sel` whose text contains `text`. */
async function tapText(page, sel, text) {
  const loc = page.locator(sel).filter({ visible: true, hasText: text }).first();
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  await loc.click({ timeout: 4000 });
  await settle(page, 350);
}
const go = (page) => tap(page, '.player-foot .btn-go:not([disabled])');
const navTab = (page, i) => tap(page, '.bottom-nav .nav-tab', i);
/** Build word by word: for each place tap the offered word that is next in the sentence (read
 *  from the speaker's "Play: ..." label). `wrongFirst`: wrong taps on the first place before. */
async function buildRight(page, wrongFirst = 0) {
  // The sentence (its speaker is held back until a wrong tap, so read it from the exercise).
  const label = await page.locator('.build-steps[data-nl]').first().getAttribute('data-nl');
  const words = label.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
  // Wrong taps on DIFFERENT tiles (the same wrong tile again counts once, src/components/Exercises.tsx):
  // as many as a step has, the rest on the next word.
  let left = wrongFirst;
  for (const [k, w] of words.entries()) {
    const tiles = page.locator('.tile-steps .tile-with-say:not([disabled])');
    const n = await tiles.count();
    const texts = [];
    // Without soft hyphens (long compounds, src/lib/dutch.ts breakable).
    for (let i = 0; i < n; i++) texts.push((await tiles.nth(i).innerText()).replace(/[.,!?\u00ad]/g, '').trim());
    if (left > 0) {
      const wrong = texts.map((t, j) => (t.toLowerCase() !== w.toLowerCase() ? j : -1)).filter((j) => j >= 0);
      const take = Math.min(left, wrong.length);
      for (let x = 0; x < take; x++) { await tiles.nth(wrong.at(x)).click(); await settle(page, 300); }
      left -= take;
    }
    // The first word's tiles are written small (src/lib/exercises.ts tileLabel): "draag" for "Draag".
    const i = texts.findIndex((t) => t === w || (k === 0 && t.toLowerCase() === w.toLowerCase()));
    // Longer than the tiles' settling time (useSettledTiles, 250 ms), else the next tap is dropped.
    if (i >= 0) { await tiles.nth(i).click(); await settle(page, 300); }
  }
  await settle(page, 300);
}
/** Guided match: for the word that is on, try the meaning cards until it matches (stop after `pairs`). */
async function matchPairs(page, pairs = 99) {
  let made = 0;
  for (let guard = 0; guard < 20 && made < pairs; guard++) {
    const before = await page.locator('.match-en[disabled]').count();
    const cards = page.locator('.match-en:not([disabled])');
    const k = await cards.count();
    if (!k) break;
    for (let j = 0; j < k; j++) {
      await page.locator('.match-en:not([disabled])').nth(j).click(); await settle(page, 600);
      if ((await page.locator('.match-en[disabled]').count()) > before) { made++; break; }
    }
  }
  await settle(page, 500);
}
/** Dictation with letter tiles: tap the right tile for each place (the shot word is "de helm"). */
async function spellRight(page, word = 'de helm') {
  const parts = word.startsWith('de ') ? ['de', ...word.slice(3)] : [...word];
  for (const ch of parts) {
    const tiles = page.locator('.letter-steps .letter-tile:not([disabled])');
    const n = await tiles.count();
    for (let i = 0; i < n; i++) {
      const t = (await tiles.nth(i).innerText()).trim();
      if (t === ch) { await tiles.nth(i).click(); await settle(page, 120); break; }
    }
  }
  await settle(page, 300);
}

/** Settings › "Bewaar je voortgang" › "Zet terug" with a backup file of these lesson ids (or `bytes`
 *  of filler: a file too big to be one). */
async function putBack(page, lessons, bytes = 0) {
  const completed = Object.fromEntries(lessons.map((id) => [id, { best: 1, times: 1 }]));
  const text = bytes ? 'x'.repeat(bytes) : JSON.stringify({ app: 'vloertaal', version: 1, progress: { completed } });
  await page.setInputFiles('.waybill input[type=file]', { name: 'vloertaal-voortgang.json', mimeType: 'application/json', buffer: Buffer.from(text) });
  await settle(page, 400);
}
/** A daily reminder already in the calendar (Settings › reminder then offers another time or Stop). */
async function withReminder(page, time = '18:00') {
  await page.evaluate((t) => localStorage.setItem('vloertaal:reminder-time', t), time);
  await page.reload(); await settle(page, 900);
}

const NATIVE = { ar: 'العربية', ti: 'ትግርኛ', fa: 'فارسی', prs: 'دری', uk: 'Українська', tr: 'Türkçe', pl: 'Polski', ro: 'Română', bg: 'Български' };
const GENDERED = ['ar', 'ti', 'uk', 'pl', 'ro', 'bg'];

/* ------------------------------------------------------------------ states */
/**
 * Every state for one help language. Options per state:
 *   list: true      the named list exception (checked: see the head of this file)
 *   expect: 'sel'   must be visible at the end (else FAIL: the flow went somewhere else)
 */
function defineStates(LANG) {
  if (LANG === 'nl') return defineRuleStates();
  const shot = (q, lang = LANG) => `/?shot=${q}${lang && !/[?&]lang=/.test(q) ? `&lang=${lang}` : ''}`;
  const S = [];
  const add = (name, url, steps, extra = {}) => S.push({ name, url, steps, ...extra });
  const gendered = GENDERED.includes(LANG);

  // Onboarding (shots), one question per page: language -> gender (gendered languages) -> password
  // -> sector (2 steps: a list of the kinds of work and "Weet ik nog niet", the list exception; then
  // the three sectors of a group). The password page: the field, Unlock and "Try one lesson first".
  add('onb:language', shot('language', null), null, { list: true }); // no guess from the phone: the list
  add('onb:language-guess', shot(`language&guess=${LANG}`, null)); // "Polski?" [Yes] [Other language]
  add('onb:language-list', shot(`language&guess=${LANG}&list=1`, null), null, { list: true, expect: '.chrome-back' }); // the list, with Back
  // A phone set to Dutch: the list at once, "Ik spreek al (een beetje) Nederlands" at the bottom as on
  // every phone (the owner, 10 December 2026). Only the link ?taal=nl puts it on top.
  add('onb:language-nl', shot('language&nl=1', null), null, { list: true, expect: '.onb-nl-dock:not(.onb-nl-top) .lang-btn-nl' });
  add('onb:language-nl-top', shot('language&top=1', null), null, { list: true, expect: '.onb-nl-top .lang-btn-nl' });
  add('onb:gate', shot('gate'));
  add('onb:gate-typed', shot('gate'), async (p) => { await p.fill('.pw-input', 'abc'); await settle(p, 200); });
  add('onb:gate-try', shot('gate&try=1'), async (p) => { await p.fill('.pw-input', 'abc'); await settle(p, 200); }, { expect: '.gate-try' });
  add('onb:gate-again', shot('gate&again=1&greet=1'), null, { expect: '.pw-ok' });
  add('onb:gender-greet', shot('gender&greet=1'), null, { expect: '.onb-greet' });
  add('onb:gender', shot('gender'));
  add('onb:gender-picked', shot('gender&gender=f'));
  add('onb:sector', shot('sector'), null, { list: true, expect: '.sector-groups' });
  add('onb:sector-build', shot('sector&group=build'), null, { expect: '.chrome-back' });
  add('onb:sector-make', shot('sector&group=make'), null, { expect: '.chrome-back' });
  add('onb:sector-care', shot('sector&group=care'), null, { expect: '.chrome-back' });
  add('onb:sector-shop', shot('sector&group=shop'), null, { expect: '.chrome-back' });
  add('onb:sector-outdoor', shot('sector&group=outdoor'), null, { expect: '.chrome-back' });
  add('onb:sector-service', shot('sector&group=service'), null, { expect: '.chrome-back' });
  // "In welk land werk je?" right after the sector: two cards (the back arrow in the first run).
  add('onb:country', shot('country'), null, { expect: '.country-screen .chrome-back' });
  add('onb:country-old', shot('country&old=1'), null, { expect: '.country-screen' });
  // ... and the real first-run flow from a clean device (the test browser is Dutch: no guess)
  const firstRun = (extra) => async (p) => {
    await p.evaluate(([x, lang]) => { localStorage.setItem('vloertaal.access', 'full'); localStorage.setItem('vloertaal:v1', JSON.stringify({ onboarded: true, helpLang: lang, ...x })); }, [extra, LANG]);
    await p.reload(); await settle(p, 900);
  };
  // The real first page is the language (since 1 November 2026); "Ik spreek al (een beetje) Nederlands" is the
  // last card of the list (since 2 November 2026; before, a page "Wat wil je leren?" followed).
  // The test browser is Dutch: the real first page is the list, "Ik spreek al (een beetje) Nederlands" at
  // the bottom (since 10 December 2026); the link ?taal=nl puts it on top.
  const toLangs = async () => {};
  const pickLang = async (p, name) => { await toLangs(p); await tapText(p, 'button', name); await settle(p); };
  add('flow:language-nl', '/', null, { list: true, expect: '.onb-nl-dock:not(.onb-nl-top) .lang-btn-nl' });
  add('flow:language-nl-top', '/?taal=nl', null, { list: true, expect: '.onb-nl-top .lang-btn-nl' });
  add('flow:language', '/', toLangs, { list: true });
  add('flow:lang-list', '/', async (p) => { await toLangs(p); if (await p.$('.lang-guess')) { await tap(p, '.lang-guess .max3-card', 1); await settle(p); } }, { list: true, expect: '.onb-lang-list .lang-btn-nl' });
  // "Is your language missing?" (since 2 November 2026): a field and Send, then thanks and back.
  add('flow:missing-lang', '/', async (p) => { await toLangs(p); await tap(p, '.lang-btn-missing'); await settle(p); }, { expect: '.missing-input' });
  add('flow:missing-lang-back', '/', async (p) => { await toLangs(p); await tap(p, '.lang-btn-missing'); await settle(p); await p.goBack(); await settle(p); }, { list: true, expect: '.onb-lang-list' });
  // The language picked: "Woman or man?" first for a help language with gender, then the sector.
  // Open to all since 28 October 2026 (src/lib/access.ts OPEN_TO_ALL): no password page in the
  // first run any more (the page itself is still checked with ?shot=gate, onb:gate*).
  const toGate = async (p) => { await pickLang(p, NATIVE[LANG] ?? 'Polski'); if (gendered) { await tap(p, '.gender-btn', 1); await settle(p); } };
  add('flow:gate', '/', toGate, { list: true, expect: '.sector-groups' });
  add('flow:gate-tr', '/', async (p) => { await pickLang(p, 'Türkçe'); }, { list: true, expect: '.sector-groups' });
  // The sector page's back arrow and the phone's Back go one page back (gender or the language list).
  add('flow:gate-back', '/', async (p) => { await toGate(p); await tap(p, '.chrome-back'); await settle(p); }, gendered ? { expect: '.gender-screen' } : { list: true, expect: '.onb-lang-list' });
  add('flow:gate-phone-back', '/', async (p) => { await toGate(p); await p.goBack(); await settle(p); }, gendered ? { expect: '.gender-screen' } : { list: true, expect: '.onb-lang-list' });
  if (gendered) {
    // Right after the language: "Woman or man?", with the back arrow to the language.
    add('flow:gender', '/', firstRun({}), { expect: '.gender-screen .chrome-back' });
    add('flow:gender-back', '/', async (p) => { await firstRun({})(p); await tap(p, '.chrome-back'); await settle(p); }, { list: true, expect: '.onb-lang-list' });
  }
  add('flow:sector', '/', firstRun({ gender: 'm' }), { list: true, expect: '.sector-groups' });
  // Back from the sector: the page before it (no password page, OPEN_TO_ALL).
  add('flow:sector-back', '/', async (p) => { await firstRun({ gender: 'm', genderAsked: true })(p); await tap(p, '.chrome-back'); await settle(p); }, gendered ? { expect: '.gender-screen' } : { list: true, expect: '.onb-lang-list' });
  add('flow:sector-step2', '/', async (p) => { await firstRun({ gender: 'm' })(p); await tap(p, '.sector-group-row[data-group="build"]'); await settle(p); }, { expect: '.sector-step-2' });
  // Back from step 2: the list again, the focus on the row of the group that was open.
  add('flow:sector-step2-back', '/', async (p) => { await firstRun({ gender: 'm' })(p); await tap(p, '.sector-group-row[data-group="build"]'); await settle(p); await tap(p, '.chrome-back'); await settle(p); }, { list: true, expect: '.sector-groups [data-group="build"]:focus' });
  add('flow:sector-step2-phone-back', '/', async (p) => { await firstRun({ gender: 'm' })(p); await tap(p, '.sector-group-row[data-group="make"]'); await settle(p); await p.goBack(); await settle(p); }, { list: true, expect: '.sector-groups [data-group="make"]:focus' });
  // The first run: after "Weet ik nog niet" the country page, its back arrow to the sector.
  add('flow:country', '/', async (p) => { await firstRun({ gender: 'm', genderAsked: true })(p); await tap(p, '.sector-group-row[data-group="none"]'); await settle(p, 900); }, { expect: '.country-screen .chrome-back' });
  add('flow:country-back', '/', async (p) => { await firstRun({ gender: 'm', genderAsked: true })(p); await tap(p, '.sector-group-row[data-group="none"]'); await settle(p, 900); await tap(p, '.chrome-back'); await settle(p); }, { list: true, expect: '.sector-groups' });
  // Then the colour (the last first-run page): a tap shows the colour at once and the page stays;
  // Continue agrees and leads to the home (the owner's request, 2 November 2026).
  const toColour = async (p) => { await firstRun({ gender: 'm', genderAsked: true, sector: 'none' })(p); await tap(p, '.country-screen .max3-card', 0); await settle(p, 900); };
  add('flow:country-home', '/', toColour, { list: true, expect: '.colour-screen .max3-card.picked' });
  add('flow:colour-pick', '/', async (p) => { await toColour(p); await tap(p, '.colour-screen .max3-card', 1); await settle(p); }, { list: true, expect: 'html[data-theme="haven"] .colour-screen .colour-go' });
  add('flow:colour-home', '/', async (p) => { await toColour(p); await tap(p, '.colour-screen .max3-card', 3); await settle(p); await tap(p, '.colour-go'); await settle(p, 900); }, { expect: 'html[data-theme="dark"] .home3' });
  add('flow:colour-back', '/', async (p) => { await toColour(p); await tap(p, '.chrome-back'); await settle(p); }, { expect: '.country-screen' });
  // A learner from before the country question: a one-time page on opening the home (no back).
  add('flow:old-country', '/', firstRun({ gender: 'm', genderAsked: true, sector: 'none', completed: { 'l.hello': { best: 1, times: 1 } } }), { expect: '.country-screen' });
  // A learner from before the gender question: a one-time page instead of the home card (no back).
  if (gendered) add('flow:old-gender', '/', firstRun({ sector: 'none', completed: { 'l.hello': { best: 1, times: 1 } } }), { expect: '.gender-screen' });
  const realHome = async (p, extra = {}) => {
    // "Wat ken je al?" passed over today (its line would take one of the three), unless a state
    // asks for it (extra.toets: undefined, the flow:toets-* states). The colour already chosen
    // (colourAsked): else a learner who has not begun gets that first-run page first.
    await p.evaluate(([x, lang]) => {
      const d = new Date(); const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      localStorage.setItem('vloertaal.access', 'full');
      localStorage.setItem('vloertaal:v1', JSON.stringify({ onboarded: true, helpLang: lang, gender: 'm', sector: 'none', country: 'nl', colourAsked: true, completed: {}, toets: { v: 1, skipped: today, start: today, unitsAt: 0 }, ...x }));
    }, [extra, LANG]);
    await p.reload(); await settle(p, 900);
  };
  add('flow:home-new', '/', (p) => realHome(p), { expect: '.home3' });
  add('flow:home-quiet', '/', (p) => realHome(p, { quiet: true }), { expect: '.sound-off-mark' });
  // "Bewaar je voortgang" (src/components/BackupNudge.tsx): 3 lessons done on a phone whose browser
  // said no to keeping the storage: a line under the next lesson; it opens the card on its own page
  // ([Bewaar nu] [Later], the back arrow); Later closes it; Bewaar nu opens Settings › Bewaar je voortgang (with a share sheet).
  const atRisk = async (p) => {
    await p.evaluate(() => localStorage.setItem('vloertaal:persist', 'denied'));
    await realHome(p, { completed: { 'l.hello': { best: 1, times: 1 }, 'l.people': { best: 1, times: 1 }, 'l.understand': { best: 1, times: 1 } } });
  };
  const toBewaar = async (p) => { await atRisk(p); await tap(p, '.offer-line-nudge'); await settle(p); };
  add('flow:bewaar-home', '/', atRisk, { expect: '.home3 .rb-current ~ .offer-line-nudge' });
  add('flow:bewaar-page', '/', toBewaar, { expect: '.offer-page .bewaar-card .bewaar-go' });
  // Stap 3: "Wil je ook de werkregels leren?" (src/components/BridgeOffer.tsx), most of the course done.
  add('home:bridge', shot('bridge'), null, { expect: '.home3 .rb-current ~ .offer-line-bridge' });
  add('home:bridge-page', shot('bridge&state=page'), null, { expect: '.offer-page .bridge-card .bridge-go' });
  add('home:bridge-later', shot('bridge&state=page'), async (p) => { await tap(p, '.bridge-later'); await settle(p); }, { expect: '.home3:not(:has(.offer-line))' });
  add('flow:bewaar-later', '/', async (p) => { await toBewaar(p); await tap(p, '.bewaar-later'); await settle(p); }, { expect: '.home3 .bay-now' });
  add('flow:bewaar-go', '/', async (p) => {
    await toBewaar(p);
    await p.evaluate(() => { navigator.share = () => Promise.resolve(); navigator.canShare = () => true; });
    await tap(p, '.bewaar-go'); await settle(p);
  }, { expect: '.waybill .keep-hint-share' });
  const startFirstLesson = async (p) => { await realHome(p); await tap(p, '.bay-start, .route-start, .start-btn, button.btn-primary', 0); await settle(p, 900); };
  const stopHalfway = async (p) => {
    await startFirstLesson(p);
    for (let i = 0; i < 3; i++) { await go(p).catch(() => {}); await settle(p, 500); }
    await tap(p, '.player-top .lesson-close'); await tap(p, '.sheet-stop'); await settle(p, 900);
  };
  add('flow:lesson-first', '/', startFirstLesson);
  add('flow:quit-dialog', '/', async (p) => { await startFirstLesson(p); await tap(p, '.player-top .lesson-close'); }, { expect: '.pause-sheet .sheet-sound' });
  // A lesson stopped halfway: [Continue] [Start again] [Other topic].
  add('flow:home-resume', '/', stopHalfway, { expect: '.bay-restart' });
  add('flow:home-restart', '/', async (p) => { await stopHalfway(p); await tap(p, '.bay-restart'); await settle(p, 900); }, { expect: '.player-top .lesson-close' });
  // The pause sheet of a lesson picked up again: still [Keep going] [Without sound] [Stop].
  add('flow:pause-resumed', '/', async (p) => {
    await stopHalfway(p);
    await tap(p, '.bay-card', 0); await settle(p, 900);
    await tap(p, '.player-top .lesson-close');
  }, { expect: '.pause-sheet .sheet-sound' });
  // The pause sheet with the sound off: the same [Without sound], now pressed (with a check).
  add('flow:pause-sound-off', '/', async (p) => {
    await startFirstLesson(p);
    await tap(p, '.player-top .lesson-close'); await tap(p, '.pause-sheet .sheet-sound'); await settle(p, 500);
    await tap(p, '.player-top .lesson-close');
  }, { expect: '.pause-sheet .sheet-sound.picked[aria-pressed="true"]' });
  // Stopped halfway with words due as well: [Herhaal vandaag] [Continue] [Other topic]; "Start
  // again" is then on the topic page (Other topic > the topic), next to the pocket card.
  const dueHome = (p) => realHome(p, { completed: { 'l.hello': { best: 1, times: 1 } }, cards: { 'w.hallo': { box: 1, due: '2000-01-01' }, 'w.ja': { box: 1, due: '2000-01-01' } } });
  const stopHalfwayDue = async (p) => {
    await dueHome(p); await tap(p, '.bay-card .bay-start', 0); await settle(p, 900);
    for (let i = 0; i < 3; i++) { await go(p).catch(() => {}); await settle(p, 500); }
    await tap(p, '.player-top .lesson-close'); await tap(p, '.sheet-stop'); await settle(p, 900);
  };
  add('flow:home-resume-daily', '/', stopHalfwayDue, { expect: '.home3 .daily-due ~ .rb-current .bay-saved' });
  // "Eerst herhalen" (src/lib/pace.ts reviewFirst): today's review done and 20 words still due:
  // [Extra ronde] (yellow) [1.4] (second, not locked) [Ander onderwerp]; either one starts.
  const WORDS20 = ['w.hallo', 'w.goedemorgen', 'w.dankjewel', 'w.ja', 'w.nee', 'w.totmorgen', 'w.collega', 'w.baas', 'w.leidinggevende', 'w.werk', 'w.naam', 'w.nieuw', 'w.ingang', 'w.receptie', 'w.kantine', 'w.kleedkamer', 'w.buddy', 'w.vinden', 'w.begrijpniet', 'w.nogeenkeer'];
  const extraHome = async (p) => {
    const d = new Date(); const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    await realHome(p, { reviewDay: today, completed: { 'l.hello': { best: 1, times: 1 }, 'l.people': { best: 1, times: 1 }, 'l.arrive': { best: 1, times: 1 } }, cards: Object.fromEntries(WORDS20.map((id) => [id, { box: 1, due: '2000-01-01' }])) });
  };
  add('flow:home-extra-first', '/', extraHome, { expect: '.home3 .daily-lead ~ .rb-second .bay-now' });
  add('flow:home-extra-first-round', '/', async (p) => { await extraHome(p); await tap(p, '.daily-lead'); await settle(p, 900); }, { expect: '.player-top .lesson-close' });
  add('flow:home-extra-first-lesson', '/', async (p) => { await extraHome(p); await tap(p, '.rb-second .bay-now .bay-card'); await settle(p, 900); }, { expect: '.player-top .lesson-close' });
  add('flow:topic-restart', '/', async (p) => { await stopHalfwayDue(p); await tap(p, '.rb-other'); await settle(p); await tap(p, '.topic-row', 0); await settle(p); }, { list: true, expect: '.topic-tools .bay-restart' });
  add('flow:topic-restart-go', '/', async (p) => { await stopHalfwayDue(p); await tap(p, '.rb-other'); await settle(p); await tap(p, '.topic-row', 0); await settle(p); await tap(p, '.topic-tools .bay-restart'); await settle(p, 900); }, { expect: '.player-top .lesson-close' });
  // The Hulp tab: the phrases, then "Wie kan helpen" (a list of numbers to call, as in Werkregels).
  add('flow:help-tab', '/', async (p) => { await realHome(p); await navTab(p, 1); await settle(p); }, { list: true });
  // The language track in Belgium (docs/taal-belgie.md): the line "Dit gaat over Nederland. In
  // België is het anders." on the path, "Meedoen in België", its tip, All topics ("Leven in
  // België") and the Hulp tab with the Belgian places. `?be=1`: on in development either way.
  // The Belgian course is live (BE_TAAL_LIVE, 31 October 2026): every topic has its Belgian version,
  // so the line "Dit gaat over Nederland" shows only with that course switched off.
  add('be:home', '/?be=1', (p) => realHome(p, { country: 'be' }), { expect: '.home3' });
  add('be:society', '/?be=1', (p) => realHome(p, { country: 'be', currentUnit: 'be.u.society' }), { expect: '.home3' });
  add('be:society-topic', '/?be=1', async (p) => { await realHome(p, { country: 'be', currentUnit: 'be.u.society' }); await tap(p, '.rb-other'); await settle(p); await tapText(p, '.topic-row', 'Belgi'); await settle(p); }, { list: true, expect: '.topic-lessons' });
  add('be:all-topics', '/?be=1', async (p) => { await realHome(p, { country: 'be' }); await tap(p, '.rb-other'); await settle(p); }, { list: true });
  add('be:help-tab', '/?be=1', async (p) => { await realHome(p, { country: 'be' }); await navTab(p, 1); await settle(p); }, { list: true, expect: '.work-contacts' });
  add('be:lesson-first', '/?be=1', async (p) => { await realHome(p, { country: 'be' }); await tap(p, '.bay-start, .route-start, .start-btn, button.btn-primary', 0); await settle(p, 900); }, { expect: '.player' });
  add('flow:settings-tab', '/', async (p) => { await realHome(p); await navTab(p, 2); await settle(p); }, { expect: '.max3-menu' });
  // Over: the toggle and the mail link, then a list of two rows (begeleiders, "Wat is er nieuw?").
  add('flow:about-tab', '/', async (p) => { await realHome(p); await navTab(p, 3); await settle(p); }, { list: true, expect: '.about-links' });
  add('flow:news', '/', async (p) => { await realHome(p); await navTab(p, 3); await settle(p); await tap(p, '.news-link'); await settle(p); }, { expect: '.news .chrome-back' });
  add('flow:news-back', '/', async (p) => { await realHome(p); await navTab(p, 3); await settle(p); await tap(p, '.news-link'); await settle(p); await tap(p, '.chrome-back'); await settle(p); }, { list: true, expect: '.about-links' });
  add('flow:coaches', '/', async (p) => { await realHome(p); await navTab(p, 3); await settle(p); await tap(p, '.coach-link'); await settle(p); }, { list: true });
  add('flow:settings-me', '/', async (p) => { await realHome(p); await navTab(p, 2); await settle(p); await tap(p, '.set-row', 0); await settle(p); }, { list: true });
  add('flow:settings-sector', '/', async (p) => {
    await realHome(p); await navTab(p, 2); await settle(p); await tap(p, '.set-row', 0); await settle(p);
    await tapText(p, '.set-row', 'In welke sector werk je'); await settle(p); await tap(p, '.sector-group-row[data-group="make"]'); await settle(p);
  }, { expect: '.sector-step-2' });
  // The bottom bar from deep pages: Route always lands on the home, Settings on the Settings menu,
  // and the phone's Back from a tab goes home.
  const deepTopic = async (p) => { await realHome(p); await tap(p, '.rb-other'); await settle(p); await tap(p, '.topic-row', 0); await settle(p); };
  const deepSetting = async (p) => { await realHome(p); await navTab(p, 2); await settle(p); await tap(p, '.set-row', 1); await settle(p); await tap(p, '.set-row', 0); await settle(p); };
  add('flow:route-tab-from-topic', '/', async (p) => { await deepTopic(p); await navTab(p, 0); await settle(p); }, { expect: '.home3' });
  add('flow:route-tab-from-setting', '/', async (p) => { await deepSetting(p); await navTab(p, 0); await settle(p); }, { expect: '.home3' });
  add('flow:settings-tab-from-setting', '/', async (p) => { await deepSetting(p); await navTab(p, 2); await settle(p); }, { expect: '.max3-menu' });
  add('flow:settings-tab-from-topic', '/', async (p) => { await deepTopic(p); await navTab(p, 2); await settle(p); }, { expect: '.max3-menu' });
  add('flow:tab-then-phone-back', '/', async (p) => { await deepTopic(p); await navTab(p, 2); await settle(p); await p.goBack(); await settle(p); }, { expect: '.home3' });

  // Home / route
  for (const st of ['new', 'mid', 'finished', 'shelf', 'pick', 'coach', 'done']) add(`route:${st}`, shot(`route&state=${st}`));
  // "Het verhaal" (src/components/Verhaal.tsx): the cover, a line, the question, the end.
  add('story:cover', shot('story&n=3'), null, { expect: '.story-go' });
  add('story:line', shot('story&n=3&at=1'), null, { expect: '.story-nl' });
  add('story:question', shot('story&n=3&at=3'), null, { expect: '.story-choices' });
  add('story:answered', shot('story&n=3&at=3&pick=1'), null, { expect: '.story-go' });
  add('story:end', shot('story&n=3&at=end'), null, { expect: '.story-end' });
  add('daily:rest', shot('breather'), null, { expect: '.breather-go ~ .breather-done' });
  add('route:daily-due', shot('route&state=mid&daily=due'));
  // Today's review done, a few words left: the small "Extra ronde" button, the lesson yellow.
  add('route:extra-few', shot('route&state=mid&daily=few'), null, { expect: '.daily-done .daily-extra' });
  // "Eerst herhalen" (src/lib/pace.ts reviewFirst): more than 15 words left after today's review:
  // "Extra ronde" is the first, yellow card, the lesson the second (a calm card, Start still there).
  add('route:extra-first', shot('route&state=mid&daily=extra'), null, { expect: '.daily-lead ~ .rb-second .bay-now .bay-start' });
  add('route:extra-first-finished', shot('route&state=finished&daily=extra'), null, { expect: '.daily-lead ~ .rb-choose' });
  // A lesson stopped halfway as well: [Extra ronde] [Continue] [Other topic] ("Start again" on the topic page).
  add('route:extra-first-resume', shot('path&resume=1&daily=extra'), null, { expect: '.daily-lead ~ .rb-second .bay-saved' });
  // A finished topic with words due: the recommended topic, Herhaal vandaag, Other topic.
  add('route:finished-daily', shot('route&state=finished&daily=due'), null, { expect: '.daily-due' });
  add('route:preview-finished-daily', shot('route&state=finished&daily=due&access=preview'), null, { expect: '.daily-due' });
  add('route:quiet', shot('route&state=mid&quiet=1'), null, { expect: '.sound-off-mark' });
  if (gendered) add('route:ask-gender', shot('route&state=mid&askGender=1', LANG));
  add('route:preview', shot('route&state=mid&access=preview'));
  // The sneak preview (one lesson per theme): a new learner, and halfway (the open lessons played).
  add('route:sample-new', shot('route&state=new&access=sample'));
  add('route:sample', shot('route&state=mid&access=sample'));
  add('route:all-topics', shot('all&state=mid'), null, { list: true });
  add('route:offline-saved', shot('offline&offline=saved'));
  add('route:offline-saving', shot('offline&offline=saving'));
  add('route:offline-off', shot('offline&offline=off'));
  // The resume state: [Continue] [Start again] [Other topic]. With words due as well: [Herhaal
  // vandaag] [Continue] [Other topic], and "Start again" is on the topic page.
  add('route:resume', shot('path&resume=1'), null, { expect: '.bay-restart' });
  add('route:resume-daily', shot('path&resume=1&daily=due'), null, { expect: '.daily-due ~ .rb-current .bay-saved' });
  add('route:topic-resume', shot('topic&cu=u.firstday&state=mid&resume=1'), null, { list: true, expect: '.topic-tools .bay-restart' });
  // A topic page: the topic's name in the head, at most 3 actions plus its list of lessons.
  add('route:topic', shot('topic&cu=u.firstday&state=mid'), null, { list: true });
  add('route:topic-done', shot('topic&cu=u.firstday&state=shelf'), null, { list: true });
  add('route:topic-locked', shot('topic&cu=u.pay&state=mid&access=preview'), null, { list: true });
  // "Verlof" and "Ziekte", two topics since 5 November 2026: each topic page.
  add('route:topic-leave', shot('topic&cu=u.leave&state=mid'), null, { list: true });
  add('route:topic-sick', shot('topic&cu=u.sick&state=mid'), null, { list: true });
  // "Goed communiceren" (u.communicate, 5 November 2026): its topic page.
  add('route:topic-communicate', shot('topic&cu=u.communicate&state=mid'), null, { list: true });
  // "Luister op de werkvloer" (stap 2): only with mixes in public/audio-scenes (none committed;
  // a test mp3 for the count, docs/geluidsscenes.md). Without them these states are left out, so a
  // run on a clean checkout is not red for a feature that is not there yet. The topic page with
  // its scene rows, the scene's first page, after it was played (Verder), a question and its answer.
  if (fs.existsSync(path.resolve(__dirname, '../../public/audio-scenes/scenes.json'))) {
    add('scene:topic', shot('scene&state=topic'), null, { list: true, expect: '.bay-scene' });
    add('scene:listen', shot('scene&state=listen'), null, { expect: '.scene-play' });
    add('scene:listen-played', shot('scene&state=listen'), async (p) => { await tap(p, '.scene-play'); }, { expect: '.scene-next' });
    add('scene:question', shot('scene&state=question&at=0'), null, { expect: '.scene-choices' });
    add('scene:answered', shot('scene&state=question&at=0'), async (p) => { await tap(p, '.scene-choices .choice', 0); await settle(p, 600); }, { expect: '.scene-why' });
  }
  // "Hoe zeg je het?", a mouth per sound (src/components/KlankScreens.tsx, as under Hulp; dev page
  // src/dev/KlankShot.tsx): the overview (one row per sound, a list), each card (the sound, its
  // word's speaker, the speed slider and the word slider; "Langzaam" became the speed slider on
  // 4 November 2026), a card after a tap on the sound, and ui on the calm screen (no motion).
  add('klank:overview', shot('klanken'), null, { list: true, expect: '.klank-list .klank-row' });
  for (const k of ['a', 'aa', 'e', 'ee', 'i', 'ie', 'o', 'oo', 'u', 'uu', 'oe', 'eu', 'ui', 'ij', 'ou']) add(`klank:${k}`, shot(`klank&k=${k}`), null, { expect: '.klank-play' });
  // The Hulp tab with its row "Hoe zeg je het?", and that row tapped (the overview).
  add('klank:hulp', shot('words'), null, { list: true, expect: '.hub-klank' });
  add('klank:hulp-tap', shot('words'), async (p) => { await tap(p, '.hub-klank'); await settle(p, 900); }, { list: true, expect: '.klank-list .klank-row' });
  add('klank:uu-played', shot('klank&k=uu'), async (p) => { await tap(p, '.klank-play'); await settle(p, 600); }, { expect: '.klank-speed' });
  add('klank:ui-calm', shot('klank&k=ui&calm=on'), null, { expect: '.klank-steps' });
  add('route:topic-sample', shot('topic&cu=u.firstday&state=new&access=sample'), null, { list: true });
  add('route:all-topics-tap', shot('all&state=mid'), async (p) => { await tap(p, '.topic-row', 0); await settle(p); }, { list: true });
  // "Volgorde": the own course in the order of the path (the choice is kept on the device).
  add('route:all-topics-order', shot('all&state=mid'), async (p) => { await tap(p, '.topics-order-btn', 1); await settle(p); }, { list: true, expect: '.topic-list-order' });

  // Lesson exercises: before, after a right tap, after a wrong tap.
  // Shot option order is fixed: dutch -> 3rd right; meaning -> 3rd; listen -> 2nd; type(pick) -> 2nd; chat -> 1st; situation -> 1st.
  const choice = '.player-body .choice';
  // A situation shows its answers after "Show the answers" (since 2 November 2026): tap it first.
  const reveal = async (p) => { if (await p.$('.situation-show')) { await tap(p, '.situation-show'); await settle(p, 500); } };
  const graded = (key, q, right, wrong, lang) => {
    add(`lesson:${key}`, shot(q, lang));
    add(`lesson:${key}:right`, shot(q, lang), async (p) => { await reveal(p); await tap(p, choice, right); await settle(p, 900); });
    add(`lesson:${key}:wrong`, shot(q, lang), async (p) => { await reveal(p); await tap(p, choice, wrong); await settle(p, 900); });
  };
  graded('meaning', 'meaning', 2, 0);
  graded('picture', 'dutch', 2, 0);
  // "Which one is …?" on text cards: after a wrong pick, that card says what its word means.
  graded('text-cards', 'dutch&text=1', 2, 0);
  graded('listen', 'listen', 1, 0);
  graded('hear-pick', 'type', 1, 0, 'ar');
  graded('chat', 'chat', 0, 1);
  graded('situation', 'situation', 0, 1);
  // "Snap je het?" in today's review (5 November 2026): heard (two answers), "Ja, oké." (three
  // meanings) right and wrong, "Kunt u dat herhalen?" (slowly again: the meanings) right and wrong.
  // The right meaning is the 1st card.
  add('lesson:snap', shot('snap'), null, { expect: '.snap-answers .snap-answer-asked' });
  const snapAnswer = async (p, which) => { await tap(p, `.snap-answer-${which}`); await settle(p, 500); };
  for (const which of ['ok', 'asked']) {
    add(`lesson:snap-${which}`, shot('snap'), async (p) => { await snapAnswer(p, which); }, { expect: '.snap-meanings .choice' });
    add(`lesson:snap-${which}:right`, shot('snap'), async (p) => { await snapAnswer(p, which); await tap(p, choice, 0); await settle(p, 900); }, { expect: '.snap-bubble .chat-line' });
    add(`lesson:snap-${which}:wrong`, shot('snap'), async (p) => { await snapAnswer(p, which); await tap(p, choice, 1); await settle(p, 900); }, { expect: '.snap-bubble .chat-line' });
  }
  add('lesson:situation:shown', shot('situation'), async (p) => { await reveal(p); }, { expect: '.situation-answers .choice' });
  // With the keyboard: the focus on the first answer.
  add('lesson:situation:shown-keys', shot('situation'), async (p) => { await p.focus('.situation-show'); await p.keyboard.press('Enter'); await settle(p, 500); }, { expect: '.situation-answers .choice:focus' });
  // A saying in a later lesson (src/content/sayings.ts): its card, and "What does he mean?".
  graded('saying-ask', 'saying-ask', 0, 1);
  // With a device voice for the help language: the situation and the tip show the help-language
  // read-aloud (.help-say, counted apart) next to at most one Dutch speaker per item.
  add('lesson:situation-voice', shot('situation'), null, { voices: true, expect: '.help-say' });
  add('lesson:tip-voice', shot('tip'), null, { voices: true, expect: '.help-say' });
  add('lesson:situation-quote-voice', shot('situation&tip=l.hello'), null, { voices: true, expect: '.situation-quote .speak-glyph' });
  // Each answer and the why after the answer can be heard in the help language too (one per item).
  add('lesson:situation-voice:shown', shot('situation'), async (p) => { await reveal(p); }, { voices: true, expect: '.situation-answers .choice-wrap .help-say' });
  add('lesson:situation-voice:wrong', shot('situation'), async (p) => { await reveal(p); await tap(p, choice, 1); await settle(p, 900); }, { voices: true, expect: '.feedback-why-row .help-say' });
  add('lesson:saying-ask-voice:right', shot('saying-ask'), async (p) => { await reveal(p); await tap(p, choice, 0); await settle(p, 900); }, { voices: true, expect: '.feedback-why-row .help-say' });
  add('lesson:word-card', shot('intro'));
  // "Zeg het hardop" under the word (src/lib/sayAloud.ts, 5 November 2026): a line, not a button.
  // Once the word has sounded; without sound ("Zeg het zachtjes, of in je hoofd.") at once; and
  // on a moving picture, with its dots after the movement.
  add('lesson:word-card-say', shot('intro'), async (p) => { await p.waitForSelector('.say-aloud:not(.is-waiting)', { timeout: 12000 }); }, { expect: '.intro-card ~ .say-aloud:not(.is-waiting)' });
  add('lesson:word-card-say-quiet', shot('intro&quiet=1'), null, { expect: '.intro-card ~ .say-aloud:not(.is-waiting)' });
  add('lesson:word-card-say-moving', shot('intro&word=w.glad'), async (p) => { await p.waitForSelector('.say-aloud:not(.is-waiting)', { timeout: 12000 }); }, { expect: '.intro-card .mv-from ~ *, .intro-card ~ .say-aloud:not(.is-waiting)' });
  // Moving word pictures (the trial of 5 November 2026, docs/tekenstijl.md "Beweging"): their intro
  // cards; the speaker plays the movement again, so there is no button of its own. The second
  // round (the owner's "go on", 5 November 2026) follows the trial's nine, then the last round.
  for (const id of [
    'glad', 'tillen', 'ontruimen', 'inchecken', 'uitchecken', 'bijna', 'langzaam', 'snel', 'telaat',
    'vallen', 'bukken', 'inklokken', 'uitklokken', 'inloggen', 'uitloggen', 'ruilen', 'versturen', 'doorgeven', 'sorteren', 'ophalen',
    'uitzetten', 'automatisch', 'verbeteren', 'lek', 'mengen', 'eerst', 'daarna', 'voordoen', 'verlengen', 'tellen', 'herhalen',
    'opruimen', 'afruimen', 'inpakken', 'afpakken', 'kiezen', 'beter', 'duren', 'verhuizen', 'vergrendelen',
  ]) {
    add(`lesson:word-card-moving-${id}`, shot(`intro&word=w.${id}`), null, { expect: '.intro-card [class^="mv-"]' });
  }
  // Tester mode: the "Iets melden" flag in the header (chrome, like the ✕).
  add('lesson:report', shot('meaning&report=1'), null, { expect: '.player-top .lesson-report' });
  add('lesson:tip', shot('tip'));
  // The tip's second page: "Zeg het zo" on its own (31 October 2026).
  add('lesson:tip-say', shot('tip&part=say'));
  add('lesson:saying', shot('saying'));
  add('lesson:saying-long', shot('saying&saying=l.measures'));
  add('lesson:word-card-saying', shot('intro&word=w.blad'));
  // Klanken (src/content/sounds.ts): the picture choice and "What do you hear?" offer the word's pair
  // (two places on since 4 November 2026: the lesson starts with its two sound cards).
  add('lesson:sounds-pick', shot('lesson&lesson=l.shortlong&at=10'));
  add('lesson:sounds-listen', shot('lesson&lesson=l.shortlong&at=12'));
  // "Hoe zeg je het?" at the start of a Klanken lesson (lib/exercises.ts klankStepsFor): the cards of
  // a and aa, of uu and oe, one after a tap on the sound, and the first word card after them.
  add('lesson:sounds-klank-a', shot('lesson&lesson=l.shortlong&at=0'), null, { expect: '.klank-step .klank-play' });
  add('lesson:sounds-klank-aa', shot('lesson&lesson=l.shortlong&at=1'), null, { expect: '.klank-step .klank-play' });
  add('lesson:sounds-klank-uu', shot('lesson&lesson=l.roundsounds&at=0'), null, { expect: '.klank-step .klank-play' });
  add('lesson:sounds-klank-oe', shot('lesson&lesson=l.roundsounds&at=1'), null, { expect: '.klank-step .klank-play' });
  add('lesson:sounds-klank-played', shot('lesson&lesson=l.shortlong&at=0'), async (p) => { await tap(p, '.klank-play'); await settle(p, 600); }, { expect: '.klank-step .klank-speed' });
  add('lesson:sounds-intro', shot('lesson&lesson=l.shortlong&at=2'));
  // Every step of the four Klanken lessons (seed 1), the sound cards included (l.vowels: 5 December 2026).
  for (const lesson of ['shortlong', 'roundsounds', 'pbgk', 'vowels']) {
    for (let at = 0; at < 22; at++) add(`lesson:klanken-${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  // "Een ongeluk melden" (l.accident, seed 1): a word card, the abstract word "gebeuren", the tip
  // and its situation, a sentence to build, the chat and typing "gewond".
  for (const [key, at] of [['intro', 0], ['word-abstract', 7], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:accident-${key}`, shot(`lesson&lesson=l.accident&at=${at}`));
  }
  // "Werken via een uitzendbureau" (l.agency, seed 1): a word card, the abstract word "de opdracht",
  // the tip and its situation, a sentence to build, the chat and typing "de opdracht".
  for (const [key, at] of [['intro', 0], ['word-abstract', 4], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:agency-${key}`, shot(`lesson&lesson=l.agency&at=${at}`));
  }
  // "Opdrachten van je leidinggevende" (l.task, seed 1): a word card, the abstract word "eerst",
  // the tip and its situation, a sentence to build, the chat and typing "de taak".
  for (const [key, at] of [['intro', 0], ['word-abstract', 1], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:task-${key}`, shot(`lesson&lesson=l.task&at=${at}`));
  }
  // "De eerste dag: je weg vinden" (l.arrive, seed 1): a word card, the picture choice "de buddy",
  // the tip and its situation, a sentence to build, the chat and typing "de ingang".
  for (const [key, at] of [['intro', 0], ['pick', 14], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:arrive-${key}`, shot(`lesson&lesson=l.arrive&at=${at}`));
  }
  // "Dit heb ik nog niet geleerd" (l.notyet, seed 1): the abstract word "nog niet", a word card, the
  // tip and its situation (a Dutch quote with its speaker), a sentence to build, the chat and typing "mogen".
  for (const [key, at] of [['word-abstract', 0], ['intro', 3], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:notyet-${key}`, shot(`lesson&lesson=l.notyet&at=${at}`));
  }
  // "Brandalarm en ontruimen" (l.alarm, seed 1, 4 November 2026): the alarm's word card, the
  // abstract word "ontruimen", the tip and "Het alarm gaat. Wat doe je?", "What do you hear?",
  // the picture choice, a sentence to build, the chat and typing "de brandblusser".
  for (const [key, at] of [['intro', 0], ['word-abstract', 1], ['tip', 9], ['tip-say', 10], ['situation', 11], ['listen', 13], ['pick', 14], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:alarm-${key}`, shot(`lesson&lesson=l.alarm&at=${at}`));
  }
  // "Kort en duidelijk" (l.clear, seed 1, 4 November 2026): its first word card, an abstract word
  // (all six are), the tip and "Wat is er?", a sentence to build, the chat and typing.
  for (const [key, at] of [['intro', 0], ['word-abstract', 1], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:clear-${key}`, shot(`lesson&lesson=l.clear&at=${at}`));
  }
  // "Vervoer en bezorging" (u.delivery: l.parcel, l.road) and "Voedselverwerking" (l.food, in
  // u.factory), seed 1, 5 November 2026: every step of the three lessons (word cards with the new
  // drawings, the abstract words, picture and listen choices, the tip and its situation, the
  // sentences, the chat, typing).
  for (const lesson of ['parcel', 'road', 'food']) {
    for (let at = 0; at < 21; at++) add(`lesson:${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  // "Tegels, stuc en verf" (u.afbouw, seed 1, 20 November 2026): every step of its lessons (word
  // cards with the new drawings of group53-55, picture and listen choices, the tip and its
  // situation, the sentences, the chat, typing). The next lessons of the unit join this list.
  for (const lesson of ['tiletools', 'tiling', 'plaster']) {
    for (let at = 0; at < 21; at++) add(`lesson:${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  // The next lessons of 20 November 2026 (l.paint and l.prep of u.afbouw, the six of "Metselen,
  // hout en vastmaken", the shapes of Rekenen) and "Machines en gereedschap" (u.machines, 21
  // November 2026) "Elektra, leidingen en metaal" (u.install) and "Assemblage en montage" (u.montage, the same day): every step, the same way (seed 1).
  // The third own units of Techniek and Garage (u.homeinstall, u.evbike, 6 December 2026) at the end of the list.
  for (const lesson of ['paint', 'prep', 'brick', 'wall', 'wood', 'square', 'screw', 'fix', 'shapes', 'angles', 'size', 'atmachine', 'inspect', 'packing', 'upkeep', 'wiring', 'testing', 'pipes', 'metalwork', 'assembly', 'fastening', 'handling', 'finalcheck', 'sowing', 'sorting', 'greenhouse', 'pests', 'tyres', 'oilchange', 'brakes', 'diagnosis', 'mowing', 'pruning', 'hedge', 'chainsaw', 'weeding', 'planting', 'roadside', 'litter', 'reception', 'visitors', 'mailroom', 'meetingroom', 'faults', 'repairs', 'moving', 'closing', 'patrol', 'access', 'cameras', 'report', 'evacuation', 'firstaid', 'shoplifting', 'aggression', 'hygienelock', 'allergens', 'coldroom', 'foreignbody', 'cutting', 'labels', 'linecleaning', 'haccp', 'binlorry', 'reversing', 'wastesorting', 'wastesafety', 'yard', 'hazardous', 'baler', 'shovel', 'nappies', 'mealtime', 'naptime', 'playtime', 'pickup', 'childsafety', 'sickchild', 'grouprules', 'sanitary', 'hotelroom', 'dosing', 'officenight', 'knives', 'rawcooked', 'pass', 'bill', 'washing', 'observing', 'homecare', 'liftaids', 'returns', 'facing', 'shrink', 'shopclose', 'hirer', 'phases', 'deductions', 'agencyhome', 'plantround', 'plantfault', 'shiftwork', 'heatdust', 'housecall', 'boiler', 'solar', 'roof', 'evcar', 'apk', 'carready', 'ebike']) {
    for (let at = 0; at < 21; at++) add(`lesson:${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  // "Je goed voelen op het werk" (l.feelwell, seed 1, 5 November 2026): an abstract word ("de
  // werkdruk"), the drawn "wakker liggen", the tip (who to talk to, 113) and its situation, "What
  // do you hear?", a sentence to build, the chat and typing "alleen".
  for (const [key, at] of [['word-abstract', 0], ['intro', 1], ['tip', 9], ['tip-say', 10], ['situation', 11], ['listen', 13], ['build', 14], ['chat', 18], ['type', 20]]) {
    add(`lesson:feelwell-${key}`, shot(`lesson&lesson=l.feelwell&at=${at}`));
  }
  // "Een nieuwe collega helpen" (l.newcolleague, seed 1, 5 November 2026): an abstract word
  // ("welkom"), the drawn "de kast", the tip and its situation ("Ja, ja, ik snap het."), a
  // sentence to build, the chat ("Mooi. Laat eens zien.") and typing "het geduld".
  for (const [key, at] of [['word-abstract', 0], ['intro', 7], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:newcolleague-${key}`, shot(`lesson&lesson=l.newcolleague&at=${at}`));
  }
  // "Goed communiceren" (u.communicate, seed 1, 5 November 2026): every screen of its five lessons
  // (abstract and drawn word cards, "what does it mean", the tip and its situation, the match,
  // listening, the Dutch word, building, the chat, typing) and of its mixed review.
  // With "Lichaamstaal" and "Gebaren op de werkvloer" (12 December 2026).
  for (const lesson of ['explain', 'listen', 'bodylang', 'handsigns', 'calm', 'talkintime', 'reachable']) {
    for (let at = 0; at < 21; at++) add(`lesson:communicate-${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  for (let at = 0; at < 16; at++) add(`lesson:communicate-mix-${at}`, shot(`lesson&lesson=l.communicate.mix&at=${at}`));
  // "Weer aan het werk na ziekte" (l.backtowork, seed 1, 5 November 2026): its first word card
  // (a memory picture), "licht werk" (a new drawing), "herstellen" (abstract), the tip and its
  // situation, listening, a picture choice, building, the chat and typing.
  for (const [key, at] of [['intro', 0], ['word-picture', 3], ['word-abstract', 6], ['tip', 9], ['tip-say', 10], ['situation', 11], ['listen', 13], ['pick', 14], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:backtowork-${key}`, shot(`lesson&lesson=l.backtowork&at=${at}`));
  }
  // "Feedback en overleg" (u.feedback, seed 1, 5 November 2026). "Feedback krijgen" (l.getfeedback):
  // an abstract word ("de tip"), the drawn "nadenken", the tip (what feedback is) and its situation
  // ("Dit kan beter."), a sentence to build, the chat and typing "de kritiek".
  for (const [key, at] of [['word-abstract', 0], ['intro', 7], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 15], ['chat', 18], ['type', 20]]) {
    add(`lesson:getfeedback-${key}`, shot(`lesson&lesson=l.getfeedback&at=${at}`));
  }
  // "Feedback geven" (l.givefeedback): the drawn "dichtplakken", "what does it mean" (picture
  // cards), an abstract word ("vriendelijk"), the tip and its situation, "What do you hear?"
  // ("netjes" or "scheef"), building the ik-zin, the chat and typing "dichtplakken".
  for (const [key, at] of [['intro', 0], ['meaning', 2], ['word-abstract', 4], ['tip', 9], ['tip-say', 10], ['situation', 11], ['listen', 13], ['build', 17], ['chat', 18], ['type', 20]]) {
    add(`lesson:givefeedback-${key}`, shot(`lesson&lesson=l.givefeedback&at=${at}`));
  }
  // "Iets zeggen in het werkoverleg" (l.meeting): the drawn "het werkoverleg" and "je hand
  // opsteken", an abstract word ("de beurt"), the tip and its situation, building, the chat and
  // typing "de mening".
  for (const [key, at] of [['intro', 0], ['word-abstract', 1], ['intro-hand', 6], ['tip', 9], ['tip-say', 10], ['situation', 11], ['build', 16], ['chat', 18], ['type', 20]]) {
    add(`lesson:meeting-${key}`, shot(`lesson&lesson=l.meeting&at=${at}`));
  }
  // "Getallen" (l.counting, seed 1, 4 November 2026): a number's word card (a label with its
  // digits), "what does it mean" with its partner (dertien or dertig), "which one is 47" (text
  // cards), the tip and its situation ("Ga naar gang zevenenveertig."), "What do you hear?" (47 or
  // 74), a sentence to build, the chat and typing "dertien".
  for (const [key, at] of [['intro', 0], ['meaning', 2], ['pick', 8], ['tip', 9], ['tip-say', 10], ['situation', 11], ['listen', 13], ['build', 14], ['chat', 18], ['type', 20]]) {
    add(`lesson:counting-${key}`, shot(`lesson&lesson=l.counting&at=${at}`));
  }
  // "Slimme apps en AI" (u.ai, seed 1): every step of its four lessons (word cards, the abstract
  // words, picture and listen choices, the tip and its situation, the sentences, the chats, typing).
  for (const lesson of ['aihelp', 'aiprivate', 'aifake', 'aiplan']) {
    for (let at = 0; at < 21; at++) add(`lesson:${lesson}-${at}`, shot(`lesson&lesson=l.${lesson}&at=${at}`));
  }
  // The tips of "Messages and the roster app" (l.texting: the example message on one line, never
  // split inside its quotes, and "Mag ik mijn dienst ruilen?") and "Beschermende kleding" (l.gear:
  // "Heb je dit ook in mijn maat?"), with their situations (seed 1).
  for (const [key, at] of [['tip', 9], ['tip-say', 10], ['situation', 11]]) {
    add(`lesson:texting-${key}`, shot(`lesson&lesson=l.texting&at=${at}`));
    add(`lesson:gear-${key}`, shot(`lesson&lesson=l.gear&at=${at}`));
  }
  add('lesson:match', shot('match'));
  add('lesson:match:half', shot('match'), async (p) => { await matchPairs(p, 1); });
  add('lesson:match:done', shot('match'), async (p) => { await matchPairs(p); });
  add('lesson:build', shot('build'));
  add('lesson:build:placed', shot('build'), async (p) => {
    const label = await p.locator('.build-steps[data-nl]').first().getAttribute('data-nl');
    await tapText(p, '.tile-steps .tile-with-say', label.split(/\s+/)[0]);
  });
  add('lesson:build:right', shot('build'), async (p) => { await buildRight(p); await settle(p, 900); });
  // One stray wrong tap is forgiven (still right); two or more make it a mistake.
  add('lesson:build:one-slip', shot('build'), async (p) => { await buildRight(p, 1); await settle(p, 900); }, { expect: '.answer-right' });
  // Two stray taps are forgiven in a built sentence (BUILD_FORGIVEN_TAPS); three are a mistake.
  add('lesson:build:two-slips', shot('build'), async (p) => { await buildRight(p, 2); await settle(p, 900); }, { expect: '.answer-right' });
  add('lesson:build:wrong', shot('build'), async (p) => { await buildRight(p, 3); await settle(p, 900); }, { expect: '.answer-wrong' });
  // Stap 3: all the tiles at once (later units): the tile bank is a list (see the head of this file).
  add('lesson:build-all', shot('build&all=1'), null, { list: true, expect: 'ul.tile-all' });
  add('lesson:build-all:placed', shot('build&all=1'), async (p) => {
    const label = await p.locator('.build-steps[data-nl]').first().getAttribute('data-nl');
    await tapText(p, '.tile-all .tile-with-say', label.split(/\s+/)[0].toLowerCase());
  }, { list: true, expect: '.answer-line .tile-placed' });
  add('lesson:build-all:right', shot('build&all=1'), async (p) => { await buildRight(p); await settle(p, 900); }, { expect: '.answer-right' });
  // Stap 3: "Zet het vooraan": the line with its front words marked, three words for each place.
  add('lesson:front', shot('front'), null, { expect: '.build-front-mark' });
  add('lesson:front:right', shot('front'), async (p) => { await buildRight(p); await settle(p, 900); }, { expect: '.answer-right' });
  // "Zeg dat het klaar is": the line with its verb marked, built again as done.
  add('lesson:past', shot('past'), null, { expect: '.build-front-mark' });
  add('lesson:past:right', shot('past'), async (p) => { await buildRight(p); await settle(p, 900); }, { expect: '.answer-right' });
  // Keyboard dictation is for a help language in Latin letters (another script gets hear-and-pick).
  const latin = ['pl', 'tr', 'ro'].includes(LANG) ? LANG : 'pl';
  add('lesson:dictation', shot('type', latin));
  add('lesson:dictation:typed', shot('type', latin), async (p) => { await p.fill('.type-input', 'helm'); await settle(p, 300); });
  add('lesson:dictation:right', shot('type', latin), async (p) => { await p.fill('.type-input', 'helm'); await go(p); await settle(p, 900); });
  add('lesson:dictation:wrong', shot('type', latin), async (p) => { await p.fill('.type-input', 'xyz'); await go(p); await settle(p, 900); });
  add('lesson:hear-pick-uk', shot('type', 'uk'));
  // Dictation with letter tiles (a help language in another script, writing switched on in Settings).
  const writingOn = async (p) => { await p.evaluate(() => localStorage.setItem('vloertaal:learn-writing', '1')); await p.reload(); await settle(p, 900); };
  add('lesson:dictation-tiles', shot('type', 'ar'), writingOn);
  add('lesson:dictation-tiles:right', shot('type', 'ar'), async (p) => { await writingOn(p); await spellRight(p); await settle(p, 900); });
  add('lesson:speak:idle', shot('speak'));
  add('lesson:speak:recording', shot('speak-rec'));
  add('lesson:speak:compare', shot('speak-compare'));
  add('lesson:speak:off', shot('speak-off'));
  // "Toen en nu" (src/lib/firstVoice.ts): "Luister naar jezelf" becomes "Toen en nu" in its place (no extra button).
  add('lesson:speak:then-now', shot('speak-compare&then=2026-10-12'), null, { expect: '.say-then-now' });
  add('lesson:speak:then-now-sentence', shot('speak-compare&item=sentence&then=2026-10-12', 'ar'), null, { expect: '.say-then-now' });
  add('lesson:speak-turn:then-now', shot('speak-compare&turn=1&then=2026-10-12'), null, { expect: '.say-turn .say-then-now' });
  // "Zeg het samen" (src/lib/chorus.ts): one big button where the microphone goes ("Zeg het liever
  // hardop" stays), the 3-2-1 and the wave (it cannot be tapped then), then the microphone with
  // "Nu alleen". The first time with Bram's "Fouten mogen" (a line, no button). Without a
  // microphone it is on top of the "say it out loud" step (with Continue: at most 3); not while this
  // phone's steps to allow the microphone are open.
  add('lesson:speak:together', shot('speak&item=sentence&together=due&brave=1'), null, { expect: '.say-chorus' });
  add('lesson:speak:together-count', shot('speak&item=sentence&together=count'), null, { expect: '.say-chorus-count' });
  add('lesson:speak:together-on', shot('speak&item=sentence&together=on'), null, { expect: '.say-wave' });
  add('lesson:speak:together-done', shot('speak&item=sentence&together=done'), null, { expect: '.say-alone' });
  add('lesson:speak:together-run', shot('speak&item=sentence&together=due'), async (p) => { await tap(p, '.say-chorus'); await p.waitForSelector('.say-alone', { timeout: 20000 }); await settle(p); }, { expect: '.say-alone' });
  add('lesson:speak:together-aloud', shot('speak&item=sentence&together=due'), async (p) => { await tap(p, '.say-aloud-instead'); }, { expect: '.say-chorus-off .say-chorus' });
  add('lesson:speak:together-off', shot('speak-off&item=sentence&together=due'), null, { expect: '.say-chorus-off .say-chorus' });
  add('lesson:speak:together-refused', shot('speak-off&item=sentence&together=due&refused=1'), null, { expect: '.say-mic-on' });
  add('lesson:speak:together-refused-steps', shot('speak-off&item=sentence&together=due&refused=1'), async (p) => { await tap(p, '.say-mic-on'); }, { expect: '.say-retry' });
  // The browser refused the microphone: [Zet de microfoon aan], then this phone's steps with the retry.
  add('lesson:speak:refused', shot('speak-off&refused=1'), null, { expect: '.say-mic-on' });
  add('lesson:speak:refused-steps', shot('speak-off&refused=1'), async (p) => { await tap(p, '.say-mic-on'); }, { expect: '.say-retry' });
  add('lesson:speak-turn:refused', shot('speak-off&turn=1&refused=1'), null, { expect: '.say-turn .say-mic-on' });
  // "Wat zeg je?" before the chat (stap 2): the colleague's line, then say the reply.
  add('lesson:speak-turn:idle', shot('speak&turn=1'), null, { expect: '.say-turn .say-mic' });
  add('lesson:speak-turn:compare', shot('speak-compare&turn=1'), null, { expect: '.say-turn .say-again-one' });
  add('lesson:speak-turn:off', shot('speak-off&turn=1'), null, { expect: '.say-turn .say-reveal' });
  add('lesson:speak-turn:shown', shot('speak-off&turn=1'), async (p) => { await tap(p, '.say-reveal'); }, { expect: '.say-turn .chat-bubble-me .chat-line' });
  // "Wat zeg je?" on the sentence of "Probeer het vandaag" (the moment as the question; l.hello: its meaning).
  add('lesson:speak-work:idle', shot('speak&work=l.gear'), null, { expect: '.say-work .say-mic' });
  add('lesson:speak-work:compare', shot('speak-compare&work=l.gear'), null, { expect: '.say-work .say-again-one' });
  add('lesson:speak-work:off', shot('speak-off&work=l.people'), null, { expect: '.say-work .say-reveal' });
  add('lesson:speak-work:meaning', shot('speak-off&work=l.hello'), async (p) => { await tap(p, '.say-reveal'); }, { expect: '.say-work .chat-bubble-me .chat-line' });
  add('lesson:retry', shot('retry'));
  add('lesson:quiet', shot('meaning&quiet=1'));
  add('lesson:quit-dialog', shot('meaning'), async (p) => { await tap(p, '.player-top .lesson-close'); }, { expect: '.sheet-stop .sheet-stop-icon' });
  add('lesson:quit-dialog-quiet', shot('meaning&quiet=1'), async (p) => { await tap(p, '.player-top .lesson-close'); });

  // After the lesson
  add('after:result', shot('result'));
  add('after:result-perfect', shot('result&perfect=1'));
  add('after:result-review', shot('result&review=1'));
  // "Probeer het vandaag op je werk" (src/components/WorkTry.tsx): a sentence with a speaker, no button.
  add('after:result-worktry', shot('result&worktry=l.arrive'), null, { expect: '.result-worktry' });
  // "Type what you hear" in the first units (PROGRESSION.type): hear and pick, for a Latin script too.
  add('lesson:hear-pick-first', shot('type&pick=1'));
  add('after:streak', shot('streak&n=7'));
  // After the first lesson (since 4 November 2026, verbeterplan fase 2): the first day's streak and
  // the reminder's question on one screen ([Ja, na het werk] [Andere tijd] [Nee, dank je], no
  // Verder), then the reminder's later pages.
  add('after:streak-first', shot('streak&n=1'), null, { expect: '.keep-streak .streak-num' });
  // The fullest milestone: "Wist je dat?" (src/content/facts.ts) with a record and a free day.
  add('after:streak-30', shot('streak&n=30&rest=1&best=40'));
  const keepAsk = async (p) => { await settle(p, 900); };
  add('after:keep', shot('streak&n=1'), keepAsk, { expect: '.keep-streak ~ .keep3-actions .keep-no.keep3-btn' });
  add('after:keep-install', shot('streak&n=1&install=prompt'), async (p) => { await keepAsk(p); await tap(p, '.keep-no'); await settle(p, 700); }, { expect: '.keep3-step-install' });
  // The reminder's "Other time" page: "Voor het werk", "Kies zelf" and the back arrow (no time in
  // the break since 4 November 2026: a break is for rest); back: the question with the streak.
  add('after:keep-times', shot('streak&n=1'), async (p) => { await keepAsk(p); await tap(p, '.keep-other'); await settle(p, 700); }, { expect: '.keep3-step-times .chrome-back' });
  add('after:keep-times-back', shot('streak&n=1'), async (p) => { await keepAsk(p); await tap(p, '.keep-other'); await settle(p, 700); await tap(p, '.chrome-back'); await settle(p, 700); }, { expect: '.keep-streak ~ .keep3-actions .keep-yes' });
  add('after:keep-added', shot('streak&n=1'), async (p) => { await keepAsk(p); await tap(p, '.keep-yes'); await settle(p, 700); }, { expect: '.keep3-step-added .keep-continue' });
  add('after:keep-yes-install', shot('streak&n=1&install=prompt'), async (p) => { await keepAsk(p); await tap(p, '.keep-yes'); await settle(p, 700); }, { expect: '.keep3-step-install' });
  add('after:streak-stopped', shot('stopped'));
  add('after:cert-earned', shot('cert-earned'));
  add('after:certificate', shot('certificate&name=Ali%20Hassan'));
  add('after:certificate-ask-name', shot('certificate&name=ask'));
  add('after:pocket', shot('pocket'));

  // Tabs and other screens
  add('tab:settings', shot('settings'));
  // Settings: three lists (the list exception) and a page per setting (at most 3 options), each
  // with the back arrow (the "look only" way out).
  for (const pg of ['me', 'lessons', 'phone', 'language', 'sector', 'certificates']) add(`settings:${pg}`, shot(`settings&page=${pg}`), null, { list: true, expect: '.chrome-back' });
  add('settings:phone-preview', shot('settings&page=phone&access=preview'), null, { list: true });
  for (const pg of ['gender', 'sector-build', 'sector-make', 'sector-care', 'sector-shop', 'sector-outdoor', 'sector-service', 'english', 'sound', 'voice', 'tempo', 'speaking', 'writing', 'text', 'theme', 'offline', 'reminder', 'backup', 'counting', 'reset']) add(`settings:${pg}`, shot(`settings&page=${pg}`), null, { list: pg === 'theme', expect: '.chrome-back' });
  add('settings:writing-ar', shot('settings&page=writing', 'ar'));
  add('settings:install', shot('settings&page=install&install=prompt'));
  add('settings:unlock', shot('settings&page=unlock&access=preview'));
  add('settings:reminder-added', shot('settings&page=reminder'), async (p) => { await tap(p, '.max3-card', 1); });
  // A reminder in the calendar: its time, [Andere tijd] [Stop de herinnering]; the times one page
  // deeper; Stop downloads the file that cancels it.
  add('settings:reminder-set', shot('settings&page=reminder'), withReminder, { expect: '.set-remind-now' });
  add('settings:reminder-time', shot('settings&page=reminder'), async (p) => { await withReminder(p); await tap(p, '.max3-card', 0); await settle(p); }, { expect: '.set-own-cards' });
  add('settings:reminder-stopped', shot('settings&page=reminder'), async (p) => { await withReminder(p); await tap(p, '.max3-card', 1); }, { expect: '.set-remind-now' });
  // "Lessen op deze telefoon" switched on: it stays, and says what is being saved.
  add('settings:offline-on', shot('settings&page=offline&sector=logistics'), async (p) => { await tap(p, '.max3-card', 0); await settle(p, 400); });
  // "Zet terug": the file's lessons ([Samenvoegen] [Vervangen], Cancel); Replace with fewer lessons
  // asks again with both numbers; a file without lessons only adds; a file too big says so.
  add('settings:backup-ask', shot('settings&page=backup'), async (p) => { await putBack(p, ['l.hello', 'l.people', 'l.understand', 'l.gear', 'l.danger', 'l.accident', 'l.things', 'l.directions', 'l.shift']); }, { expect: '.waybill-ask' });
  add('settings:backup-fewer', shot('settings&page=backup'), async (p) => { await putBack(p, ['l.hello', 'l.oldlesson']); await tap(p, '.waybill-ask .danger'); }, { expect: '.waybill-fewer' });
  add('settings:backup-empty', shot('settings&page=backup'), async (p) => { await putBack(p, []); }, { expect: '.waybill-ask' });
  add('settings:backup-big', shot('settings&page=backup'), async (p) => { await putBack(p, [], 2_100_000); }, { expect: '.keep-note' });
  add('tab:help', shot('words'), null, { list: true });
  add('tab:colleague', shot('colleague'), null, { list: true }); // "Voor je collega": the two sentences (a list), the card, Send
  add('tab:about', shot('about'), null, { list: true, expect: '.about-links' });
  add('tab:about-nl', shot('about&nl=1'), null, { list: true, expect: '.about-nl-on' });
  // "Wat is er nieuw?": the last 3 dates and "Meer" (one tap), then every date (nothing to tap).
  add('screen:news', shot('news'), null, { expect: '.news-more' });
  add('screen:news-all', shot('news&all=1'), null, { expect: '.news-day' });
  add('screen:coaches', shot('coaches'), null, { list: true });
  add('screen:tips', shot('tips'), null, { list: true });
  // "Meer Nederlands, buiten de app" (src/components/MoreDutch.tsx): the list exception, one tap
  // (a site) or one speaker (not counted) per row; in Belgium with IK DOE MEE.
  add('screen:more-dutch', shot('moredutch'), null, { list: true, expect: '.md-rows' });
  add('screen:more-dutch-be', shot('moredutch&country=be'), null, { list: true, expect: '.md-rows' });
  add('screen:tips-open', shot('tips'), async (p) => { await tap(p, '.tips-head', 0); await settle(p); }, { list: true });

  // The region Zuid-Limburg (src/content/regio, docs/regio-zuid-limburg.md): Settings › "Waar woon
  // je?" (two cards), the Hulp tab with the map's link, the Sociale kaart (the list exception:
  // category headers without a tap, one tap per row), the region unit in All topics and its topic
  // page (no certificate), a step of its lesson, and the real way from the home to the map.
  add('settings:region', shot('settings&page=region&region=zl'), null, { expect: '.chrome-back' });
  add('settings:region-none', shot('settings&page=region'), null, { expect: '.chrome-back' });
  add('settings:country', shot('settings&page=country'), null, { expect: '.chrome-back' });
  add('rule:notice', shot('rulesnotice'), null, {});
  add('rule:notice-be', shot('rulesnotice&country=be'), null, {});
  add('settings:me-region', shot('settings&page=me&region=zl'), null, { list: true, expect: '.chrome-back' });
  add('tab:help-region', shot('words&region=zl'), null, { list: true, expect: '.social-map-link' });
  add('screen:social-map', shot('socialmap&region=zl'), null, { list: true, expect: '.sm-rows' });
  add('route:all-topics-region', shot('all&state=mid&region=zl'), null, { list: true });
  add('route:topic-region', shot('topic&cu=rg.zl.u&state=mid&region=zl'), null, { list: true });
  add('lesson:region-tip', shot('lesson&lesson=rg.zl.l.1&at=9'));
  add('lesson:region-situation', shot('lesson&lesson=rg.zl.l.1&at=10'));
  add('flow:help-map', '/', async (p) => { await realHome(p, { region: 'zl' }); await navTab(p, 1); await settle(p); await tap(p, '.social-map-link'); await settle(p); }, { list: true, expect: '.sm-rows' });
  // "Wat ken je al?" (src/components/Toets.tsx): its line under the next lesson on the home and the
  // page it opens (since 4 November 2026: the card no longer takes the lesson's place), a question
  // of each part (and one picked: no colour, no Continue), the speaking task, both results, its
  // Settings page, and the real way from a new learner's home into the test.
  add('toets:offer', shot('toets&state=offer'), null, { expect: '.home3:not(:has(.offer-line)) .rb-current ~ .toets-line-instap' });
  add('toets:offer-eind', shot('toets&state=offer-eind'), null, { expect: '.home3:not(:has(.offer-line)) .rb-current ~ .toets-line-eind' });
  add('toets:offer-page', shot('toets&state=offer-page'), null, { voices: true, expect: '.toets-offer-page .toets-offer-instap .toets-do' });
  add('toets:offer-eind-page', shot('toets&state=offer-eind-page'), null, { expect: '.toets-offer-page .toets-offer-eind .toets-do' });
  add('toets:offer-open', shot('toets&state=offer'), async (p) => { await tap(p, '.toets-line-home'); await settle(p); }, { expect: '.toets-offer-page .chrome-back' });
  add('toets:offer-later', shot('toets&state=offer'), async (p) => { await tap(p, '.toets-line-home'); await settle(p); await tap(p, '.toets-later'); await settle(p); }, { expect: '.home3:not(:has(.toets-line-home)) .bay-now' });
  // "Durf je dit?" (5 November 2026): five screens before the questions, three faces each (the
  // speaker and the help language's read-aloud are not counted). 0 has the line "Eerst 5 vragen".
  add('toets:durf', shot('toets&state=durf&at=0'), null, { voices: true, expect: '.toets-durf .toets-durf-intro ~ .toets-durf-faces' });
  add('toets:durf-last', shot('toets&state=durf&at=4'), null, { voices: true, expect: '.toets-durf:not(:has(.toets-durf-intro)) .toets-durf-face' });
  // A tap is the answer: the face shows as picked for a moment, then the next screen (2 of 5).
  add('toets:durf-next', shot('toets&state=durf&at=1'), async (p) => { await tap(p, '.toets-durf-face', 1); await settle(p, 700); }, { expect: '.toets-durf .toets-durf-face:not(.is-picked)' });
  add('toets:durf-end', shot('toets&state=durf&at=0&moment=eind'), null, { expect: '.toets-durf .toets-durf-faces' });
  // Form 2 (21 questions): 0–4 listen, 5–6 build by ear, 7–11 words, 12–13 dictation, 14–18 chat,
  // 19–20 build; every question with the small link "Ik weet het niet" (.toets-idk, not counted).
  add('toets:listen', shot('toets&state=question&at=0'), null, { expect: '.toets-listen .choice' });
  add('toets:listen-build', shot('toets&state=question&at=5'), null, { expect: '.toets-player .build-steps' });
  add('toets:word', shot('toets&state=question&at=7'), null, { expect: '.toets-word' });
  add('toets:word-picked', shot('toets&state=question&at=7'), async (p) => { await tap(p, '.choice', 0); }, { expect: '.toets-player' });
  add('toets:dictate', shot('toets&state=question&at=12'), null, { expect: '.toets-player .exercise' });
  // With the keyboard (a Latin help language): a word typed shows Verder in the footer.
  add('toets:dictate-typed', shot('toets&state=question&at=12'), async (p) => { const i = p.locator('input.type-input'); if (await i.count()) { await i.fill('helm'); await settle(p); } }, { expect: '.toets-player .exercise' });
  add('toets:chat', shot('toets&state=question&at=14'), null, { expect: '.chat' });
  add('toets:build', shot('toets&state=question&at=19'), null, { expect: '.toets-player .build-steps' });
  add('toets:speak', shot('toets&state=speak'), null, { expect: '.say-mic' });
  add('toets:speak-review', shot('toets&state=speak&phase=review'), null, { expect: '.say-again-one' });
  add('toets:result-instap', shot('toets&state=result-instap'), null, { expect: '.toets-parts' });
  add('toets:result-eind', shot('toets&state=result-eind'), null, { expect: '.toets-voices' });
  add('toets:result-eind-growth', shot('toets&state=result-eind'), null, { expect: '.toets-growth-all' });
  // "Durf je dit?" on the results: then and now after the end (a row per question, no taps);
  // after the start one line; an end after a start without it (&old=1) shows nothing of it.
  add('toets:result-eind-durf', shot('toets&state=result-eind'), null, { expect: '.toets-durf-result .toets-durf-row' });
  add('toets:result-instap-durf', shot('toets&state=result-instap'), null, { expect: '.toets-durf-later' });
  add('toets:result-eind-old', shot('toets&state=result-eind&old=1'), null, { expect: '.toets-result:not(:has(.toets-durf-result)) .toets-parts' });
  add('toets:page', shot('toets&state=page'), null, { expect: '.toets-page .chrome-back' });
  add('toets:page-durf', shot('toets&state=page'), null, { expect: '.toets-page .toets-durf-row' });
  // "Laat zien hoe het gaat" (the coach card, Settings › Taal en ik): the card with Bewaar of deel and
  // Naam wijzigen; a new learner's; and the name asked first (as on the certificate).
  add('kaart:full', shot('kaart&name=Ali%20Hassan'), null, { expect: '.kaart-img' });
  add('kaart:start', shot('kaart&state=start'), null, { expect: '.kaart-img' });
  add('kaart:new', shot('kaart&state=new'), null, { expect: '.kaart-img' });
  add('kaart:ask-name', shot('kaart&name=ask'), null, { expect: '.name-in-place-edit' });
  // The real way: Instellingen › Taal en ik › the last row; the name asked first, then the card.
  const toKaart = async (p) => { await realHome(p); await navTab(p, 2); await settle(p); await tap(p, '.set-row', 0); await settle(p); const rows = p.locator('.set-row'); await rows.nth((await rows.count()) - 1).click(); await settle(p, 900); };
  // The card comes at once; the name is changed on the card itself (the pencil, NameInPlace).
  add('flow:kaart', '/', toKaart, { expect: '.kaart-img' });
  add('flow:kaart-name', '/', async (p) => { await toKaart(p); await tap(p, '.name-in-place-edit'); await settle(p, 600); }, { expect: '.name-in-place-input' });
  // "Wat ken je al?" comes after the first lesson (1.1 done); before it the home shows lesson 1.
  // After it (its words back tomorrow, as on the day of the first lesson): lesson 1.2 is the
  // yellow card and the test a line under it ([1.2] [the line] [Ander onderwerp]); the line
  // opens its page ([Doe de toets] [Later], the back arrow); Later gives the home without it.
  const tomorrow = (() => { const d = new Date(); d.setDate(d.getDate() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
  const afterFirst = { toets: undefined, completed: { 'l.hello': { best: 1, times: 1 } }, cards: { 'w.hallo': { box: 1, due: tomorrow }, 'w.ja': { box: 1, due: tomorrow } } };
  const toToetsPage = async (p) => { await realHome(p, afterFirst); await tap(p, '.toets-line-home'); await settle(p, 900); };
  add('flow:toets-none-first', '/', (p) => realHome(p, { toets: undefined }), { expect: '.home3 .bay-now' });
  add('flow:toets-offer', '/', (p) => realHome(p, afterFirst), { expect: '.home3:not(:has(.offer-line)) .rb-current ~ .toets-line-instap' });
  add('flow:toets-page', '/', toToetsPage, { expect: '.toets-offer-page .toets-do' });
  add('flow:toets-page-back', '/', async (p) => { await toToetsPage(p); await tap(p, '.chrome-back'); await settle(p, 900); }, { expect: '.home3 .toets-line-home' });
  add('flow:toets-page-phone-back', '/', async (p) => { await toToetsPage(p); await p.goBack(); await settle(p, 900); }, { expect: '.home3 .toets-line-home' });
  // Since 5 November 2026 the test starts with "Durf je dit?" (five screens, a face each), then
  // the first listening question.
  const durfThrough = async (p) => { for (let i = 0; i < 5; i++) { await tap(p, '.toets-durf-face', i % 3); await settle(p, 700); } };
  add('flow:toets-start', '/', async (p) => { await toToetsPage(p); await tap(p, '.toets-do'); await settle(p, 900); }, { expect: '.toets-player .toets-durf .toets-durf-intro' });
  add('flow:toets-durf-through', '/', async (p) => { await toToetsPage(p); await tap(p, '.toets-do'); await settle(p, 900); await durfThrough(p); }, { expect: '.toets-player .toets-listen .choice' });
  // Out of the test (✕, Stop): the home, not the offer's page (the test took its place).
  add('flow:toets-quit', '/', async (p) => { await toToetsPage(p); await tap(p, '.toets-do'); await settle(p, 900); await tap(p, '.player-top .lesson-close'); await settle(p, 600); const stop = p.locator('.sheet-stop').filter({ visible: true }); if (await stop.count()) { await stop.first().click(); await settle(p, 900); } }, { expect: '.home3 .toets-line-home' });
  add('flow:toets-later', '/', async (p) => { await toToetsPage(p); await tap(p, '.toets-later'); await settle(p, 900); }, { expect: '.home3:not(:has(.toets-line-home)) .bay-now' });
  // "Ik weet het niet" goes on to the next question (the second listening question).
  add('flow:toets-idk', '/', async (p) => { await toToetsPage(p); await tap(p, '.toets-do'); await settle(p, 900); await durfThrough(p); await tap(p, '.toets-idk'); await settle(p, 700); }, { expect: '.toets-player .toets-listen .choice' });
  // With words due on the home as well ([Herhaal vandaag] [1.2] [Ander onderwerp]) the line waits.
  add('flow:toets-no-room', '/', (p) => realHome(p, { ...afterFirst, cards: { 'w.hallo': { box: 1, due: '2000-01-01' }, 'w.ja': { box: 1, due: '2000-01-01' } } }), { expect: '.home3:not(:has(.toets-line-home)) .daily-due' });
  // "Laat de telefoon luisteren (proef)" (src/lib/listen.ts), with a mocked on-device API
  // (&listen=, src/dev/ShotHarness.tsx fakeListenApi): its row in Lessen, its page (Dutch on the
  // phone, or still to download, and the wifi question), and the three outcomes after speaking.
  add('verstaan:lessons', shot('settings&page=lessons&listen=available'), null, { list: true, expect: '.chrome-back' });
  add('verstaan:settings', shot('settings&page=listen&listen=available'), null, { expect: '.chrome-back' });
  add('verstaan:settings-download', shot('settings&page=listen&listen=downloadable'), null, { expect: '.chrome-back' });
  add('verstaan:settings-wifi', shot('settings&page=listen&listen=downloadable'), async (p) => { await tap(p, '.max3-card', 0); await settle(p); }, { expect: '.listen-download' });
  add('verstaan:ok', shot('speak-compare&item=sentence&heard=same'), null, { expect: '.say-heard-ok' });
  add('verstaan:almost', shot('speak-compare&item=sentence&heard=almost'), null, { expect: '.say-heard-almost' });
  add('verstaan:notyet', shot('speak-compare&item=sentence&heard=de%20bus%20komt'), null, { expect: '.say-heard-notyet' });
  add('verstaan:wait', shot('speak-compare&item=sentence&heard=wait'), null, { expect: '.say-heard-wait' });
  // Lessons at the learner's level (src/lib/pace.ts): "Wil je sneller?" (Ja / Nee in place of
  // Continue), the line after many mistakes, Settings › Lessen › Sneller leren, and today's review
  // with its sentence cards (a sentence to build, the spoken sentence).
  add('niveau:faster', shot('niveau&state=faster'), null, { expect: '.result-faster' });
  add('niveau:easier', shot('niveau&state=easier'), null, { expect: '.result-easier' });
  // "Wat vind je van Vloertaal?" (src/lib/feel.ts): three faces, a list of one kind, above Continue; and the thanks after a tap.
  add('niveau:feel', shot('niveau&state=feel'), null, { expect: '.feel-faces', list: true });
  add('niveau:feel-thanks', shot('niveau&state=feel&felt=1'), null, { expect: '.result-feel-thanks' });
  // "Sneller leren" is the third choice of Tempo (2 November 2026).
  add('niveau:setting', shot('settings&page=tempo'), null, { expect: '.max3-hint' });
  add('niveau:daily-build', shot('niveau&state=daily&at=8'), null, { expect: '.player' });
  // "Wat kun je nu?" (src/content/kunJeNu.ts): under the certificate (text only), and the table on
  // the coaches' page (two folds, the list exception).
  add('kunjenu:certificate', shot('certificate&cu=u.time&name=Ali%20Hassan'), null, { expect: '.kun-list' });
  add('kunjenu:certificate-sector', shot('certificate&cu=u.garage&name=Ali%20Hassan'), null, { expect: '.kun-list' });
  add('kunjenu:kaart', shot('kaart&name=Ali%20Hassan'), null, { expect: '.kaart-img' });
  add('kunjenu:coaches', shot('coaches'), null, { list: true, expect: '.kun-details' });
  // "Oefen samen" (src/components/Samen.tsx): the row on a lesson's result (with Continue), the
  // explanation (Start), a turn (Hoor het, a speaker; Vertaling; Volgende), a turn with the roles
  // swapped, the end (Wissel de rollen, Klaar), and the way through: Start, Volgende to the end, swap.
  add('samen:result', shot('samen&step=result'), null, { expect: '.result-samen' });
  add('samen:intro', shot('samen'), null, { expect: '.samen-go' });
  add('samen:turn', shot('samen&step=turn&at=0'), null, { expect: '.samen-next' });
  add('samen:turn-answer', shot('samen&step=turn&at=1'), null, { expect: '.samen-turn-me' });
  add('samen:turn-swapped', shot('samen&step=turn&at=0&swap=1'), null, { expect: '.samen-badge-2' });
  add('samen:end', shot('samen&step=end'), null, { expect: '.samen-swap' });
  add('samen:through', shot('samen'), async (p) => {
    await tap(p, '.samen-go');
    for (let i = 0; i < 4; i++) await tap(p, '.samen-next');
    await tap(p, '.samen-swap');
  }, { expect: '.samen-turn-them .samen-badge-2' });
  // "Een gesprek" (src/components/Gesprek.tsx): the first page (Start, Later), a turn (two speakers,
  // Volgende), the round from memory, the end of both rounds, and the way through to the second round.
  add('gesprek:intro', shot('gesprek'), null, { expect: '.gp-go' });
  add('gesprek:turn', shot('gesprek&step=turn&at=2'), null, { expect: '.gp-next' });
  add('gesprek:heart', shot('gesprek&step=turn&at=0&heart=1'), null, { expect: '.gp-help-only' });
  add('gesprek:end', shot('gesprek&step=end'), null, { expect: '.gp-again' });
  add('gesprek:through', shot('gesprek'), async (p) => {
    await tap(p, '.gp-go');
    for (let i = 0; i < 3; i++) await tap(p, '.gp-next');
    await tap(p, '.gp-again');
  }, { expect: '.gp-help-only' });
  add('samen:no-help', shot('samen&step=turn&at=0'), async (p) => { await tap(p, '.samen-help-toggle'); }, { expect: '.samen-help-toggle[aria-pressed="false"]' });
  // "Ik ken dit al: korte check" (src/lib/instapCheck.ts): the topic page with the button, each
  // of the 5 questions, the end (passed: Afvinken / Toch de lessen doen; not passed: Verder), the
  // topic page after the check ("via check", Toch de lessen doen) and All topics in path order.
  add('check:topic', shot('instapcheck&state=topic'), null, { list: true, expect: '.check-open' });
  for (let i = 0; i < 5; i++) add(`check:q${i}`, shot(`instapcheck&state=question&at=${i}`), null, { expect: '.player' });
  add('check:passed', shot('instapcheck&state=passed'), null, { expect: '.check-mark' });
  add('check:notyet', shot('instapcheck&state=notyet'), null, { expect: '.check-go' });
  add('check:checked', shot('instapcheck&state=checked'), null, { list: true, expect: '.check-undo' });
  add('check:route', shot('instapcheck&state=route'), null, { list: true, expect: '.via-check' });
  add('check:kaart', shot('instapcheck&state=kaart'), null, { expect: '.kaart-img' });
  // "Er is iets veranderd" (src/components/NoticeCard.tsx, a made-up example: src/dev/MeldingShot.tsx):
  // the card in the block's place ([Lees meer] [Oké], "Ander onderwerp"); after Oké the home as
  // usual; Lees meer opens "Wat is er nieuw?", its back arrow the home; in Belgium no card.
  meldingStates(add, shot);
  return S;
}

/** The notice's states, in both tracks (the shot's `lang` is the configuration's). */
function meldingStates(add, shot) {
  // With device voices: the Dutch speaker and the help language's read-aloud are on the card.
  add('melding:home', shot('melding'), null, { expect: '.home3 .rb-current ~ .offer-line-notice' });
  add('melding:page', shot('melding&state=page'), null, { voices: true, expect: '.offer-page .notice-card .notice-ok' });
  add('melding:ok', shot('melding&state=page'), async (p) => { await tap(p, '.notice-ok'); await settle(p); }, { expect: '.home3 .bay-now' });
  add('melding:more', shot('melding&state=page'), async (p) => { await tap(p, '.notice-more'); await settle(p); }, { expect: '.news .chrome-back' });
  add('melding:back', shot('melding&state=page'), async (p) => { await tap(p, '.notice-more'); await settle(p); await tap(p, '.chrome-back'); await settle(p); }, { expect: '.home3 .bay-now' });
  add('melding:be', shot('melding&country=be'), null, { expect: '.home3 .bay-now' });
  add('melding:new', shot('melding&state=new'), null, { expect: '.home3 .bay-now' });
  // "Gelukt?" a day after the work sentence (since 4 November 2026, verbeterplan fase 2): a line
  // under the next lesson, which stays the yellow card (in Werkregels in the place of "Over deze
  // regels", the last of the three); the line opens its page with the two answers and the back
  // arrow; "Nog niet" gives the home without the line, Back keeps it. With words due there is
  // no room: the line waits. Since 5 November 2026 "Ja, gelukt" first gives a short moment
  // (Bram: "Al 4 zinnen gelukt op het werk", one button Verder), then the home without the line.
  const noLine = '.home3:not(:has(.offer-line)):not(:has(.gelukt-line)) .bay-now';
  add('gelukt:home', shot('gelukt'), null, { expect: '.home3:not(:has(.offer-line)) .rb-current ~ .gelukt-line' });
  add('gelukt:page', shot('gelukt&state=page'), null, { voices: true, expect: '.gelukt-page .gelukt-card .notice-ok' });
  add('gelukt:open', shot('gelukt'), async (p) => { await tap(p, '.gelukt-line'); await settle(p); }, { voices: true, expect: '.gelukt-page .gelukt-card .notice-ok' });
  add('gelukt:ja', shot('gelukt'), async (p) => { await tap(p, '.gelukt-line'); await settle(p); await tap(p, '.gelukt-card .notice-ok'); await settle(p); }, { expect: '.gelukt-done-page .gelukt-done-go' });
  add('gelukt:done', shot('gelukt&state=done'), null, { expect: '.gelukt-done-page .gelukt-done-go' });
  add('gelukt:done-first', shot('gelukt&state=done&n=1'), null, { expect: '.gelukt-done-page .gelukt-done-go' });
  add('gelukt:ja-verder', shot('gelukt'), async (p) => { await tap(p, '.gelukt-line'); await settle(p); await tap(p, '.gelukt-card .notice-ok'); await settle(p, 1000); await tap(p, '.gelukt-done-go'); await settle(p); }, { expect: noLine });
  // "Gelukt op het werk" in Settings › Taal en ik: the row (with sentences only) and its list.
  add('gelukt:settings-me', shot('settings&page=me&gelukt=4'), null, { list: true, expect: '.set-rows' });
  add('gelukt:settings-list', shot('settings&page=gelukt&gelukt=4'), null, { list: true, voices: true, expect: '.gelukt-list .gelukt-row' });
  add('gelukt:nognie', shot('gelukt'), async (p) => { await tap(p, '.gelukt-line'); await settle(p); await tap(p, '.gelukt-card .notice-more'); await settle(p); }, { expect: noLine });
  add('gelukt:back', shot('gelukt'), async (p) => { await tap(p, '.gelukt-line'); await settle(p); await tap(p, '.chrome-back'); await settle(p); }, { expect: '.home3 .gelukt-line' });
  add('gelukt:daily-due', shot('gelukt&daily=due'), null, { expect: '.home3:not(:has(.gelukt-line)) .daily-due' });
}

/**
 * The work-rules track (lang nl, src/components/RuleSteps.tsx): every kind of step before and
 * after answering, on real lessons (/?shot=rule&step=<kind>: the best option is the 1st card, a
 * wrong one the 2nd). With a Dutch phone voice (`voices`), so every speaker is on screen and
 * checked (one per text); one state without any voice (speakers hidden, nothing else changes).
 */
function defineRuleStates() {
  const shot = (q) => `/?shot=${q}&lang=nl`;
  const S = [];
  const add = (name, url, steps, extra = {}) => S.push({ name, url, steps, voices: true, ...extra });
  const choice = '.player-body .choice';
  // `right`/`wrong`: the cards to tap (the best option is the 1st; a false statement's is "Niet waar", the 2nd).
  const step = (key, q, graded, right = 0, wrong = 1) => {
    add(`rule:${key}`, shot(q), null, { expect: '.player-body .exercise' });
    if (!graded) {
      add(`rule:${key}:next`, shot(q), async (p) => { await go(p); await settle(p, 900); }, { expect: '.player-body .exercise' });
      return;
    }
    add(`rule:${key}:right`, shot(q), async (p) => { await tap(p, choice, right); await settle(p, 900); }, { expect: '.feedback-right' });
    add(`rule:${key}:wrong`, shot(q), async (p) => { await tap(p, choice, wrong); await settle(p, 900); }, { expect: '.feedback-wrong' });
  };
  step('scene', 'rule&step=scene', false);
  step('rule', 'rule&step=rule', false);
  step('rule-custom', 'rule&step=rule&lesson=r.l.samen.1', false);
  step('truefalse', 'rule&step=truefalse', true);
  step('truefalse-false', 'rule&step=truefalse&id=r.l.loon.1.tf1', true, 1, 0);
  step('whatdo', 'rule&step=whatdo', true);
  // Options said out loud: a speaker beside each card (not counted, one per option).
  step('whatdo-say', 'rule&step=whatdo&id=r.l.zoeken.3.wd2', true);
  step('whoask', 'rule&step=whoask', true);
  step('model', 'rule&step=model', false);
  step('model-clip', 'rule&step=model&id=r.l.veilig.2.mo1', false);
  step('payslip', 'rule&step=payslip', true);
  // The drawn card (docs/entree-aanvulling.md): a sum on a rooster (the default), a kassabon, a
  // pakbon, an etiket and a loonstrook; reading a werkbon. The card is not tappable; its speaker
  // is not counted.
  step('card', 'rule&step=card', true);
  step('card-week', 'rule&step=card&id=r.l.rekenen.1.ca2', true);
  step('card-kassabon', 'rule&step=card&id=r.l.winkel.3.ca1', true);
  step('card-pakbon', 'rule&step=card&id=r.l.rekenen.3.ca1', true);
  step('card-etiket', 'rule&step=card&id=r.l.rekenen.3.ca2', true);
  step('card-loonstrook', 'rule&step=card&id=r.l.rekenen.2.ca2', true);
  step('card-werkbon', 'rule&step=card&id=r.l.afronden.1.ca1', true);
  // The new places to go for help (school, praktijkopleider, ICT-afdeling).
  step('whoask-stage', 'rule&step=whoask&id=r.l.stage.1.wa1', true);
  step('whoask-ict', 'rule&step=whoask&id=r.l.digitaal.2.wa1', true);
  // 15.3 "AI op je werk": a whatdo with a quote (a faked voice), a long situation, and its whoask.
  step('whatdo-ai-voice', 'rule&step=whatdo&id=r.l.digitaal.3.wd2', true);
  step('whatdo-ai-camera', 'rule&step=whatdo&id=r.l.digitaal.3.wd3', true);
  step('whoask-ai', 'rule&step=whoask&id=r.l.digitaal.3.wa1', true);
  // A written rule with the civic line (Meedoen in Nederland).
  step('rule-civic', 'rule&step=rule&lesson=r.l.meedoen.1', false);
  // The second Entree round (curriculum, deel 7): the garage's werkorder, its whatdo with a quote,
  // and a new lesson played from its start.
  step('card-werkorder', 'rule&step=card&id=r.l.werkplaats.2.ca1', true);
  step('whatdo-proefrit', 'rule&step=whatdo&id=r.l.werkplaats.2.wd1', true);
  step('whoask-huisarts', 'rule&step=whoask&id=r.l.veilig.5.wa1', true);
  // The six sectors of 23 November 2026 (curriculum, deel 9): the longest situation (a whatdo with a
  // quote), a whoask with the huisarts after a prick, and a true statement.
  step('whatdo-directeur', 'rule&step=whatdo&id=r.l.beveiliging.1.wd2', true);
  step('whoask-prik', 'rule&step=whoask&id=r.l.groen.2.wa1', true);
  step('truefalse-vierogen', 'rule&step=truefalse&id=r.l.kinderopvang.1.tf1', true);
  // After another pick, "Meer uitleg" opened: its text has its own speaker (one per block).
  add('rule:whatdo:more', shot('rule&step=whatdo'), async (p) => { await tap(p, choice, 1); await settle(p, 900); await tap(p, '.rule-fb-more summary'); await settle(p); }, { expect: '.rule-fb-more-body .speak-glyph' });
  add('rule:retry', shot('rule&step=whatdo&retry=1'), null, { expect: '.tag-repeat' });
  add('rule:quiet', shot('rule&step=scene&quiet=1'), null, { expect: '.player-body .exercise' });
  add('rule:quit-dialog', shot('rule&step=whatdo'), async (p) => { await tap(p, '.player-top .lesson-close'); }, { expect: '.pause-sheet .sheet-sound' });
  add('rule:no-voice', shot('rule&step=whatdo&id=r.l.zoeken.3.wd2'), null, { voices: false, expect: '.player-body .exercise' });
  // A real rules lesson from its start, played through the player (built from seed 1).
  add('rule:lesson-start', shot('lesson&lesson=r.l.loon.2'), null, { expect: '.player-body .exercise' });
  add('rule:lesson-stage', shot('lesson&lesson=r.l.stage.3'), null, { expect: '.player-body .exercise' });
  add('rule:lesson-meedoen', shot('lesson&lesson=r.l.meedoen.1'), null, { expect: '.player-body .exercise' });
  add('rule:lesson-ai', shot('lesson&lesson=r.l.digitaal.3'), null, { expect: '.player-body .exercise' });
  add('rule:lesson-werkplaats', shot('lesson&lesson=r.l.werkplaats.2'), null, { expect: '.player-body .exercise' });
  // M4 around the lessons: "Herhaal vandaag" with rules questions, the home with the rules count
  // and the review due, the result (with the "Onthoud" line and its speaker), the certificate and
  // the pocket card of a rules unit.
  add('rule:daily', shot('daily'), null, { expect: '.player-body .exercise' });
  add('rule:daily-right', shot('daily'), async (p) => { await tap(p, choice, 0); await settle(p, 900); }, { expect: '.feedback-right' });
  add('rule:daily-wrong', shot('daily'), async (p) => { await tap(p, choice, 1); await settle(p, 900); }, { expect: '.feedback-wrong' });
  add('rule:route-daily-due', shot('route&state=shelf&daily=due'), null, { expect: '.daily-due' });
  add('rule:route-finished-daily', shot('route&state=finished&daily=due'), null, { expect: '.daily-due' });
  // Many questions left after today's review: in this track as before (the small "Extra ronde"
  // button, the lesson yellow; src/lib/pace.ts reviewFirst is for the language track's words).
  // "Over deze regels" (a line of the home since 4 November 2026) only with room: not next to it.
  add('rule:route-extra', shot('route&state=shelf&daily=extra'), null, { expect: '.home3:not(:has(.daily-lead)):not(:has(.rules-path-more)) .daily-done .daily-extra' });
  add('rule:route-room', shot('route&state=shelf'), null, { expect: '.home3 .rb-current ~ .rules-path-more' });
  add('rule:result', shot('result'), null, { expect: '.result-remember' });
  add('rule:result-review', shot('result&review=1'), null, { expect: '.result-stronger' });
  add('rule:result-no-voice', shot('result'), null, { voices: false, expect: '.result-remember' });
  add('rule:certificate', shot('certificate&cu=r.loon&name=Fatima%20Amrani'), null, { expect: '.cert-words-rules' });
  add('rule:cert-earned', shot('cert-earned&cu=r.zoeken'), null, { expect: '.cert-words-rules' });
  add('rule:kaart', shot('kaart&name=Fatima%20Amrani'), null, { expect: '.kaart-img' });
  add('rule:kaart-new', shot('kaart&state=new'), null, { expect: '.kaart-img' });
  add('rule:pocket', shot('pocket&cu=r.loon'), null, { expect: '.pocket-list-rules' });
  add('rule:pocket-sector', shot('pocket&cu=r.build'), null, { expect: '.pocket-list-rules' });
  // M5: the Hulp tab ("Wie bel je?": one tap or one speaker per row, the list exception), "Alle
  // regels" (one list, one tap per rule), About in Dutch only, Settings of the track, and the
  // line for a phone without a Dutch voice (home and Settings › Geluid).
  add('rule:help', shot('words'), null, { list: true, expect: '.rh-rows' });
  add('rule:help-no-voice', shot('words'), null, { list: true, voices: false, expect: '.rh-rows' });
  add('rule:shelf', shot('words&shelf=1'), null, { list: true, expect: '.shelf-list' });
  add('rule:shelf-open', shot('words&shelf=1'), async (p) => { await tap(p, '.tips-head', 0); await settle(p); }, { list: true, expect: '.shelf-body .rule-advice' });
  add('rule:about', shot('about'), null, { expect: '.about-section .about-signed' });
  // "Wat is er nieuw?" in Dutch only (no line that it is in Dutch).
  add('rule:news', shot('news'), null, { expect: '.news-more' });
  add('rule:settings', shot('settings'), null, { expect: '.max3-menu' });
  for (const pg of ['me', 'lessons', 'phone', 'language']) add(`rule:settings-${pg}`, shot(`settings&page=${pg}`), null, { list: true, expect: '.chrome-back' });
  add('rule:settings-sector', shot('settings&page=sector'), null, { list: true, expect: '.chrome-back' });
  add('rule:gelukt-done', shot('gelukt&state=done'), null, { expect: '.gelukt-done-page .gelukt-done-go' });
  add('rule:gelukt-list', shot('settings&page=gelukt&gelukt=3'), null, { list: true, voices: true, expect: '.gelukt-list .gelukt-row' });
  for (const pg of ['sound', 'voice', 'text', 'theme', 'reminder', 'backup']) add(`rule:settings-${pg}`, shot(`settings&page=${pg}`), null, { list: pg === 'theme', expect: '.chrome-back' });
  add('rule:settings-reminder-set', shot('settings&page=reminder'), withReminder, { expect: '.set-remind-now' });
  add('rule:settings-backup-fewer', shot('settings&page=backup'), async (p) => { await putBack(p, ['r.l.zoeken.1']); await tap(p, '.waybill-ask .danger'); }, { expect: '.waybill-fewer' });
  add('rule:settings-reset', shot('settings&page=reset'), null, { expect: '.reset-actions' });
  add('rule:settings-sound-no-voice', shot('settings&page=sound&novoice=1'), null, { expect: '.no-voice-note' });
  add('rule:route-no-voice', shot('route&state=mid&novoice=1'), null, { expect: '.no-voice-note' });
  add('rule:gate', shot('gate&try=1&greet=1'), null, { expect: '.gate-try' });
  add('rule:sector', shot('sector'), null, { list: true, expect: '.sector-groups' });
  add('rule:sector-build', shot('sector&group=build'), null, { expect: '.sector-step-2' });
  add('rule:sector-make', shot('sector&group=make'), null, { expect: '.sector-step-2' });
  // The region Zuid-Limburg: Settings › "Waar woon je?", the Hulp tab with the map's link, the
  // Sociale kaart, the dialect word card of les ZL.4 (no speaker), the "Waar ga je heen?" step with
  // the GrensInfoPunt, and a lesson of the region unit from its start.
  add('rule:settings-region', shot('settings&page=region&region=zl'), null, { expect: '.chrome-back' });
  add('rule:help-region', shot('words&region=zl'), null, { list: true, expect: '.social-map-link' });
  add('rule:social-map', shot('socialmap&region=zl'), null, { list: true, expect: '.sm-rows' });
  step('dialect', 'rule&step=rule&id=rg.zl.r.l.4.ru2', false);
  step('whoask-grens', 'rule&step=whoask&id=rg.zl.r.l.3.wa1', true);
  add('rule:lesson-region', shot('lesson&lesson=rg.zl.r.l.3'), null, { expect: '.player-body .exercise' });

  // The real first run in this track, from a clean phone (?rules=1 turns the track on in dev):
  // Nederlands -> (no gender page) -> the code page in Dutch -> the sector -> the home.
  const RULES = '/?rules=1';
  const nlStore = (extra) => async (p) => {
    await p.evaluate((x) => { localStorage.setItem('vloertaal.access', 'full'); localStorage.setItem('vloertaal:v1', JSON.stringify({ onboarded: true, helpLang: 'nl', country: 'nl', ...x })); }, extra);
    await p.reload(); await settle(p, 900);
  };
  // "Ik spreek al (een beetje) Nederlands": the last card of the language list (since 2 November 2026).
  const toNlList = async (p) => { if (await p.$('.lang-guess')) { await tap(p, '.lang-guess .max3-card', 1); await settle(p); } };
  const toNlGate = async (p) => { await toNlList(p); await tap(p, '.lang-btn-nl'); await settle(p); };
  add('flow:nl-language', RULES, toNlList, { list: true, expect: '.lang-btn-nl' });
  // Open to all (OPEN_TO_ALL): after "Ik spreek al (een beetje) Nederlands" the sector, no code page.
  add('flow:nl-gate', RULES, toNlGate, { list: true, expect: '.sector-groups' });
  // Back from the sector: the language list (Dutch has no gender page in between).
  add('flow:nl-gate-back', RULES, async (p) => { await toNlGate(p); await tap(p, '.chrome-back'); await settle(p); }, { list: true, expect: '.onb-lang-list' });
  add('flow:nl-gate-phone-back', RULES, async (p) => { await toNlGate(p); await p.goBack(); await settle(p); }, { list: true, expect: '.onb-lang-list' });
  const nlNotSure = async (p) => { await toNlGate(p); await tap(p, '.sector-group-row[data-group="none"]'); await settle(p, 900); };
  add('flow:nl-country', RULES, nlNotSure, { expect: '.country-screen' });
  // After the country the colour (a tap shows it, Verder agrees), then once "Goed om te weten"
  // (rules:notice, [Ik snap het]), then the home.
  const nlColour = async (p) => { await nlNotSure(p); await tap(p, '.country-screen .max3-card', 0); await settle(p, 900); };
  add('flow:nl-colour', RULES, nlColour, { list: true, expect: '.colour-screen .colour-go' });
  const nlNotice = async (p) => { await nlColour(p); await tap(p, '.colour-go'); await settle(p, 900); };
  add('flow:nl-notice', RULES, nlNotice, { expect: '.rules-notice-ok' });
  add('flow:nl-home', RULES, async (p) => { await nlNotice(p); await tap(p, '.rules-notice-ok'); await settle(p, 900); }, { expect: '.home3' });
  // "Goed om te weten" already seen (rulesNotice): else that page comes first, before the home.
  const nlHome = nlStore({ sector: 'none', rulesNotice: true, completed: { 'r.l.zoeken.1': { best: 1, times: 1 } } });
  add('flow:nl-help-tab', RULES, async (p) => { await nlHome(p); await navTab(p, 1); await settle(p); }, { list: true, expect: '.rh-rows' });
  add('flow:nl-shelf', RULES, async (p) => { await nlHome(p); await navTab(p, 1); await settle(p); await tap(p, '.rules-shelf-link'); await settle(p); }, { list: true, expect: '.shelf-list' });
  add('flow:nl-settings-tab', RULES, async (p) => { await nlHome(p); await navTab(p, 2); await settle(p); }, { expect: '.max3-menu' });
  add('flow:nl-about-tab', RULES, async (p) => { await nlHome(p); await navTab(p, 3); await settle(p); }, { expect: '.about-section' });
  add('flow:nl-news', RULES, async (p) => { await nlHome(p); await navTab(p, 3); await settle(p); await tap(p, '.news-link'); await settle(p); }, { expect: '.news .chrome-back' });
  // "Wat kun je nu?" under a Werkregels certificate (Dutch only).
  add('kunjenu:rule-certificate', shot('certificate&cu=r.loon&name=Fatima%20Amrani'), null, { expect: '.kun-list' });
  // "Er is iets veranderd" in Dutch only (see meldingStates).
  meldingStates(add, shot);
  return S;
}

/* ------------------------------------------------------------------ in-page counter */
function countInPage() {
  // Dutch speakers. `.help-say` (the help language read aloud) is counted apart; `say-play-me`
  // plays the learner's own recording.
  const SPEAKER_CLS = /(^|\s)(speak|speak-glyph|choice-say|replay-btn|answer-say|tile-say|tile-hear|say-play|max3-say)(\s|$)/;
  const W = innerWidth;
  const hiddenByAncestor = (el) => {
    for (let a = el; a && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.display === 'none' || s.visibility === 'hidden') return true;
      if (a.getAttribute('aria-hidden') === 'true' || a.hasAttribute('inert')) return true;
    }
    return false;
  };
  const transparent = (el) => { for (let a = el; a && a !== document.documentElement; a = a.parentElement) if (Number(getComputedStyle(a).opacity) === 0) return true; return false; };
  const clipped = (el, r) => {
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/(hidden|clip)/.test(s.overflow + s.overflowX + s.overflowY)) {
        const q = a.getBoundingClientRect();
        if (r.right <= q.left + 1 || r.left >= q.right - 1 || r.bottom <= q.top + 1 || r.top >= q.bottom - 1) {
          if (!/(auto|scroll)/.test(s.overflow + s.overflowX + s.overflowY)) return true;
        }
      }
    }
    return false;
  };
  const present = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    if (hiddenByAncestor(el)) return false;
    if (r.right <= 0 || r.left >= W) return false; // off to the side (no sideways page scroll)
    if (clipped(el, r)) return false;
    return true;
  };
  const label = (el) => {
    const t = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.value || el.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim();
    return (t || `<${el.tagName.toLowerCase()}.${(typeof el.className === 'string' ? el.className : '').split(/\s+/)[0]}>`).slice(0, 60);
  };
  const reactProps = (el) => { const k = Object.keys(el).find((x) => x.startsWith('__reactProps$')); return k ? el[k] : null; };
  const CLICKS = ['onClick', 'onPointerDown', 'onPointerUp', 'onMouseDown', 'onMouseUp', 'onTouchStart', 'onTouchEnd', 'onDoubleClick'];
  const clickHandler = (el) => { const p = reactProps(el); return Boolean(p && CLICKS.some((h) => typeof p[h] === 'function')); };
  const SEL = 'button, a[href], [role=button], [role=link], [role=radio], [role=switch], [role=checkbox], [role=tab], [role=option], [role=menuitem], input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"])';
  let scope = document;
  const modals = [...document.querySelectorAll('[aria-modal="true"], [role=dialog], [role=alertdialog], dialog[open]')].filter((m) => !hiddenByAncestor(m) && m.getBoundingClientRect().height > 4);
  if (modals.length) scope = modals[modals.length - 1];
  const set = new Set();
  for (const el of scope.querySelectorAll(SEL)) {
    if (el.matches('input[type=radio], input[type=checkbox], input[type=file]') && !present(el)) {
      const lab = el.closest('label') || (el.id && document.querySelector(`label[for="${el.id}"]`));
      if (lab) { set.add(lab); continue; }
    }
    if (el.matches('[tabindex]') && !el.matches('button, a, input, select, textarea, [role]')) {
      // a focusable scroll box or heading is not a choice unless it is clickable
      if (getComputedStyle(el).cursor !== 'pointer' && !clickHandler(el)) continue;
    }
    set.add(el);
  }
  // Clickable cards without a role: a pointer cursor whose parent has none, or a React click
  // handler (with or without the cursor) on an element that is no container of other controls.
  const isBackdrop = (el) => /(^|\s)sheet-backdrop(\s|$)/.test(typeof el.className === 'string' ? el.className : '');
  const noPointer = [];
  for (const el of scope.querySelectorAll('*')) {
    if (el.matches(SEL) || el.closest('.bottom-nav')) continue;
    const handler = clickHandler(el);
    const pointer = getComputedStyle(el).cursor === 'pointer';
    if (!handler && !pointer) continue;
    if (!handler && el.parentElement && getComputedStyle(el.parentElement).cursor === 'pointer') continue;
    if (el.closest(SEL) || el.querySelector(SEL)) continue; // part of a control, or a container of controls
    if (isBackdrop(el)) continue;
    if (handler && !pointer && present(el)) noPointer.push(label(el));
    set.add(el);
  }
  // A native control with a click handler but no pointer cursor (enabled ones only).
  for (const el of set) {
    if (!el.matches('button, a[href], [role=button], [role=radio], [role=link]')) continue;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
    if (clickHandler(el) && getComputedStyle(el).cursor !== 'pointer' && present(el)) noPointer.push(label(el));
  }
  const counted = [], speakers = [], helpSpeakers = [], nav = [], disabled = [], chrome = [], hiddenTappables = [];
  const inner = [...set].filter((el) => ![...set].some((o) => o !== el && o.contains(el) && o.matches('label') && el.matches('input')));
  const ITEM = '.choice-wrap, .tile-slot, .speaker-bubble, .chat-bubble, .gp-bubble, .max3-card-wrap, .phrase, .tip-bubble, .situation-quote, .intro-nl, .listen-buttons, .say-row, li';
  const items = [];
  for (const el of inner) {
    if (!present(el)) continue;
    const r = el.getBoundingClientRect();
    const cls = (typeof el.className === 'string' ? el.className : '').trim();
    const item = { label: label(el), tag: el.tagName.toLowerCase(), cls: cls.slice(0, 60), inView: r.top < innerHeight && r.bottom > 0, y: Math.round(r.top + scrollY), _el: el };
    if (el.closest('.bottom-nav')) { nav.push(item); continue; }
    // Fixed chrome: the lesson ✕ and the back arrow (same component, same corner everywhere), and
    // the "Iets melden" flag (a tool, not a step of the lesson; src/lib/report.ts), and its
    // switch at the bottom of Over (after the credits, like the flag a tool).
    if (el.matches('.lesson-close') || el.matches('.lesson-report') || el.matches('.lesson-nl') || el.matches('.about-tester') || el.matches('.skip-sound') || el.matches('.onb-pro-links a') || el.matches('.toets-idk') || el.matches('.rb-more > summary') || (el.closest('.player-top') && el.getAttribute('aria-label') === 'Quit lesson') || el.matches('.chrome-back')) { chrome.push(item); continue; }
    if (transparent(el)) { hiddenTappables.push(item); continue; }
    const al = el.getAttribute('aria-label') || '';
    if (/(^|\s)help-say(\s|$)/.test(cls)) { helpSpeakers.push(item); continue; }
    if (/(^|\s)say-play-me(\s|$)/.test(cls)) { speakers.push({ ...item, mine: true }); continue; }
    if (SPEAKER_CLS.test(cls) || /^(Play|Afspelen|Listen)\b/i.test(al)) { speakers.push(item); continue; }
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') { disabled.push(item); continue; }
    const answer = /(^|\s)(choice|tile|tile-with-say|match|type-input|type-tile|letter-tile|chat-line|say-rate-btn|remind-chip|gender-opt|sector-opt)(\s|$)/.test(cls) && Boolean(el.closest('.player-body, .exercise'));
    item.kind = answer ? 'answer' : el.closest('.player-top, header, .topbar, .top-bar') ? 'header' : 'action';
    counted.push(item);
    items.push(item);
  }
  counted.sort((a, b) => a.y - b.y);
  // More than one Dutch speaker on one item ("Play" + "Play slowly", two speakers in a bubble).
  const groups = new Map();
  for (const s of speakers.filter((x) => !x.mine)) {
    const host = s._el.parentElement && s._el.parentElement.closest(ITEM);
    const key = host || `label:${s.label.toLowerCase().replace(/slowly|slow|langzaam/g, '').replace(/^(play|afspelen|listen)\s*:?\s*/, '').trim()}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s.label);
  }
  const speakerDupes = [...groups.values()].filter((g) => g.length > 1);
  // The help-language read-aloud (.help-say) counts apart from the Dutch speakers, but also at most
  // one per item (a situation's answer card, its bubble). Every one has the same label ("Read
  // aloud"), so only those inside an item are grouped (by the item, never by the label).
  const helpGroups = new Map();
  for (const s of helpSpeakers) {
    const host = s._el.parentElement && s._el.parentElement.closest(ITEM);
    if (!host) continue;
    if (!helpGroups.has(host)) helpGroups.set(host, []);
    helpGroups.get(host).push(s.label);
  }
  const helpSpeakerDupes = [...helpGroups.values()].filter((g) => g.length > 1);
  // Lists: one kind of row, at most one tap per row, no extra per-row buttons.
  const lists = [];
  // The colours of "Welke kleur wil je?" (four swatches, one tap each) are such a list too.
  const LISTS = 'ul, ol, .lang-grid, .set-rows, .max3-cards:has(.theme-swatch)';
  const listEls = [...scope.querySelectorAll(LISTS)].filter((l) => !l.parentElement.closest(LISTS));
  for (const ul of listEls) {
    const rows = [...ul.children].filter((c) => getComputedStyle(c).display !== 'none' && c.getBoundingClientRect().height > 2);
    if (rows.length < 2) continue;
    const per = rows.map((row) => counted.filter((c) => row === c._el || row.contains(c._el)));
    const sig = (taps) => taps.map((c) => `${c.tag}.${c.cls.split(/\s+/)[0]}`).join('+');
    const kinds = [...new Set(per.filter((t) => t.length).map(sig))];
    lists.push({
      sel: `${ul.tagName.toLowerCase()}.${(typeof ul.className === 'string' ? ul.className : '').split(/\s+/)[0]}`,
      rows: rows.length,
      rowKinds: kinds,
      multiTapRows: per.filter((t) => t.length > 1).map((t) => t.map((c) => c.label).join(' + ')),
      tileAll: ul.classList.contains('tile-all'),
      _el: ul,
    });
  }
  const inList = (c) => lists.some((l) => l._el.contains(c._el));
  const outside = counted.filter((c) => !inList(c));
  const strip = (a) => a.map(({ _el, ...r }) => r);
  return {
    counted: strip(counted), outsideLists: strip(outside), speakers: strip(speakers), helpSpeakers: strip(helpSpeakers), speakerDupes, helpSpeakerDupes,
    lists: lists.map(({ _el, ...r }) => r), noPointer, hiddenTappables: strip(hiddenTappables),
    nav: nav.length, chrome: chrome.length, disabled: strip(disabled), modal: modals.length > 0, scrollHeight: document.documentElement.scrollHeight,
  };
}

/** The verdict for a state: PASS / LIST / FAIL, with the reasons. */
function judge(st, res, expectOk) {
  const why = [];
  // A sentence built with all its tiles at once (ul.tile-all, stap 3) is the list exception
  // wherever it shows (a lesson step of any state): checked as a list.
  if (st.list || res.lists.some((l) => l.tileAll)) {
    if (!res.lists.length) why.push('list state without a list');
    if (res.outsideLists.length > LIMIT) why.push(`${res.outsideLists.length} outside the list`);
    for (const l of res.lists) {
      if (l.rowKinds.length > 1) why.push(`${l.sel}: ${l.rowKinds.length} kinds of row (${l.rowKinds.join(' / ')})`);
      if (l.multiTapRows.length) why.push(`${l.sel}: rows with more than one tap (${l.multiTapRows.slice(0, 2).join('; ')})`);
    }
  } else if (res.counted.length > LIMIT) why.push(`${res.counted.length} > ${LIMIT}`);
  if (res.speakerDupes.length) why.push(`>1 Dutch speaker per item: ${res.speakerDupes.map((g) => g.join(' + ')).join('; ')}`);
  if (res.helpSpeakerDupes && res.helpSpeakerDupes.length) why.push(`>1 help-language read-aloud per item: ${res.helpSpeakerDupes.map((g) => g.join(' + ')).join('; ')}`);
  if (res.hiddenTappables.length) why.push(`invisible tappables: ${res.hiddenTappables.map((h) => h.label).join(', ')}`);
  if (res.noPointer.length) why.push(`click handler without pointer cursor: ${res.noPointer.join(', ')}`);
  if (!expectOk) why.push(`expected ${st.expect}`);
  return why;
}

/**
 * The verdict with the other counter (v8/mycount.js format): over the limit, or a list state
 * whose lists have rows with more than one tap or several kinds of row, or more than the limit
 * outside its lists; invisible (opacity 0) tappables; and the state's `expect`.
 */
function judgeMine(st, r, expectOk) {
  const why = [];
  if (st.list) {
    if (r.outsideLists > LIMIT) why.push(`${r.outsideLists} outside the lists`);
    for (const l of r.lists) {
      if (l.multiTapRows) why.push(`${l.sel}: ${l.multiTapRows} rows with more than one tap`);
      if (l.rowKinds.length > 1) why.push(`${l.sel}: kinds of row ${l.rowKinds.join(' / ')}`);
    }
  } else if (r.count > LIMIT) why.push(`${r.count} > ${LIMIT}`);
  if (r.hiddenTappables.length) why.push(`invisible tappables: ${r.hiddenTappables.join(', ')}`);
  if (!expectOk) why.push(`expected ${st.expect}`);
  return why;
}

/* ------------------------------------------------------------------ run */
function pick(S, names) {
  if (!names.length || names.includes('all')) return S;
  const out = [];
  for (const n of names) {
    if (n.startsWith('url:')) { out.push({ name: n.slice(4).replace(/[^a-z0-9]+/gi, '_').slice(0, 50), url: n.slice(4) }); continue; }
    const m = n.endsWith('*') ? S.filter((s) => s.name.startsWith(n.slice(0, -1))) : S.filter((s) => s.name === n);
    if (!m.length) console.error(`unknown state: ${n} (see --list)`);
    out.push(...m);
  }
  return out;
}

async function runOne(browser, st, cfg, outDir) {
  const [VW, VH] = cfg.vp.split('x').map(Number);
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'nl-NL', colorScheme: cfg.theme });
  if (st.voices) {
    // A device voice for every help language (and Dutch), as on a phone that has them.
    await ctx.addInitScript(() => {
      const fake = ['ar-SA', 'ti-ER', 'fa-IR', 'prs-AF', 'uk-UA', 'tr-TR', 'pl-PL', 'ro-RO', 'bg-BG', 'nl-NL'].map((l) => ({ lang: l, name: l, voiceURI: l, localService: true, default: false }));
      speechSynthesis.getVoices = () => fake;
      // The fakes are plain objects: an utterance takes them without complaint, and nothing plays.
      Object.defineProperty(SpeechSynthesisUtterance.prototype, 'voice', { configurable: true, get() { return null; }, set() {} });
      speechSynthesis.speak = () => {};
    });
  }
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 120)));
  try {
    await page.goto(BASE + st.url, { waitUntil: 'networkidle', timeout: 20000 });
    await settle(page, 900);
    if (st.steps) await st.steps(page);
    await settle(page, 500);
    const res = COUNTER_SRC ? await page.evaluate(`(${COUNTER_SRC})()`) : await page.evaluate(countInPage);
    const expectOk = !st.expect || (await page.locator(st.expect).filter({ visible: true }).count()) > 0;
    const file = st.name.replace(/[^a-z0-9-]+/gi, '_');
    if (outDir && !NO_SHOTS) await page.screenshot({ path: path.join(outDir, `${file}.png`), fullPage: true });
    const why = COUNTER_SRC ? judgeMine(st, res, expectOk) : judge(st, res, expectOk);
    if (errors.length) why.push(`page errors: ${errors.join(' | ')}`);
    const row = { config: cfgName(cfg), state: st.name, url: st.url, pass: why.length === 0, list: Boolean(st.list) || (res.lists ?? []).some((l) => l.tileAll), why, ...res, count: res.counted.length, errors };
    if (outDir) fs.writeFileSync(path.join(outDir, `${file}.json`), JSON.stringify(row, null, 2));
    return row;
  } catch (e) {
    return { config: cfgName(cfg), state: st.name, url: st.url, count: null, pass: false, why: [String(e.message).split('\n')[0]], counted: [], speakers: [], speakerDupes: [], disabled: [] };
  } finally {
    await ctx.close();
  }
}

(async () => {
  if (LIST) { defineStates(CONFIGS[0].lang).forEach((s) => console.log(`${s.name.padEnd(32)} ${s.list ? 'list ' : '     '}${s.url}`)); return; }
  const browser = await playwright.chromium.launch();
  const all = [];
  for (const cfg of CONFIGS) {
    const states = pick(defineStates(cfg.lang), argv);
    const outDir = OUT ? (CONFIGS.length > 1 ? path.join(OUT, cfgName(cfg).replace(/[^a-z0-9@-]+/gi, '_')) : OUT) : null;
    if (outDir) fs.mkdirSync(outDir, { recursive: true });
    if (!AS_JSON) console.log(`\n=== ${cfgName(cfg)} (${states.length} states)`);
    const rows = [];
    for (const st of states) {
      const row = await runOne(browser, st, cfg, outDir);
      rows.push(row);
      if (!AS_JSON) {
        const verdict = row.count === null ? 'ERROR' : !row.pass ? 'FAIL' : row.list ? 'LIST' : 'PASS';
        const shown = row.list && Array.isArray(row.outsideLists) ? row.outsideLists : row.counted;
        const els = row.count === null ? '' : shown.map((c) => `${c.kind === 'answer' ? '[A] ' : c.kind === 'header' ? '[H] ' : c.kind === 'div-handler' ? '[DIV] ' : ''}${c.label}`).join(' | ');
        const extra = [
          row.list && row.lists ? `list ${row.lists.map((l) => `${l.sel}:${l.rows}r`).join(',')}${typeof row.outsideLists === 'number' ? `, ${row.outsideLists} outside` : ''}` : '',
          row.speakers && row.speakers.length ? `speakers ${row.speakers.length}` : '',
          row.helpSpeakers && row.helpSpeakers.length ? `help-say ${row.helpSpeakers.length}` : '',
          row.chrome ? 'chrome' : '',
        ].filter(Boolean).join(', ');
        console.log(`${verdict.padEnd(5)} ${row.state.padEnd(32)} ${String(row.count ?? '-').padStart(3)}  ${els}${extra ? `  (${extra})` : ''}${row.why.length ? `\n      !! ${row.why.join('\n      !! ')}` : ''}`);
      }
    }
    const fail = rows.filter((r) => !r.pass).length;
    if (!AS_JSON) console.log(`--- ${cfgName(cfg)}: ${rows.length} states, ${rows.length - fail} pass (${rows.filter((r) => r.pass && r.list).length} of them checked lists), ${fail} fail.`);
    if (outDir) fs.writeFileSync(path.join(outDir, 'audit.json'), JSON.stringify(rows, null, 2));
    all.push(...rows);
  }
  await browser.close();
  if (AS_JSON) console.log(JSON.stringify(all, null, 2));
  else {
    const fail = all.filter((r) => !r.pass).length;
    console.log(`\nALL: ${all.length} states in ${CONFIGS.length} configuration(s), ${all.length - fail} pass, ${fail} fail. Not counted: bottom nav, lesson ✕, back arrow (.chrome-back), speakers; [A]=answer, [H]=header.`);
  }
  if (FAIL_EXIT && all.some((r) => !r.pass)) process.exitCode = 1;
})();
