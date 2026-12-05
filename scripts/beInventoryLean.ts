import { parseAst, type Plugin } from 'vite';

/**
 * The inventory of the Belgian language track (src/content/taalBe/inventory.ts) without its notes,
 * in the build only (vite.config.ts). Each lesson there is `L(items, tip, why)`: the app reads
 * `items` and `tip` (src/content/taalBe/index.ts: the line "Dit gaat over Nederland" and which
 * units have a Belgian version), never `why`, the note for the authors and the checkers (what
 * changes in Belgium, and why). Those notes were some 9 kB gz of the start file, on every phone.
 * The source stays as it is, and the tests read it whole (tests/taalBe.test.ts: every B and C has
 * its note); tests/beInventoryLean.test.ts checks the cut. 5 December 2026.
 */

/** The inventory's file (the plugin changes no other). */
export const INVENTORY = /[\\/]src[\\/]content[\\/]taalBe[\\/]inventory\.ts$/;

type Node = { type: string; start: number; end: number; [k: string]: unknown };

/** The source with each `L(items, tip, why)` cut to `L(items, tip)` (`why` then is ''). */
export function withoutNotes(code: string, file = 'inventory.ts'): string {
  const ast = parseAst(code, { lang: 'ts' }, file);
  const cuts: [number, number][] = [];
  const walk = (n: unknown): void => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(walk); return; }
    const node = n as Node;
    if (node.type === 'CallExpression') {
      const callee = node.callee as Node & { name?: string };
      const args = node.arguments as Node[];
      if (callee.type === 'Identifier' && callee.name === 'L' && args.length === 3) cuts.push([args[1].end, args[2].end]);
    }
    for (const k of Object.keys(node)) if (k !== 'parent') walk(node[k]);
  };
  walk(ast);
  let out = code;
  for (const [s, e] of cuts.sort((a, b) => b[0] - a[0])) out = out.slice(0, s) + out.slice(e);
  return out;
}

export function beInventoryLean(): Plugin {
  return {
    name: 'vloertaal-be-inventory-lean',
    apply: 'build',
    transform: {
      order: 'pre',
      handler(code, id) {
        if (!INVENTORY.test(id.split('?')[0])) return null;
        return { code: withoutNotes(code, id), map: null };
      },
    },
  };
}
