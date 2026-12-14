import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * A button that is there at once but waits a moment fills up like a progress bar (the owner,
 * 14 December 2026): grey and not tappable first, then its own colour runs in from the start side
 * (left; right in Arabic, Persian, Dari) until it is full, and then it can be tapped. Before, such a
 * button was invisible and appeared all at once, which confused: is there a button, and when?
 *
 * Put <GoFill> inside the button while it waits, and give the button the class `btn-filling`
 * (styles.css): the button is whole and yellow from the first frame, under a grey cover (the
 * GoFill) that gives way from the start side. When the wait is over the parent takes both away and
 * the button is its normal self: the same yellow, so nothing flickers.
 *
 * Two ways:
 *  - `ms` alone: the fill runs from the first frame and is full after `ms`.
 *  - with `waitFor` (Continue on a say-it card, src/lib/goHold.ts): the button stays all grey until
 *    `waitFor` is true ("Zeg het hardop" has shown; the owner, 14 December 2026), then fills in
 *    `runMs`. The button opens after `ms` at the latest, so the fill starts by itself at
 *    fillStartAt(ms, runMs) and is full exactly then, never cut off.
 * Without the Web Animations API (very old phones) the button stays grey until the wait is over,
 * then is yellow at once.
 */
export function fillStartAt(ms: number, runMs: number): number {
  return Math.max(0, ms - runMs);
}

export function GoFill({ ms, waitFor, runMs = 800 }: { ms: number; waitFor?: boolean; runMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const anim = useRef<Animation | null>(null);
  const waits = waitFor !== undefined;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== 'function') return undefined;
    // The grey cover gives way towards the end side, so the yellow under it fills from the start side.
    const a = el.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: waits ? runMs : ms, easing: 'linear', fill: 'forwards' });
    anim.current = a;
    let late: ReturnType<typeof setTimeout> | undefined;
    if (waits) {
      a.pause();
      late = setTimeout(() => { if (a.playState === 'paused') a.play(); }, fillStartAt(ms, runMs));
    }
    return () => { clearTimeout(late); a.cancel(); anim.current = null; };
  }, [ms, runMs, waits]);
  useEffect(() => {
    const a = anim.current;
    if (waitFor && a && a.playState === 'paused') a.play();
  }, [waitFor]);
  return <span className="go-fill" ref={ref} aria-hidden />;
}
