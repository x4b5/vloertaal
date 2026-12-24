import { useEffect, useMemo } from 'react';
import { courseUnits } from '../content/courses';
import type { HelpLanguage } from '../i18n/types';
import { gesprekTurns } from '../lib/gesprekTurns';
import { Gesprek } from './Gesprek';

/** "Een gesprek" of a topic, with its lines from the learner's own course. */
export function GesprekScreen({ unitId, lang, onBack, onDone }: { unitId: string; lang?: HelpLanguage; onBack: () => void; onDone: () => void }) {
  const turns = useMemo(() => gesprekTurns(unitId, courseUnits('taal')), [unitId]);
  // A line that is not in this course (tests/gesprek.test.ts keeps this from happening): on, never an empty page.
  const none = turns.length === 0;
  useEffect(() => { if (none) onDone(); }, [none]);
  return none ? null : <Gesprek unitId={unitId} turns={turns} lang={lang} onBack={onBack} onDone={onDone} />;
}
