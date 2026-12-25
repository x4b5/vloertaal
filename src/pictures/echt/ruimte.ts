import type { Plane, Pt } from "./teken";

/**
 * Depth for solid things (docs/tekenstijl.md, "Echt licht"): a thing is built in space, `x` along its
 * side, `y` away from us, `z` up, and seen from its front corner, a little from above. So its near side
 * and its front are both in view and nothing is flat from the side.
 */
export type Plek = ((x: number, y: number, z: number) => Pt) & {
  /** The same space without the stretch, about the place `x`: a wheel stays round there. */
  recht?: (x: number) => Plek;
};

export interface Kijk {
  /** How far we stand round the corner, in degrees: 0 is flat from the side. */
  hoek?: number;
  /** How far we look down, in degrees. */
  neer?: number;
  /** How far away we stand. */
  ver?: number;
}

/** The view of a box of `l` long, `b` wide and `h` high, fitted in the card with its lowest corner on `grond`. */
export function kijk(
  l: number,
  b: number,
  h: number,
  { hoek = 34, neer = 13, ver = 1500 }: Kijk = {},
  [links, rechts, grond]: [number, number, number] = [14, 466, 420],
): Plek {
  const [s, c] = [
    Math.sin((hoek * Math.PI) / 180),
    Math.cos((hoek * Math.PI) / 180),
  ];
  const [sn, cn] = [
    Math.sin((neer * Math.PI) / 180),
    Math.cos((neer * Math.PI) / 180),
  ];
  const ruw: Plek = (x, y, z) => {
    const [px, py, pz] = [x - l / 2, y - b / 2, z - h / 2];
    const diep = py * c - px * s;
    const k = ver / (ver + diep * cn - pz * sn);
    return [(px * c + py * s) * k, -(pz * cn + diep * sn) * k];
  };
  const hoeken = [0, l].flatMap((x) =>
    [0, b].flatMap((y) => [0, h].map((z) => ruw(x, y, z))),
  );
  const xs = hoeken.map((p) => p[0]);
  const onder = Math.max(...hoeken.map((p) => p[1]));
  const boven = Math.min(...hoeken.map((p) => p[1]));
  const x0 = Math.min(...xs);
  const m = Math.min(
    (rechts - links) / (Math.max(...xs) - x0),
    (grond - 24) / (onder - boven),
  );
  const dx = (links + rechts - m * (Math.max(...xs) + x0)) / 2;
  return (x, y, z) => {
    const [px, py] = ruw(x, y, z);
    return [px * m + dx, (py - onder) * m + grond];
  };
}

/** The near side at depth `y`: what is drawn at (x, y down from `h`) comes on it. */
export const zij =
  (
    r: Plek,
    h: number,
    y: number | ((x: number, z: number) => number) = 0,
  ): Plane =>
  (u, v) =>
    r(u, typeof y === "number" ? y : y(u, h - v), h - v);
/** The front at length `x`: from the near edge to the far one, and down from `h`. */
export const voor =
  (r: Plek, h: number, x: number | ((y: number, z: number) => number)): Plane =>
  (u, v) =>
    r(typeof x === "number" ? x : x(u, h - v), u, h - v);
/** The top at height `z`. */
export const bovenop =
  (r: Plek, z: number): Plane =>
  (u, v) =>
    r(u, v, z);

/**
 * The real measures of a vehicle over its drawing (25 December 2026, the owner: "de voertuigen lijken nu nog teveel
 * op speelgoed": they were short and high, as a toy is). Above `vanaf` everything is `hoog` times as high; between
 * `van` and `tot` it is `lang` times as long and what lies in front moves along. The wheels keep their shape.
 */
export function maten(
  r: Plek,
  {
    vanaf = 80,
    hoog = 1,
    van = 0,
    tot = 0,
    lang = 1,
  }: {
    vanaf?: number;
    hoog?: number;
    van?: number;
    tot?: number;
    lang?: number;
  },
): Plek {
  const fz = (z: number) => (z > vanaf ? vanaf + (z - vanaf) * hoog : z);
  const fx = (x: number) =>
    x < van
      ? x
      : x < tot
        ? van + (x - van) * lang
        : x + (tot - van) * (lang - 1);
  const uit: Plek = (x, y, z) => r(fx(x), y, fz(z));
  if (lang !== 1) uit.recht = (m) => (x, y, z) => r(fx(m) + x - m, y, fz(z));
  return uit;
}
