/** The table of ./platen.ts for the pictures of the first topics (./wordsFirst.ts), which come first. */
const PLATEN: Record<string, string> = {
  '0': 'w.acht w.achttien w.alles w.bijna w.dertien w.dertig w.drie w.een w.elf w.gisteren w.moeten w.negen w.negentien w.tien w.twaalf w.twee w.twintig w.veertien w.vier w.vierenzeventig w.vijf w.vijftien w.zes w.zestien w.zeven w.zevenenveertig w.zeventien w.zeventig',
  '1': 'w.kwijt',
  '2': 'w.waar',
};

export interface Plaat {
  /** Place of the slab among the filled shapes of the drawing. */
  n: number;
  /** One step of depth, in the slab's own coordinates. */
  dx: number;
  dy: number;
  diep: boolean;
}
/** Reads a table: which shape, which way the depth goes, for which pictures. */
export function lees(tabel: Record<string, string>): Map<string, Plaat> {
  const platen = new Map<string, Plaat>();
  for (const [k, ids] of Object.entries(tabel)) {
    const [n, dx = 0.95, dy = -0.42] = k.replace('d', '').split(',').map(Number);
    for (const id of ids.split(' ')) platen.set(id, { n, dx, dy, diep: k[0] === 'd' });
  }
  return platen;
}
export const platen = lees(PLATEN);
