import { useEffect, useState } from 'react';

/**
 * True while the page can still scroll down: a pinned footer then shows a soft shadow on its top
 * edge (and, on the lesson's result, a "more" chevron), so what is under it is not missed.
 * Used by the test's result (Toets.tsx) and the lesson's result (Screens.tsx Result).
 */
export function useMoreBelow(): boolean {
  const [more, setMore] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setMore(root.scrollHeight - (window.scrollY + window.innerHeight) > 4));
    };
    measure();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
    ro?.observe(document.body);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);
  return more;
}
