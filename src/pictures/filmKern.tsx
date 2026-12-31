import { useLayoutEffect, useRef, useState, type CSSProperties, type JSX } from 'react';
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
