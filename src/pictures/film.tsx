import { useLayoutEffect, useRef, useState, type CSSProperties, type JSX, type ReactNode } from 'react';
import { klap, pose, slag } from './gang';
import { r1 } from './kit';
import { lightNew } from './licht';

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
  useLayoutEffect(() => { if (g.current && t < 1) lightNew(g.current); }, [t]);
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
