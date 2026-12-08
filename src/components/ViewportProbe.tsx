import { useEffect, useState } from 'react';
import { currentScreenCut, layoutHeight } from '../lib/screenCut';

/**
 * The screen's measurements, under "Versie" after a tap on it: for a phone whose lesson footer
 * falls under the screen's bottom edge (December 2026, an iPhone with Vloertaal on the home
 * screen), so a screenshot shows which height is wrong. Dutch only, like the version line.
 */
function css(prop: string): number {
  const el = document.createElement('div');
  el.style.cssText = `position:fixed;left:0;top:0;width:1px;visibility:hidden;pointer-events:none;${prop}`;
  document.body.appendChild(el);
  const r = el.getBoundingClientRect();
  el.remove();
  return Math.round(r.height);
}

function measure(): string[] {
  const vv = window.visualViewport;
  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    !!(navigator as Navigator & { standalone?: boolean }).standalone;
  const ios = /OS (\d+)_(\d+)/.exec(navigator.userAgent);
  return [
    `app ${standalone ? 'beginscherm' : 'browser'} · iOS ${ios ? `${ios[1]}.${ios[2]}` : '–'}`,
    `scherm ${screen.width}×${screen.height} · venster ${window.innerWidth}×${window.innerHeight}`,
    `client ${document.documentElement.clientHeight} · vast ${css('bottom:0')} · opmaak ${Math.round(layoutHeight())} · zicht ${vv ? `${Math.round(vv.height)} (+${Math.round(vv.offsetTop)})` : '–'}`,
    `vh ${css('height:100vh')} · dvh ${css('height:100dvh')} · svh ${css('height:100svh')} · lvh ${css('height:100lvh')}`,
    `rand boven ${css('height:env(safe-area-inset-top)')} · onder ${css('height:env(safe-area-inset-bottom)')} · weg onder ${currentScreenCut()}`,
  ];
}

export function ViewportProbe() {
  const [lines, setLines] = useState<string[]>(measure);
  useEffect(() => {
    const again = () => setLines(measure());
    // Also while scrolling: iOS 26 can slide the whole window up at the bottom of a page.
    const vv = window.visualViewport;
    window.addEventListener('resize', again);
    window.addEventListener('scroll', again, { passive: true });
    vv?.addEventListener('scroll', again);
    vv?.addEventListener('resize', again);
    return () => {
      window.removeEventListener('resize', again);
      window.removeEventListener('scroll', again);
      vv?.removeEventListener('scroll', again);
      vv?.removeEventListener('resize', again);
    };
  }, []);
  return (
    <pre className="viewport-probe muted small" dir="ltr" lang="nl">
      {lines.join('\n')}
    </pre>
  );
}
