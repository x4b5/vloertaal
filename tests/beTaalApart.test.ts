import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BY_NL } from '../src/content/taalBe/files';
import { beTaalFiles, beTaalLoaded, beTaalUnitIds } from '../src/content/taalBe';

/**
 * The Belgian lessons and tips (src/content/taalBe/units) are a file of their own, loaded only for
 * a learner in Belgium (src/content/taalBe loadBeTaal; the owner's choice of 6 December 2026: they
 * were about 24 kB gz of every learner's start file).
 */

/** Every file of the app under src/, as a path relative to the repository. */
function appFiles(dir = 'src'): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return p === 'src/dev' ? [] : appFiles(p);
    return /\.(ts|tsx)$/.test(f) && !f.endsWith('.d.ts') ? [p] : [];
  });
}

describe('the Belgian lessons load apart from the start', () => {
  it('only their loader (and the Node shortcut) imports their file; nothing else imports a unit of it', () => {
    const allowed = new Set(['src/content/taalBe/index.ts', 'src/content/lessonTextsNode.ts']);
    const importsFiles = /(?:from|import\()\s*['"](?:\.\/files|[^'"]*taalBe\/files)['"]/;
    const fileUsers = appFiles().filter((f) => !allowed.has(f) && importsFiles.test(readFileSync(f, 'utf8')));
    expect(fileUsers).toEqual([]);
    // A unit file is read through ./files.ts only (not by the other files of src/content/taalBe,
    // not from elsewhere in the app).
    const inTaalBe = (f: string) => f.startsWith('src/content/taalBe/') && !f.startsWith('src/content/taalBe/units/');
    const unitUsers = appFiles().filter((f) => {
      if (f === 'src/content/taalBe/files.ts') return false;
      const src = readFileSync(f, 'utf8');
      return /(?:from|import\()\s*['"][^'"]*taalBe\/units\//.test(src) || (inTaalBe(f) && /(?:from|import\()\s*['"]\.\/units\//.test(src));
    });
    expect(unitUsers).toEqual([]);
  });

  it('the ids of the Belgian units written anew are known before their file (src/content/taalBe/ids.ts)', () => {
    const fromFiles = Object.values(BY_NL).flatMap((b) => (b?.unit ? [b.unit.id] : []));
    expect([...beTaalUnitIds].sort()).toEqual(fromFiles.sort());
  });

  it('in the tests the file is there (tests/setup.tips.ts), with every Belgian file written', () => {
    expect(beTaalLoaded()).toBe(true);
    expect(beTaalFiles.length).toBe(Object.values(BY_NL).filter(Boolean).length);
  });
});
