import { readFileSync } from 'node:fs';
import { build, type Rolldown } from 'vite';
import { describe, expect, it } from 'vitest';
import { beInventoryLean, INVENTORY, withoutNotes } from '../scripts/beInventoryLean';
import { BE_TAAL_UNITS, TAAL_BE_INVENTORY } from '../src/content/taalBe/inventory';

/**
 * The inventory of the Belgian language track without its notes, in the build only
 * (scripts/beInventoryLean.ts): the app reads the marks (A, B, C) and never the notes, which were
 * some 9 kB gz of the start file. Built, the inventory has the same units, lessons and marks.
 */

const FILE = 'src/content/taalBe/inventory.ts';

async function builtInventory() {
  const out = (await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [beInventoryLean()],
    build: {
      write: false,
      minify: false,
      copyPublicDir: false,
      rolldownOptions: { preserveEntrySignatures: 'strict', input: { inventory: FILE }, output: { format: 'cjs', entryFileNames: '[name].js' } },
    },
  })) as Rolldown.RolldownOutput;
  const chunk = out.output.find((o): o is Rolldown.OutputChunk => o.type === 'chunk' && o.isEntry)!;
  const mod = { exports: {} as Record<string, unknown> };
  new Function('module', 'exports', 'require', chunk.code)(mod, mod.exports, () => ({}));
  return { code: chunk.code, exports: mod.exports as { TAAL_BE_INVENTORY: typeof TAAL_BE_INVENTORY; BE_TAAL_UNITS: string[] } };
}

describe('the Belgian inventory without its notes (scripts/beInventoryLean.ts)', () => {
  it('changes the inventory only', () => {
    expect(INVENTORY.test('/app/src/content/taalBe/inventory.ts')).toBe(true);
    expect(INVENTORY.test('C:\\app\\src\\content\\taalBe\\inventory.ts')).toBe(true);
    expect(INVENTORY.test('/app/src/content/taalBe/index.ts')).toBe(false);
    expect(INVENTORY.test('/app/src/content/regels/be/inventory.ts')).toBe(false);
  });

  it('cuts every note, and only the notes', () => {
    const src = readFileSync(FILE, 'utf8');
    const out = withoutNotes(src, FILE);
    const calls = (s: string) => (s.match(/\bL\('[ABC]'/g) ?? []).length;
    expect(calls(out)).toBe(calls(src));
    expect(out).not.toMatch(/\bL\('[ABC]', '[-ABC]',/);
    // A note from the file is gone (the comments stay: the minifier drops them).
    expect(src).toContain('de kantine heet in Vlaanderen vaak de refter');
    expect(out.replace(/\/\/.*$/gm, '')).not.toContain('de kantine heet in Vlaanderen vaak de refter');
  });

  it('builds to the same units, lessons and marks, with empty notes', { timeout: 60000 }, async () => {
    const { code, exports } = await builtInventory();
    expect(code).not.toContain('de refter');
    expect(exports.BE_TAAL_UNITS).toEqual(BE_TAAL_UNITS);
    const built = exports.TAAL_BE_INVENTORY;
    expect(Object.keys(built)).toEqual(Object.keys(TAAL_BE_INVENTORY));
    for (const [unit, u] of Object.entries(TAAL_BE_INVENTORY)) {
      expect(built[unit].kind, unit).toBe(u.kind);
      expect(Object.keys(built[unit].lessons), unit).toEqual(Object.keys(u.lessons));
      for (const [lesson, l] of Object.entries(u.lessons)) {
        expect(built[unit].lessons[lesson], lesson).toEqual({ items: l.items, tip: l.tip, why: '' });
      }
    }
  });
});
