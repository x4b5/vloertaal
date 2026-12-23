import { useSyncExternalStore } from 'react';
import { inkOn } from '../lib/inkStyle';

/**
 * The ink lines of "Inkt en kleur" (src/lib/inkStyle.ts), made beforehand by scripts/ink/make-ink.cjs.
 * They come in one small file per topic (./inkLines/*.ts), fetched when the first picture of that
 * topic is on screen, so a phone only fetches the lines it shows. `index.ts` says which file a
 * picture's line is in. A line is an extra: a picture shows without it until it is here.
 */

/** Signs a learner has to know on the wall: the real sign, without ink and in the real colours. */
export const SIGNS: ReadonlySet<string> = new Set([
  'e.rookverbod', 'w.bijtend', 'w.ehbo', 'w.explosiegevaar', 'w.gevaar', 'w.gevaarlijk', 'w.gevarensymbool', 'w.giftig', 'w.hoogspanning', 'w.nooduitgang',
  'w.oogdouche', 'w.oordoppen', 'w.pasop', 'w.pijl', 'w.verboden', 'w.verbodentoegang', 'w.verplicht', 'w.verzamelplaats', 'w.waarschuwingsbord',
]);

const files = import.meta.glob<{ default: Record<string, string> }>('./inkLines/f*.ts');
const lines: Record<string, string> = {};
const asked = new Set<string>();
let fileOf: Record<string, string> = {};
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};

/** Which file each line is in: loaded with the pictures (./index.ts). Without it: no ink lines. */
export function loadInkIndex(): Promise<void> {
  if (!inkOn()) return Promise.resolve();
  return import('./inkLines/index').then((m) => {
    fileOf = {};
    for (const [file, ids] of Object.entries(m.default)) for (const id of ids.split(' ')) fileOf[id] = file;
  }, () => {});
}

/** The numbers of a line, one character per step: 43 is "no step", ~ starts a long step in two. */
const CODE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/!#$%&()*,-.:;<=>?@[]^_{|}';

/** The stored line (half units, relative) as the `d` of a path. */
export function inkPath(code: string): string {
  return code.split(' ').map((loop) => {
    const n: number[] = [];
    for (let i = 0; i < loop.length; i++) {
      if (loop[i] !== '~') n.push(CODE.indexOf(loop[i]) - 43);
      else { n.push(CODE.indexOf(loop[i + 1]) * 87 + CODE.indexOf(loop[i + 2]) - 2000); i += 2; }
    }
    const d = n.map((v) => v / 2);
    return `M${d[0]} ${d[1]}l${d.slice(2).join(' ')}z`;
  }).join('');
}

function ask(id: string): void {
  const file = fileOf[id];
  if (!file || asked.has(file)) return;
  asked.add(file);
  files[`./inkLines/${file}.ts`]?.().then((m) => {
    for (const [key, code] of Object.entries(m.default)) lines[key] = inkPath(code);
    listeners.forEach((fn) => fn());
  }, () => { asked.delete(file); }); // Offline: asked again with the next picture.
}

/** The ink line of a picture, once it is here. */
export function useInkLine(id: string): string | undefined {
  return useSyncExternalStore(subscribe, () => {
    if (!lines[id]) ask(id);
    return lines[id];
  }, () => undefined);
}
