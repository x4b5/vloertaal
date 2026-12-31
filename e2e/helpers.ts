import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Helpers for the flow tests (e2e/*.flow.ts). No fixed waits: every step waits for something
 * on screen. A tap that came too soon (the lesson ignores a tap within 300 ms of its footer
 * button changing, and a tile tap while the tiles settle) is simply tapped again.
 */

/** The page's own state, to see whether a tap did something: where, progress, what can be tapped, text. */
function pageSignature(): string {
  const player = document.querySelector('.player');
  return [
    location.href,
    document.querySelector('#root > *')?.className ?? '',
    document.querySelector('.lbar')?.getAttribute('aria-valuenow') ?? '',
    player?.classList.contains('is-answered') ? 'answered' : '',
    document.querySelectorAll('.player-body > .ex-slide button[disabled], .player-body > .ex-slide [aria-disabled="true"]').length,
    // A sentence built word by word: the words placed so far.
    document.querySelectorAll('.player-body > .ex-slide .answer-line .tile-placed').length,
    document.querySelector('.player-foot .btn-go')?.className ?? '',
    (player ?? document.body).textContent?.length ?? 0,
  ].join('|');
}

/** Taps until the page changes (a few tries: see the top of this file). */
export async function tapUntilChanged(page: Page, target: Locator, tries = 8): Promise<void> {
  const before = await page.evaluate(pageSignature);
  for (let i = 0; i < tries; i++) {
    // On a slow machine the first tap may only show after the wait below, and take the button away:
    // a tap again then has nothing to tap, and the page has changed after all.
    if (i === 0) await target.click();
    else await target.click({ timeout: 2000 }).catch(() => {});
    const changed = await page
      .waitForFunction(`(${pageSignature.toString()})() !== ${JSON.stringify(before)}`, undefined, { timeout: 600, polling: 50 })
      .then(() => true, () => false);
    if (changed) return;
  }
  throw new Error('the tap changed nothing');
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/**
 * A learner who did the first run already (help language, sector, country, and the page "use
 * this one phone" read), opening the app: the home. "Wat ken je al?" passed over today, as a learner who said "later".
 */
export async function openAsLearner(page: Page, extra: Record<string, unknown> = {}): Promise<void> {
  // Before the app's own script, once (a reload later keeps what the app saved since): set
  // afterwards, the open app could write its own empty progress over it as the page goes.
  await page.addInitScript(([x, day]) => {
    if (localStorage.getItem('e2e:seeded')) return;
    localStorage.setItem('e2e:seeded', '1');
    localStorage.setItem('vloertaal.access', 'full');
    localStorage.setItem('vloertaal:v1', JSON.stringify({
      onboarded: true, helpLang: 'tr', sector: 'none', country: 'nl', phoneNotice: true, colourAsked: true, completed: {},
      toets: { v: 1, skipped: day, start: day, unitsAt: 0 },
      // "Het verhaal" read already; e2e/story.flow.ts starts it (story: null).
      story: { n: 10, day }, ...x,
    }));
  }, [extra, today()] as const);
  await page.goto('/');
}

/** The saved progress (src/lib/progress.ts). */
export async function progress(page: Page): Promise<{ completed: Record<string, unknown> } & Record<string, unknown>> {
  return page.evaluate(() => JSON.parse(localStorage.getItem('vloertaal:v1') ?? '{}'));
}

/** The lesson's place: steps done (the progress bar). */
export async function lessonPlace(page: Page): Promise<number> {
  return Number(await page.locator('.player-top .lbar').getAttribute('aria-valuenow'));
}

/**
 * One step of a lesson, whatever is on screen: Continue when it is there, otherwise an answer
 * (the first option, a guided match, a sentence built tile by tile, a typed word, speaking said
 * out loud, the speaker of a sound card).
 * Right or wrong does not matter: a mistake comes back once, then the lesson ends.
 */
export async function lessonStep(page: Page): Promise<void> {
  const body = page.locator('.player-body > .ex-slide');
  // The rest halfway "Herhaal vandaag" (src/lib/breather.ts): go on.
  const rest = page.locator('.breather-go');
  if (await rest.isVisible()) return tapUntilChanged(page, rest);
  const go = page.locator('.player-foot .btn-go:not([disabled]):not([aria-disabled="true"])');
  if (await go.isVisible()) return tapUntilChanged(page, go);
  // "Schrijf wat je hoort": a word typed (right or wrong, as above); then Check is Continue's button.
  const typing = body.locator('input.type-input:not([readonly])');
  if ((await typing.isVisible()) && !(await typing.inputValue())) return typing.fill('x');
  // "Zeg het zo" of a tip: a hand points at the speaker; listen first, as a learner does. "Zeg het
  // hardop" starts then, and Continue fills once it is done (src/lib/goHold.ts).
  const hand = body.locator('.tip-speak-hand');
  if (await hand.isVisible()) return body.locator('.tip-speak .speak-glyph').click();
  // "Hoe zeg je het?" in a Klanken lesson: Continue comes after the word's speaker is played.
  for (const sel of ['.say-aloud-instead', '.situation-show', '.klank-step .klank-word .speak']) {
    const b = body.locator(sel);
    if (await b.isVisible()) return tapUntilChanged(page, b);
  }
  const match = body.locator('.match-en:not([disabled])');
  if (await match.count()) {
    // Guided matching: the meaning of the word that is on; a wrong card only shakes.
    const before = await body.locator('.match-en[disabled]').count();
    for (let j = 0; j < (await match.count()); j++) {
      // (The board may finish and go while a card is tapped: then this step is done.)
      if (!(await match.nth(j).click({ timeout: 2000 }).then(() => true, () => false))) return;
      const done = await page
        .waitForFunction((n) => document.querySelectorAll('.player-body > .ex-slide .match-en[disabled]').length > n, before, { timeout: 800 })
        .then(() => true, () => false);
      if (done) return;
    }
    return;
  }
  const build = body.locator('.build-steps[data-nl]');
  if (await build.count()) {
    // Word by word: the tile that is next in the sentence (its first word may be written small).
    const words = ((await build.getAttribute('data-nl')) ?? '').replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean);
    const placed = await body.locator('.answer-line .tile-placed').count();
    for (const word of words.slice(placed)) {
      // Its tile (a long word may have soft hyphens in it); the next place's tiles come in a moment.
      const letters = [...word].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\u00ad?');
      const tile = body.locator('.tile-with-say:not([disabled])').filter({ hasText: new RegExp(`^\\s*${letters}[.,!?]?\\s*$`, 'i') }).first();
      // Placed only when the tiles have settled (a tap right after the last one is dropped): again.
      const before = await body.locator('.answer-line .tile-placed').count();
      for (let i = 0; i < 8; i++) {
        if (!(await tile.click({ timeout: 3000 }).then(() => true, () => false))) return;
        const done = await page
          .waitForFunction((n) => document.querySelectorAll('.player-body > .ex-slide .answer-line .tile-placed').length > n || Boolean(document.querySelector('.player.is-answered')), before, { timeout: 600, polling: 50 })
          .then(() => true, () => false);
        if (done) break;
      }
    }
    return;
  }
  const choice = body.locator('.choice:not([aria-disabled="true"])').first();
  if (await choice.isVisible()) return tapUntilChanged(page, choice);
  // Nothing to tap yet (a screen still coming in, or Continue waiting for "Zeg het hardop" to be
  // done: GO_HOLD_MAX_MS, 15 s, at the longest): wait until something is.
  await expect(page.locator('.breather-go, .player-foot .btn-go:not([disabled]):not([aria-disabled="true"]), .player-body > .ex-slide .choice, .player-body > .ex-slide .tile-with-say, .player-body > .ex-slide .say-aloud-instead, .player-body > .ex-slide .situation-show, .player-body > .ex-slide .klank-step .klank-word .speak, .result-screen').first()).toBeVisible({ timeout: 16_000 });
}

/** Plays the open lesson to its end (the result screen). */
export async function finishLesson(page: Page, maxSteps = 150): Promise<void> {
  const result = page.locator('.result-screen');
  for (let n = 0; n < maxSteps && !(await result.isVisible()); n++) await lessonStep(page);
  await expect(result).toBeVisible();
}

/** Steps on until `n` steps of the lesson are done (the progress bar). */
export async function playSteps(page: Page, n: number): Promise<void> {
  for (let guard = 0; guard < 40 && (await lessonPlace(page)) < n; guard++) await lessonStep(page);
  expect(await lessonPlace(page)).toBeGreaterThanOrEqual(n);
}

/**
 * "Lees je makkelijk in je eigen taal?" comes only when the phone can read the help language aloud
 * (src/lib/readAloud.ts asksReading): answer "Ja" when it is there, else go on to the sector.
 */
export async function answerReadEasy(page: Page): Promise<void> {
  const read = page.locator('.read-easy-screen');
  await page.locator('.read-easy-screen, .sector-group-row').first().waitFor();
  if (await read.count()) await tapUntilChanged(page, read.locator('.max3-card').first());
}
