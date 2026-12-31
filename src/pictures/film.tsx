import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type JSX, type ReactNode } from 'react';
import { klap, pose, recht, slag, zacht } from './gang';
import { r1 } from './kit';
import { lightNew } from './licht';

/** What goes along with a film's next moment: the pencil line of ./potlood.ts. */
let bij: ((g: SVGGElement) => void) | undefined;
export const zetBij = (fn: typeof bij): void => { bij = fn; };

/**
 * A picture that is drawn anew for every moment (Xavier, 27 December 2026: "Ik wil echte animaties", not a
 * drawing that shifts): `draw(t)` gives the drawing at `t`, 0 the start, 1 the end. Legs walk, wheels turn, an
 * arm knocks. draw(1) is the still picture, so that is what stands everywhere else and with less motion.
 *
 * The clock is a CSS animation on the <g> (styles.css .mv-film: only on the intro card, waiting until the word is
 * said, stopped by "Rustig scherm" and less motion), so a film follows the same rules as every `Move`.
 * Keep the shapes of the drawing the same from moment to moment: only their places change.
 */
export function Film({ ms = 3000, draw }: { ms?: number; draw: (t: number) => JSX.Element }) {
  const g = useRef<SVGGElement>(null);
  const [t, setT] = useState(1);
  useLayoutEffect(() => {
    const clock = g.current?.getAnimations?.()[0];
    if (!clock) return;
    let frame = 0;
    const tick = () => {
      setT(clock.effect?.getComputedTiming().progress ?? 1);
      // Waiting for the word: the card draws the picture anew when it is said
      if (clock.playState === 'running') frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, []);
  // A part that is drawn in another order (an arm that goes up behind the body) is a new shape: it gets its light
  useLayoutEffect(() => { if (!g.current) return; if (t < 1) lightNew(g.current); bij?.(g.current); }, [t]);
  return <g ref={g} className="mv-film" style={{ '--mv-ms': `${ms}ms` } as CSSProperties}>{draw(t)}</g>;
}

/**
 * A hand (with its brush, its sponge) that strokes, `n` times: from (`dx`, `dy`) to where it is drawn, then off the
 * surface over `op` and back for the next one. `zaag`: it keeps to the surface, to and fro, as a saw does.
 * `turn` about `at` instead of a slide: a hammer, a knife that rocks; `klap`: down with force.
 */
export function Strijkt({ n = 3, ms = n * 950, dx = 0, dy = 0, turn, at = [0, 0], op = [0, -5], zaag, klap: hak, children }: { zaag?: boolean; klap?: boolean; turn?: number; at?: [number, number]; n?: number; ms?: number; dx?: number; dy?: number; op?: [number, number]; children: ReactNode }) {
  return (
    <Film ms={ms} draw={(t) => {
      const [ver, los] = hak ? [klap(t, n), 0] : zaag ? [(1 + Math.cos(Math.PI * (2 * n - 1) * t)) / 2, 0] : slag(t, n);
      return <g transform={`translate(${r1(dx * ver + op[0] * los)} ${r1(dy * ver + op[1] * los)})${turn ? ` rotate(${r1(turn * ver)} ${at.join(' ')})` : ''}`}>{children}</g>;
    }} />
  );
}

/** A thing or a hand that goes along the places `weg` (`[moment, dx, dy, turn about `at`]`) to where it is drawn. */
export function Langs({ ms = 2600, weg, at = [0, 0], children }: { ms?: number; weg: [number, number, number, number?][]; at?: [number, number]; children: ReactNode }) {
  return (
    <Film ms={ms} draw={(t) => {
      const { p: [x, y, d] } = pose(t, ...weg.map(([m, dx, dy, turn = 0]) => [m, { p: [dx, dy, turn] }] as [number, { p: number[] }]), [1, { p: [0, 0, 0] }]);
      return <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(d)} ${at.join(' ')})`}>{children}</g>;
    }} />
  );
}

/**
 * Water that runs, drops that fall, a lamp that blinks, a flame that burns: small films for things that do not
 * stand still (28 December 2026). All end in the still picture, like every `Film`.
 */

/** Rain, snow, running water: the drawing comes down over and over inside `vak` [x, y, width, height]. `h` is how far
 *  one drop is above the next like it (`dx`: how far to the side), `n` how many times it comes by. */
export function Valt({ h, dx = 0, n = 4, ms = 3200, vak: [x, y, w, d], children }: { h: number; dx?: number; n?: number; ms?: number; vak: [number, number, number, number]; children: ReactNode }) {
  const id = `v${useId().replace(/\W/g, '')}`;
  return (
    <>
      <clipPath id={id}><rect x={x} y={y} width={w} height={d} /></clipPath>
      <Film ms={ms} draw={(t) => {
        const f = (t * n) % 1;
        return (
          <g clipPath={t < 1 ? `url(#${id})` : undefined}>
            <g transform={`translate(${r1(dx * f)} ${r1(h * f)})`}>{children}</g>
            {t < 1 && <g transform={`translate(${r1(dx * (f - 1))} ${r1(h * (f - 1))})`}>{children}</g>}
          </g>
        );
      }} />
    </>
  );
}

/** A leak: a drop swells at `van` (its height above where it is drawn), lets go, falls faster and faster and lands
 *  `op` below; there `kring(q)` can draw the ring it makes. The last one hangs where it is drawn. `at`: its top. */
export function Drupt({ at, van, op, n = 3, ms = n * 1300, kring, children }: { at: [number, number]; van: number; op: number; n?: number; ms?: number; kring?: (q: number) => JSX.Element; children: ReactNode }) {
  return (
    <Film ms={ms} draw={(t) => {
      const [k, f] = [Math.floor(t * n), (t * n) % 1];
      const laatst = k >= n - 1;
      const groei = t < 1 ? 0.25 + 0.75 * recht(f, 0, 0.5) : 1;
      const val = t < 1 ? recht(f, 0.5, laatst ? 0.7 : 0.8) ** 2 : 1;
      const [ax, ay] = at;
      return (
        <>
          {kring && k > 0 && t < 1 && f < 0.4 && kring(f / 0.4)}
          {(val < 1 || laatst) && <g transform={`translate(${r1(ax)} ${r1(ay - van + (van + (laatst ? 0 : op)) * val)}) scale(${r1(groei * 10) / 10}) translate(${-ax} ${-ay})`}>{children}</g>}
        </>
      );
    }} />
  );
}

/** A lamp that goes on and off, `n` times, and stays on. */
export const Knippert = ({ n = 3, ms = n * 1100, children }: { n?: number; ms?: number; children: ReactNode }) => (
  <Film ms={ms} draw={(t) => <>{(t >= 1 || (t * n) % 1 >= 0.5) && children}</>} />
);

/** A flame that is lit at `at`, its foot, and burns: it stretches, shrinks and leans. */
export const Brandt = ({ at: [x, y], van = 0.05, ms = 3600, children }: { at: [number, number]; van?: number; ms?: number; children: ReactNode }) => (
  <Film ms={ms} draw={(t) => {
    const u = Math.min(1, (1 - t) * 6) * zacht(t, 0.05, 0.3);
    const hoog = (van + (1 - van) * zacht(t, 0.02, 0.3)) * (1 + u * (0.07 * Math.sin(t * 52) + 0.05 * Math.sin(t * 83 + 1)));
    return <g transform={`translate(${x} ${y}) skewX(${r1(u * (3 * Math.sin(t * 37) + 2 * Math.sin(t * 61)))}) scale(1 ${hoog.toFixed(3)}) translate(${-x} ${-y})`}>{children}</g>;
  }} />
);
