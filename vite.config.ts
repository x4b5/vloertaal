/// <reference types="vitest/config" />
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin, type Rolldown } from 'vite';
import react from '@vitejs/plugin-react';
// The lesson texts before any file of the course: the site pages read them (src/content/lessonTextsNode.ts).
import './src/content/lessonTextsNode';
import { beInventoryLean } from './scripts/beInventoryLean';
import { beLangSplit } from './scripts/beLangSplit';
import { workSectorSplit } from './scripts/workSectors';
import { UPCOMING, UPDATES } from './src/content/updates';
import { updatesPage } from './src/lib/updatesPage';
import { INTRO_QUESTIONS } from './src/content/intro';
import { introPage } from './src/lib/introPage';
import { THEME_BAR } from './src/lib/theme';
import { hreflangLinks, LANG_PAGES, langPage } from './src/lib/langPages';
import { LEARN_PAGES, learnPage, WORD_PAGES, wordsPage } from './src/lib/learnPages';
import { askPage, coachPage } from './src/lib/coachPage';
import { rulesPage, SECTOR_PAGES, sectorPage } from './src/lib/sectorPages';
import { notFoundPage, siteLinks } from './src/lib/siteLinks';
import { belgiumPage, faqScript, llmsTxt } from './src/lib/geoPages';
import { privacyPage } from './src/lib/privacyPage';
import { PRIVACY_SHORT_PAGES, privacyShortPage } from './src/lib/privacyShortPage';
import { SITE_CSS } from './src/lib/plainPage';
import { groepPage } from './src/lib/groepPage';
import { briefjeFiles } from './src/lib/briefjePage';
import { RULES_TOPIC_PAGES, rulesTopicPage } from './src/lib/rulesPages';
import { sitemap } from './src/lib/sitemap';
import { TIP_PAGES, tipPage, tipsIndexPage } from './src/lib/tipPages';
import { TOPIC_PAGES, topicPage, topicsIndexPage } from './src/lib/topicPages';
import { TRAINING_PAGES, trainingPage, trainingSectorPage } from './src/lib/trainingPages';
import { packVoices } from './src/lib/voicesIndex';
import { packTimes } from './src/lib/clipWordTimes';
import { SAY_JS_FILE, useRecordings } from './src/lib/wordMedia';
import { langTag, languageMeta, NL_META } from './src/i18n/meta';
import { uiEn, type LangCode } from './src/i18n/types';
import { packText } from './src/lib/pageTexts';

/**
 * The app's stylesheet does not block the first paint: index.html's inline splash (logo, ink on
 * kraft) shows while it loads on a slow connection. src/main.tsx waits for it before React renders.
 */
function nonBlockingCss(): Plugin {
  return {
    name: 'vloertaal-non-blocking-css',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) =>
        html.replace(/<link rel="stylesheet"((?:(?!>)[^])*?) href="(\.\/assets\/[^"]+\.css)"([^>]*)>/g,
          (_m, a: string, href: string, b: string) => `<link rel="stylesheet"${a} href="${href}"${b} data-app-css media="print" onload="this.media='all'" onerror="this.dataset.failed='1'"><noscript><link rel="stylesheet" href="${href}"></noscript>`),
    },
  };
}

/**
 * The app's start file did not come (assets/index-*.js or a file it imports, e.g. the vendor file:
 * a connection that drops right after the page came, a page from the network whose files the
 * phone does not have): nothing of React runs, so until 29 November 2026 index.html's splash
 * stayed up without a word or a button. Now the splash says so as src/components/Splash.tsx does
 * ("Niet geladen. Is er internet?" in Dutch and the help language, from src/i18n/meta.ts) with its
 * "Try again" button, and reloads by itself when the phone is back online. A few lines in
 * index.html, run only when the start file fails (the script's onerror).
 *
 * The start file came but broke while it ran, before React drew anything (1 December 2026: an old
 * browser that cannot read a line of it, a module that throws at load): the same splash with
 * "Er ging iets mis. Je voortgang is bewaard." (src/components/Splash.tsx CrashedScreen) and the
 * same button. Only an error of one of the app's own files (/assets/) counts, and only until
 * src/main.tsx draws its first screen (window.vloertaalDrawn): after that its own screens take over.
 */
export function bootRetryScript(): string {
  const t = (m: { code: string; dir: string; ui: { loadFailed: string; retry: string } }, crashed: string) => [m.ui.loadFailed, m.ui.retry, langTag(m.code), m.dir, crashed];
  const texts = Object.fromEntries([
    ...languageMeta.map((m) => [m.code, t(m, packText(m.code as LangCode).ui('crashed'))]),
    [NL_META.code, t(NL_META, 'Er ging iets mis. Je voortgang is bewaard.')],
  ]);
  texts.en = [uiEn.loadFailed, uiEn.retry, 'en', 'ltr', uiEn.crashed];
  // Splash.tsx: the RestartIcon (src/components/Icons.tsx) at 28 px.
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.6 12a7.4 7.4 0 1 0 2.2-5.3M6.4 2.8v4.4h4.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return `<script>function vloertaalBootFailed(k){try{var s=document.querySelector('.boot-splash');if(!s||s.querySelector('.boot-retry'))return;var p=null;try{p=JSON.parse(localStorage.getItem('vloertaal:v1')||'null')}catch(e){}var T=${JSON.stringify(texts)},c=p&&p.helpLang,n=T.nl,h=c==='nl'?null:T[c]||T.en,q=document.createElement('p'),b=document.createElement('button'),l=n[1]+(h?' · '+h[1]:''),r=function(){location.reload()},line=function(x){var e=document.createElement('span');e.lang=x[2];e.dir=x[3];e.textContent=x[k?4:0];q.appendChild(e)};s.removeAttribute('aria-busy');q.className='boot-failed';q.setAttribute('role','alert');line(n);if(h)line(h);b.type='button';b.className='boot-retry';b.setAttribute('aria-label',l);b.title=l;b.innerHTML=${JSON.stringify(icon)};b.onclick=r;s.appendChild(q);s.appendChild(b);window.addEventListener('online',r)}catch(e){}}window.addEventListener('error',function(e){if(!window.vloertaalDrawn&&/\\/assets\\//.test(e&&e.filename||''))vloertaalBootFailed(1)})</script>`;
}

function bootRetry(): Plugin {
  return {
    name: 'vloertaal-boot-retry',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replace(/<script type="module" crossorigin src="\.\/assets\/index-[\w-]+\.js"><\/script>/, (tag) => `${bootRetryScript()}${tag.replace('></script>', ' onerror="vloertaalBootFailed()"></script>')}`),
    },
  };
}

/**
 * The screens loaded when needed (src/lazyScreens.tsx: import() of a src/components/ file) are
 * named in index.html, as `<link rel="vloertaal-screen" href="…">`: a list the browser does not
 * fetch (the start stays as small as it can be; the app loads them itself when the phone is idle),
 * while the service worker keeps them with the app (public/sw.js takes every href of the page) and
 * "Lessen bewaren" saves them (src/lib/offline.ts, shellUrls). So a screen not opened yet still
 * opens offline. Each with the files only it needs; not the help languages' files (src/i18n).
 */
export function screenChunkFiles(bundle: Record<string, { type: string; fileName: string; isEntry?: boolean; isDynamicEntry?: boolean; facadeModuleId?: string | null; imports?: string[] }>): string[] {
  const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
  const walk = (file: string, into: Set<string>) => {
    if (into.has(file)) return;
    into.add(file);
    for (const dep of bundle[file]?.imports ?? []) walk(dep, into);
  };
  const main = new Set<string>();
  for (const c of chunks) if (c.isEntry) walk(c.fileName, main);
  const screens = new Set<string>();
  for (const c of chunks)
    if (c.isDynamicEntry && c.facadeModuleId && /[\\/]src[\\/]components[\\/]/.test(c.facadeModuleId)) walk(c.fileName, screens);
  return [...screens].filter((f) => !main.has(f)).sort();
}

function lazyScreenLinks(): Plugin {
  return {
    name: 'vloertaal-lazy-screen-links',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html, ctx) => {
        if (!ctx.bundle) return html;
        // With their own stylesheets (e.g. src/fit.css): without its sheet a file does not load offline.
        const files = screenChunkFiles(ctx.bundle);
        const sheets = files.flatMap((f) => {
          const c = ctx.bundle![f] as { viteMetadata?: { importedCss?: Set<string> } } | undefined;
          return [...(c?.viteMetadata?.importedCss ?? [])];
        });
        const links = [...new Set([...files, ...sheets])].map((f) => `<link rel="vloertaal-screen" href="./${f}">`).join('');
        // And what a returning learner's first screen needs, asked for right away (bootPreloadScript).
        return html.replace('</head>', `${links}${bootPreloadScript(ctx.bundle)}</head>`);
      },
    },
  };
}

/**
 * A returning learner's first screen waits for their help language's file and the word pictures
 * (src/main.tsx), which the app only asks for once its main file has loaded and run. A few lines
 * in index.html ask for those right away instead, next to the main file (modulepreload), when
 * this phone's progress says which language: one wait instead of two in a row on a slow
 * connection. The lesson texts of the work and sector units (src/content/lessonTexts.ts) for every
 * visitor: every screen waits for them. The names come from this build.
 */
export function bootPreloadScript(bundle: Record<string, { type: string; fileName: string; facadeModuleId?: string | null }>): string {
  const packs: Record<string, string> = {};
  const pictures: string[] = [];
  // The lesson texts (src/content/lessonTexts.ts): every screen waits for them, a new visitor's too.
  let texts = '';
  for (const c of Object.values(bundle)) {
    if (c.type !== 'chunk' || !c.facadeModuleId) continue;
    const pack = c.facadeModuleId.match(/[\\/]src[\\/]i18n[\\/]packs[\\/]([a-z]+)\.ts$/);
    if (pack) packs[pack[1]] = `./${c.fileName}`;
    // The first topics' pictures (wordsFirst.ts) and all the others (wordsRest.ts).
    if (/[\\/]src[\\/]pictures[\\/]words(First|Rest)\.tsx?$/.test(c.facadeModuleId)) pictures.push(`./${c.fileName}`);
    if (/[\\/]src[\\/]content[\\/]work\.ts$/.test(c.facadeModuleId)) texts = `./${c.fileName}`;
  }
  // Also the learner's look and text size, before the first paint (src/lib/theme.ts and
  // textSize.ts again, small): a dark theme must not flash light while the app file loads, and a
  // new visitor on a dark phone gets light at once (light is the default, src/lib/progress.ts).
  // The saved colour (Zand = light unless the save says otherwise); before themeVersion 3 only
  // dark survives, and "follow the phone" only when chosen since light became the default.
  const look = `var d=document.documentElement,q=p||{},B=${JSON.stringify(THEME_BAR)},v=q.themeVersion===3,t=v&&q.theme==='auto'?'auto':v&&B.hasOwnProperty(q.theme)?q.theme:q.theme==='dark'?'dark':'light';if(t==='auto'){delete d.dataset.theme}else{d.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content',B[t])})}if(q.textSize==='large'||q.textSize==='xl')d.dataset.text=q.textSize`;
  return `<script>try{var p=JSON.parse(localStorage.getItem('vloertaal:v1')||'null'),f=${JSON.stringify(packs)},a=function(h){if(!h)return;var l=document.createElement('link');l.rel='modulepreload';l.href=h;document.head.appendChild(l)};${look};a(${JSON.stringify(texts)});if(p&&p.onboarded){a(f[p.helpLang]);${JSON.stringify(pictures)}.forEach(a)}}catch(e){}</script>`;
}

/** vloertaal.nl/nieuw: "Wat is er nieuw?" ("Binnenkort" first), a plain page made from src/content/updates.ts. */
function updatesPagePlugin(): Plugin {
  return {
    name: 'vloertaal-updates-page',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'nieuw/index.html', source: updatesPage(UPDATES, UPCOMING) });
    },
  };
}

/** vloertaal.nl/intro: three questions and why Vloertaal exists, made from src/content/intro.ts. */
function introPagePlugin(): Plugin {
  return {
    name: 'vloertaal-intro-page',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'intro/index.html', source: introPage(INTRO_QUESTIONS) });
    },
  };
}

/**
 * vloertaal.nl/pl, /ar, /uk … /en: what Vloertaal is, in each help language (src/lib/langPages.ts);
 * /bouw, /logistiek … and /werkregels in Dutch (src/lib/sectorPages.ts); /onderwerpen and a page per
 * topic (src/lib/topicPages.ts); the workplace tips per language, /pl/tip/… (src/lib/tipPages.ts);
 * learning Dutch and word lists per language, /nederlands-leren and /pl/learn-dutch/… (src/lib/learnPages.ts); /voor-begeleiders and its /groep (src/lib/groepPage.ts); /belgie and /llms.txt (src/lib/geoPages.ts);
 * a 404 page; and the sitemap that lists them all (src/lib/sitemap.ts).
 */
function langPagesPlugin(): Plugin {
  return {
    name: 'vloertaal-lang-pages',
    apply: 'build',
    generateBundle() {
      // The plain pages' shared stylesheet (src/lib/plainPage.ts SITE_CSS).
      this.emitFile({ type: 'asset', fileName: SITE_CSS.fileName, source: SITE_CSS.source });
      this.emitFile({ type: 'asset', fileName: SAY_JS_FILE.fileName, source: SAY_JS_FILE.source });
      // (The word lists play the app's recordings.)
      useRecordings(JSON.parse(readFileSync(resolve(import.meta.dirname, 'public/audio-el/voices.json'), 'utf8')));
      for (const p of LANG_PAGES) this.emitFile({ type: 'asset', fileName: `${p.code}/index.html`, source: langPage(p.code) });
      for (const p of LANG_PAGES) this.emitFile({ type: 'asset', fileName: `${p.code}/tip/index.html`, source: tipsIndexPage(p.code) });
      for (const t of TIP_PAGES) this.emitFile({ type: 'asset', fileName: `${t.path.slice(1)}index.html`, source: tipPage(t.code, t.tip) });
      for (const p of LEARN_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: learnPage(p.code) });
      for (const p of WORD_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: wordsPage(p.code, p.topic) });
      for (const p of SECTOR_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: sectorPage(p.id) });
      this.emitFile({ type: 'asset', fileName: 'werkregels/index.html', source: rulesPage() });
      this.emitFile({ type: 'asset', fileName: 'belgie/index.html', source: belgiumPage() });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
      this.emitFile({ type: 'asset', fileName: 'privacy/index.html', source: privacyPage() });
      for (const p of PRIVACY_SHORT_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: privacyShortPage(p.code) });
      for (const p of RULES_TOPIC_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: rulesTopicPage(p) });
      this.emitFile({ type: 'asset', fileName: 'voor-begeleiders/index.html', source: coachPage() });
      for (const p of TRAINING_PAGES) this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}index.html`, source: p.id ? trainingSectorPage(p.id) : trainingPage() });
      this.emitFile({ type: 'asset', fileName: 'meekijken/index.html', source: askPage() });
      this.emitFile({ type: 'asset', fileName: 'groep/index.html', source: groepPage() });
      for (const f of briefjeFiles()) this.emitFile({ type: 'asset', ...f });
      for (const t of TOPIC_PAGES) this.emitFile({ type: 'asset', fileName: `${t.path.slice(1)}index.html`, source: topicPage(t) });
      this.emitFile({ type: 'asset', fileName: 'onderwerpen/index.html', source: topicsIndexPage() });
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFoundPage() });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
    },
    // The start page names its other languages (hreflang) and links to every page, from the same lists.
    transformIndexHtml: {
      order: 'post',
      handler: (html) => html.replace('</head>', `${hreflangLinks()}\n${faqScript()}\n</head>`).replace('</body>', `${siteLinks()}\n</body>`),
    },
  };
}

/**
 * The recorded-voice index in its short form (src/lib/voicesIndex.ts), as assets/voices-<hash>.json:
 * a new name only when a recording changes, so a phone keeps it like the app's other files (it was
 * public/audio-el/voices.json, 107 kB gz, under the same name for every version). index.html names
 * it (`<link rel="vloertaal-voices" …>`, which the browser does not fetch by itself): the app reads
 * it from there (src/lib/audio.ts voicesIndexUrl) and the service worker keeps it with the app (every
 * href of the page). public/audio-el/voices.json stays as it is: the long form, for the scripts that
 * record the voices, the tests, and the development server (voicesIndexUrl without the link).
 *
 * The long form is no longer copied into dist (29 November 2026): 1.1 MB (263 kB gz) that no build
 * since 8 November asks for. Only an app of before then read it; such an app updates itself when it
 * opens (public/sw.js: the new worker installs and takes over, src/lib/appUpdate.ts reloads into the
 * new version at the first calm moment), and until then a line without its index is read by the
 * phone's own voice, as a line not recorded yet. Nothing else on the site reads it (the scripts and
 * tests read public/).
 */
function voicesIndexFile(): Plugin {
  let publicDir = 'public';
  let outDir = 'dist';
  return {
    name: 'vloertaal-voices-index',
    apply: 'build',
    configResolved(config) {
      publicDir = config.publicDir;
      outDir = resolve(config.root, config.build.outDir);
    },
    // After the public folder is copied (as swBuild): the long form out of dist again.
    closeBundle() {
      rmSync(resolve(outDir, 'audio-el/voices.json'), { force: true });
    },
    buildStart() {
      const file = resolve(publicDir, 'audio-el/voices.json');
      if (existsSync(file)) this.emitFile({ type: 'asset', name: 'voices.json', source: JSON.stringify(packVoices(JSON.parse(readFileSync(file, 'utf8')))) });
    },
    transformIndexHtml: {
      order: 'post',
      handler: (html, ctx) => {
        const file = Object.keys(ctx.bundle ?? {}).find((f) => /^assets\/voices-[\w-]+\.json$/.test(f));
        return file ? html.replace('</head>', `<link rel="vloertaal-voices" href="./${file}"></head>`) : html;
      },
    },
  };
}

/** The measured word times of each voice in their short form (src/lib/clipWordTimes.ts); public/ keeps the long one. */
function wordTimesFile(): Plugin {
  let outDir = 'dist';
  return {
    name: 'vloertaal-word-times',
    apply: 'build',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir); },
    closeBundle() {
      const dir = resolve(outDir, 'audio-el');
      if (!existsSync(dir)) return;
      for (const voice of readdirSync(dir)) {
        const file = resolve(dir, voice, 'word-times.json');
        if (!existsSync(file)) continue;
        const long = JSON.parse(readFileSync(file, 'utf8')) as Record<string, [number, number][]>;
        writeFileSync(file, JSON.stringify(Object.fromEntries(Object.entries(long).map(([id, v]) => [id, packTimes(v)]))));
      }
    },
  };
}

/**
 * Files of public/ that are there for the scripts and tests only, so no page asks for them: out of
 * dist after the public folder is copied (as voicesIndexFile does with the long voice index). The
 * lists of lines to record (public/audio/clips.json, made by `npm run clips` and by the tests on a
 * developer's checkout: 64 kB gz more dist there; scripts/list-help-clips.ts's
 * audio-help/clips.json, while the app reads audio-help/manifest.json), and the sources of the
 * icons (scripts/icons/make-icons.cjs; the pages and the manifest name icon.svg and the PNGs).
 * 29 November 2026.
 */
export const NOT_IN_DIST = ['audio/clips.json', 'audio-help/clips.json', 'icon-maskable.svg'];

function notInDist(): Plugin {
  let outDir = 'dist';
  return {
    name: 'vloertaal-not-in-dist',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      for (const f of NOT_IN_DIST) rmSync(resolve(outDir, f), { force: true });
      // (public/audio/ holds nothing else: no empty folder left behind.)
      try { rmdirSync(resolve(outDir, 'audio')); } catch { /* not there, or not empty */ }
    },
  };
}

/**
 * The service worker of this build (public/sw.js): its BUILD (a hash of every file the build
 * writes, so the same code gives the same worker) and FILES (the hashed files under assets/). So
 * sw.js changes with each deploy that changes the app: the browser installs the new worker, which
 * keeps this build's files and removes the old build's cache.
 */
export function swSource(sw: string, files: { fileName: string; source: string | Uint8Array }[]): string {
  const hash = createHash('sha256');
  for (const f of [...files].sort((a, b) => a.fileName.localeCompare(b.fileName))) hash.update(f.fileName).update(f.source);
  const assets = files.map((f) => f.fileName).filter((f) => f.startsWith('assets/')).sort();
  return sw
    .replace(/^const BUILD = '[^']*';$/m, `const BUILD = '${hash.digest('hex').slice(0, 12)}';`)
    .replace(/^const FILES = \[\];$/m, `const FILES = ${JSON.stringify(assets.map((f) => `./${f}`))};`);
}

/**
 * version.txt next to the site: this build's commit (buildVersion), one line. The check after each
 * deploy (.github/workflows/live.yml) reads it to see that vloertaal.nl really runs the new main:
 * from 23 to 26 November 2026 the site did not update for four days without anyone noticing
 * (docs/livegang.md). Not cached long: public/_headers gives every page "no-cache".
 */
function versionFile(): Plugin {
  return {
    name: 'version-file',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.txt', source: `${buildVersion()}\n` });
    },
  };
}

function swBuild(): Plugin {
  let files: { fileName: string; source: string | Uint8Array }[] = [];
  let outDir = 'dist';
  return {
    name: 'vloertaal-sw-build',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    generateBundle(_options, bundle) {
      files = Object.values(bundle).map((f) => ({ fileName: f.fileName, source: f.type === 'chunk' ? f.code : f.source }));
    },
    // After the public folder is copied: its sw.js gets this build's id and files.
    closeBundle() {
      const file = resolve(outDir, 'sw.js');
      if (existsSync(file)) writeFileSync(file, swSource(readFileSync(file, 'utf8'), files));
    },
  };
}

const isCommit = (s: string | undefined): s is string => Boolean(s && /^[0-9a-f]{7,40}$/i.test(s));
/** The commit the host names in the build's environment, where it does (none is known for statichost yet; Vercel's while it still builds). */
const COMMIT_VARS = ['COMMIT_SHA', 'GIT_COMMIT', 'VERCEL_GIT_COMMIT_SHA'] as const;

/**
 * Which build this is: "Versie …" in About and in a tester's report (src/lib/report.ts). The short
 * commit hash from git (statichost builds a checkout of main, as `npm run build` here does), else a
 * commit the host gives in the environment (COMMIT_VARS), else "dev". Until 4 November 2026 only
 * Vercel's variable was read, so every build on statichost said "Versie dev".
 */
export function buildVersion(
  git: () => string = () => execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }),
  env: Record<string, string | undefined> = process.env,
): string {
  try {
    const hash = git().trim();
    if (isCommit(hash)) return hash.toLowerCase();
  } catch {
    // No git here (a copy without .git, or no git installed): the environment, else "dev".
  }
  const sha = COMMIT_VARS.map((k) => env[k]?.trim()).find(isCommit);
  return sha ? sha.slice(0, 7).toLowerCase() : 'dev';
}

/**
 * What goes in assets/vendor-*.js, a file of the start that stays the same from one deploy to the
 * next: React (react, react-dom, scheduler) and the picture kit (src/pictures/kit.tsx, which imports
 * no app code for this). With them in the app's own file, a phone downloaded them again after each
 * deploy (often several a day). A test (tests/stableChunk.test.ts) and two builds in a row show the
 * file keeps its name. The owner's request, 4 November 2026.
 */
export const STABLE_CHUNK = /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]|[\\/]src[\\/]pictures[\\/](kit|hand)\.tsx$/;

/**
 * A build warning about a dynamic import fails the build. Such an import that does not split (the
 * file is also imported statically somewhere: INEFFECTIVE_DYNAMIC_IMPORT) put the whole logbook back
 * in the start file for days (31 October 2026) with only a line in the build output; an import()
 * the build cannot follow (vite:dynamic-import-vars) is a file that will not load. Other logs go on
 * as before. (Vite only prints a log of level "error", so this throws.) Guarded in CI next to the
 * size limits (scripts/bundle-size.mjs). The owner's request, 4 November 2026.
 */
export const failOnDynamicImportWarnings: NonNullable<Rolldown.InputOptions['onLog']> = (level, log, handler) => {
  if (level === 'warn' && (/DYNAMIC_IMPORT/.test(log.code ?? '') || /dynamic-import/.test(log.plugin ?? '')))
    throw new Error(`${log.code ?? log.plugin}: ${log.message}\n(vite.config.ts failOnDynamicImportWarnings: a dynamic import that does not work as one fails the build.)`);
  handler(level, log);
};

// Relative base so the build works on GitHub Pages or any sub-path.
export default defineConfig({
  base: './',
  // Which build a learner and a tester's report see (buildVersion).
  // And the day it was built ("Versie 9 november 2026 · abc1234"): a coach can tell at a glance
  // whether a phone runs the newest version (feedback from a job coach, November 2026).
  define: {
    'import.meta.env.VITE_BUILD': JSON.stringify(buildVersion()),
    'import.meta.env.VITE_BUILD_DATE': JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  css: {
    lightningcss: {
      // The CSS minifier writes media queries the old way, (max-width: 380px), never (width<=380px)
      // as it would for build.cssTarget: iOS before 16.4 and Chrome before 104 skip such a query
      // whole, so every small-screen rule would be lost on a 320 px iPhone SE. 448 is Lightning
      // CSS's Features.MediaQueries (range, interval and custom media); tests/oldPhones.test.ts.
      include: 448,
    },
  },
  // `npm test`: only this checkout's tests (not the copies in .claude/worktrees), and time for the
  // tests that walk all the content on a busy machine (5 s was too tight: tests/exercises.test.ts).
  // 15 -> 60 s (23 November 2026): with the new lessons some tests that walk every lesson take 12-15 s
  // on a fast machine (tests/pictures.test.ts "no picture choice ever targets ... an abstract word",
  // 14.4 s), and the build on statichost.eu runs `npm test` first on a slower one: a test over its
  // time stops the build, and the site stays at the old version (from #398 on, the site did not update).
  // hookTimeout the same (5 December 2026): a beforeAll that loads every picture (tests/motionPictures.test.ts)
  // took over the default 10 s next to tests/pictures.test.ts on a busy machine, and its file failed.
  test: { exclude: ['.claude/**', 'node_modules/**', 'dist/**'], testTimeout: 60000, hookTimeout: 60000, setupFiles: ['tests/setup.locale.ts', 'tests/setup.tips.ts'] },
  plugins: [react(), beInventoryLean(), beLangSplit(), workSectorSplit(), nonBlockingCss(), bootRetry(), lazyScreenLinks(), voicesIndexFile(), notInDist(), updatesPagePlugin(), introPagePlugin(), langPagesPlugin(), swBuild(), versionFile(), wordTimesFile()],
  build: {
    // Old, cheap phones (Android 7–10 with an old Chrome or Samsung Internet, iPhones on iOS 13–15):
    // Vite's own default is 'baseline-widely-available' (Chrome 111, iOS 16.4), whose ?. ?? ??= and
    // class fields such a phone cannot parse: the whole app file would fail, the splash stays up.
    // Guarded by tests/oldPhones.test.ts.
    target: ['es2019', 'chrome70', 'safari13', 'ios13', 'firefox78', 'edge79'],
    // The CSS keeps Vite's own default list: for these old targets Lightning CSS would turn every
    // margin-inline, inset-inline-end … into left/right picked by :lang() (twice the file), and an
    // element with dir="rtl" but no RTL lang (src/components/Route.tsx) would then be laid out
    // left-to-right on every phone, new ones too. Old phones get fallbacks in styles.css instead.
    cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    rolldownOptions: {
      onLog: failOnDynamicImportWarnings,
      output: {
        codeSplitting: {
          // Everything the start needs in one file (index-*.js): without this, the code shared by the
          // start and a screen loaded later (src/lazyScreens.tsx) or a help language's file would be cut
          // into many small files the start must fetch too, one more request each on a slow connection.
          // (First React and the picture kit, in their own file that does not change: STABLE_CHUNK.)
          groups: [{ name: 'vendor', test: STABLE_CHUNK, priority: 1 }, { name: 'index', tags: ['$initial'] }],
        },
      },
    },
  },
});
