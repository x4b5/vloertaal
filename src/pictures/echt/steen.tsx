import { blok, tint, type Teken } from './teken';

const los = (i: number, n: number) => ((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1) + 1) % 1) * n;

/**
 * Brickwork seen from the front, in "Echt licht": stretchers with their joints, each brick its own colour, with
 * specks and a worn edge. (x, y) the top left, `sl` by `sh` one brick with its joint, `kap` the clip it stays in.
 */
export function metselwerk(p: Teken, x: number, y: number, b: number, h: number, { sl = 74, sh = 25, voeg = 5, kleur = '#b0573c', mortel = '#cbbfae', kap = blok(x, y, b, h, 0) }: { sl?: number; sh?: number; voeg?: number; kleur?: string; mortel?: string; kap?: string } = {}) {
  p.v(kap, mortel, () => {
    p.p(blok(x, y, b, h, 0), p.lin(x, y, x + b, y + h, [0, tint(mortel, 0.2)], [1, tint(mortel, -0.3)]));
    let n = 1;
    for (let r = 0; r * sh < h; r++) for (let k = r % 2 ? -0.5 : 0; k * sl < b; k++, n++) {
      const [u, v, l, d] = [x + k * sl + voeg / 2, y + r * sh + voeg / 2, sl - voeg, sh - voeg];
      const c = tint(kleur, los(n, 0.34) - 0.17);
      p.p(blok(u, v, l, d, 2), c).p(`M${u + 1} ${v + d - 3}H${u + l - 1}V${v + d}H${u + 1}ZM${u + l - 3} ${v + 2}H${u + l}V${v + d}H${u + l - 3}Z`, tint(c, -0.42), { o: 0.55 }).p(blok(u + 1, v, l - 3, 2.4, 1), tint(c, 0.35), { o: 0.6 });
      for (let i = 0; i < 4; i++) p.e(u + 5 + los(n * 7 + i, l - 10), v + 4 + los(n * 5 + i * 3, d - 8), 1.6 + los(n + i, 2.6), 1.1, i % 2 ? tint(c, -0.35) : tint(c, 0.28), { o: 0.6 });
    }
    p.p(blok(x, y, b, h, 0), p.lin(x, y, x + b, y + h, [0, '#fff4dc', 0.18], [0.5, '#fff4dc', 0], [1, '#1b1a2a', 0.28]));
  });
}

/** The side of the same wall, going back to the right: from (x, y) `d` wide, rising `op`. */
export function kopwand(p: Teken, x: number, y: number, d: number, h: number, op: number, sh = 25, kleur = '#7f3a27') {
  const vorm = `M${x} ${y}L${x + d} ${y - op}V${y + h - op}L${x} ${y + h}Z`;
  p.p(vorm, tint(kleur, -0.1));
  p.v(vorm, tint(kleur, -0.2), () => { for (let r = 0; r * sh < h + op; r++) { p.l(`M${x} ${y + r * sh}L${x + d} ${y + r * sh - op}`, '#8f8375', 4, { o: 0.7 }); if (r % 2) p.l(`M${x + d * 0.5} ${y + r * sh - op * 0.5}V${y + (r + 1) * sh - op * 0.5}`, '#8f8375', 4, { o: 0.7 }); } });
}
