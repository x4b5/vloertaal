import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { clipKey, createWordTimes, packTimes } from '../src/lib/clipWordTimes';

/*
 * The times measured in each recording (scripts/voices/word-times.py, 30 November 2026) live in one
 * small file per voice: public/audio-el/<voice>/word-times.json. src/lib/clipWordTimes.ts fetches a
 * voice's file once, the first time one of its clips plays, and then knows the times of every clip.
 */

const HELLO = './audio-el/thijmen/s.hello.1.mp3';
const FILE = { 's.hello.1': [[0, 280], [860, 940], [940, 1080], [1080, 1500]] };

/** A made-up network: answers per address, and counts what was asked. */
function net(answers: Record<string, unknown>) {
  const asked: string[] = [];
  const fetchJson = async (url: string): Promise<unknown> => {
    asked.push(url);
    if (!(url in answers)) throw new Error('404');
    const a = answers[url];
    if (a instanceof Error) throw a;
    return a;
  };
  return { asked, fetchJson };
}

const settle = () => new Promise((r) => setTimeout(r, 0));

describe('clipKey: which voice and which clip a recording is', () => {
  it('reads them from the address the clip plays from', () => {
    expect(clipKey(HELLO)).toEqual({ voice: 'thijmen', id: 's.hello.1' });
  });

  it('knows nothing of another address (the phone voice, a help clip)', () => {
    expect(clipKey('./audio-help/en/x.mp3')).toBeUndefined();
    expect(clipKey('')).toBeUndefined();
  });
});

describe('createWordTimes: the measured times per clip', () => {
  it('knows nothing before the voice\'s file came', () => {
    const { fetchJson } = net({ './audio-el/thijmen/word-times.json': FILE });
    expect(createWordTimes(fetchJson).pairsFor(HELLO)).toBeUndefined();
  });

  it('fetches the voice\'s file once and then knows its clips', async () => {
    const n = net({ './audio-el/thijmen/word-times.json': FILE });
    const store = createWordTimes(n.fetchJson);
    store.prepare(HELLO);
    store.prepare('./audio-el/thijmen/s.hello.2.mp3');
    await settle();
    expect(store.pairsFor(HELLO)).toEqual(FILE['s.hello.1']);
    expect(store.pairsFor('./audio-el/thijmen/s.hello.2.mp3')).toBeUndefined();
    expect(n.asked).toEqual(['./audio-el/thijmen/word-times.json']);
  });

  it('a voice without a file (not measured yet): nothing, and the light guesses', async () => {
    const n = net({});
    const store = createWordTimes(n.fetchJson);
    store.prepare('./audio-el/hans/s.hello.1.mp3');
    await settle();
    expect(store.pairsFor('./audio-el/hans/s.hello.1.mp3')).toBeUndefined();
  });

  it('tries again at a later clip when the file did not come (offline)', async () => {
    const n = net({ './audio-el/thijmen/word-times.json': new Error('offline') });
    const store = createWordTimes(n.fetchJson);
    store.prepare(HELLO);
    await settle();
    store.prepare(HELLO);
    await settle();
    expect(n.asked).toHaveLength(2);
  });

  it('keeps only entries that look like times: a broken file never breaks the light', async () => {
    const broken = { 's.hello.1': FILE['s.hello.1'], 's.hello.2': 'oops', 's.hello.3': [[0, 'x']], 'c.hello.a': [[0, 140], [140, 400]] };
    const n = net({ './audio-el/thijmen/word-times.json': broken });
    const store = createWordTimes(n.fetchJson);
    store.prepare(HELLO);
    await settle();
    expect(store.pairsFor(HELLO)).toEqual(FILE['s.hello.1']);
    expect(store.pairsFor('./audio-el/thijmen/s.hello.2.mp3')).toBeUndefined();
    expect(store.pairsFor('./audio-el/thijmen/s.hello.3.mp3')).toBeUndefined();
    expect(store.pairsFor('./audio-el/thijmen/c.hello.a.mp3')).toEqual([[0, 140], [140, 400]]);
  });

  it('a file that is no object at all: nothing', async () => {
    const n = net({ './audio-el/thijmen/word-times.json': [1, 2, 3] });
    const store = createWordTimes(n.fetchJson);
    store.prepare(HELLO);
    await settle();
    expect(store.pairsFor(HELLO)).toBeUndefined();
  });
});

describe('packTimes: the short form in the build', () => {
  it('a word is its length, a silence before it a negative number', () => {
    expect(packTimes([[0, 140], [220, 600]])).toEqual([7, -4, 19]);
  });

  it('keeps times that do not fit the steps of 20 ms as they are', () => {
    expect(packTimes([[0, 145]])).toEqual([[0, 145]]);
  });

  it('gives back every measured time of every voice exactly', async () => {
    for (const voice of readdirSync('public/audio-el', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
      let text: string;
      try { text = readFileSync(`public/audio-el/${voice}/word-times.json`, 'utf8'); } catch { continue; }
      const long = JSON.parse(text) as Record<string, [number, number][]>;
      const store = createWordTimes(net({ [`./audio-el/${voice}/word-times.json`]: Object.fromEntries(Object.entries(long).map(([id, v]) => [id, packTimes(v)])) }).fetchJson);
      store.prepare(`./audio-el/${voice}/x.mp3`);
      await settle();
      const back = Object.fromEntries(Object.keys(long).map((id) => [id, store.pairsFor(`./audio-el/${voice}/${id}.mp3`)]));
      expect(back).toEqual(long);
    }
  });
});
