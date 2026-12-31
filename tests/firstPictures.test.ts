import { beforeAll, describe, expect, it } from 'vitest';
import { units } from '../src/content/curriculum';
import { routeOrder } from '../src/lib/route';
import { loadFirstPictures, loadPictures, pictures, picturesHere } from '../src/pictures';
import { FIRST_PICTURE_TOPICS, firstPicturesEnough } from '../src/pictures/firstTopics';
import first from '../src/pictures/wordsFirst';
import words from '../src/pictures/words';

describe('the small first file of word pictures (src/pictures/wordsFirst.ts)', () => {
  beforeAll(async () => {
    await loadFirstPictures();
  });

  it('has every picture of the first topics', () => {
    const ids = units.filter((u) => FIRST_PICTURE_TOPICS.includes(u.id)).flatMap((u) => u.lessons.flatMap((l) => l.words)).filter((w) => words[w.id]).map((w) => w.id);
    expect(ids.length).toBeGreaterThan(40);
    expect(ids.filter((id) => !first[id])).toEqual([]);
  });

  it('is what the route begins with', () => {
    expect(FIRST_PICTURE_TOPICS).toContain(routeOrder('none')[0].id);
  });

  it('comes first, then all the pictures', async () => {
    expect(picturesHere()).toBe('first');
    expect(pictures['w.hallo']).toBeTruthy();
    expect(pictures['w.helm']).toBeUndefined();
    await loadPictures();
    expect(picturesHere()).toBe('all');
    expect(pictures['w.helm']).toBeTruthy();
  });

  it('is enough for a learner of the first topics only', () => {
    expect(firstPicturesEnough({})).toBe(true);
    expect(firstPicturesEnough({ 'l.hello': {} }, 'l.pronouns')).toBe(true);
    expect(firstPicturesEnough({ 'l.hello': {} }, 'l.gear')).toBe(false);
    expect(firstPicturesEnough({ 'l.gear': {} })).toBe(false);
  });
});
