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
 * `ms`: how long the fill takes. `hurry`: the wait turned out shorter (Continue on a say-it card
 * comes GO_DELAY_MS after "Zeg het hardop", src/lib/goHold.ts): from where it is, the fill then
 * runs full in `hurryMs`, so it never jumps. Without the Web Animations API (very old phones) the
 * button stays grey until the wait is over, then is yellow at once.
 */
/** How much faster the fill runs so that, from `at` ms of `ms`, it is full in `hurryMs` (1: no hurry needed). */
export function hurryRate(ms: number, at: number, hurryMs: number): number {
  const left = ms - at;
  return left > hurryMs ? left / hurryMs : 1;
}

export function GoFill({ ms, hurry = false, hurryMs = 800 }: { ms: number; hurry?: boolean; hurryMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const anim = useRef<Animation | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== 'function') return undefined;
    // The grey cover gives way towards the end side, so the yellow under it fills from the start side.
    const a = el.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: ms, easing: 'linear', fill: 'forwards' });
    anim.current = a;
    return () => { a.cancel(); anim.current = null; };
  }, [ms]);
  useEffect(() => {
    const a = anim.current;
    if (!hurry || !a) return;
    const rate = hurryRate(ms, Number(a.currentTime ?? 0), hurryMs);
    if (rate === 1) return;
    if (typeof a.updatePlaybackRate === 'function') a.updatePlaybackRate(rate);
    else a.playbackRate = rate;
  }, [hurry, ms, hurryMs]);
  return <span className="go-fill" ref={ref} aria-hidden />;
}
