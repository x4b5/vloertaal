import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Every word picture is drawn once. The groups are spread into one map (src/pictures/words.ts), so
 * when an id is drawn in two files the later file wins and the other drawing is never shown, but it
 * still costs bytes and gets fixed by mistake (5 December 2026: seven such copies were found while
 * the hands were redrawn, e.g. w.pincode in group9 and group14).
 */
describe('word pictures', () => {
  it('draws every id in one place only', () => {
    const files = (dir: string): string[] =>
      readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? files(p) : /\.tsx$/.test(p) ? [p] : [];
      });
    const where = new Map<string, string[]>();
    for (const f of files('src/pictures')) {
      for (const m of readFileSync(f, 'utf8').matchAll(/^ {2}'((?:w|e|be|zg|i)\.[^']+)':\s*(?:\(\)\s*=>|placeholder\()/gm)) {
        where.set(m[1], [...(where.get(m[1]) ?? []), f]);
      }
    }
    const twice = [...where].filter(([, fs]) => fs.length > 1).map(([id, fs]) => `${id}: ${fs.join(', ')}`);
    expect(twice).toEqual([]);
    expect(where.size).toBeGreaterThan(1500);
  });
});
