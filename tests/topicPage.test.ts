import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TopicPage } from '../src/components/Route';
import { units } from '../src/content/curriculum';
import { emptyProgress, type Progress } from '../src/lib/progress';

/** The topic page as the owner chose it on 25 December 2026: calm, and with a way to the other topics. */
const unit = units.find((u) => u.id === 'u.help') ?? units[1];
const page = (completed: Progress['completed']) => renderToStaticMarkup(createElement(TopicPage, {
  unit, progress: { ...emptyProgress, onboarded: true, completed }, onBack: () => {}, onStart: () => {}, onAll: () => {},
}));

describe('the topic page', () => {
  it('shows the next lesson only, with the others folded, and the row to all topics', () => {
    const out = page({});
    expect(out.match(/class="bay bay-now/g)).toHaveLength(1);
    expect(out).toContain('<details class="rb-more">');
    const folded = out.split('<details')[1].split('</details>')[0];
    expect(folded.match(/class="bay-card"/g)).toHaveLength(unit.lessons.length);
    expect(out).toContain('topic-all');
    expect(out).not.toContain('pocket');
  });

  it('shows the lessons open once the topic is finished', () => {
    const done = Object.fromEntries(unit.lessons.map((l) => [l.id, { best: 1 }])) as unknown as Progress['completed'];
    const out = page(done);
    expect(out).not.toContain('<details');
    expect(out).toContain('topic-all');
  });
});
