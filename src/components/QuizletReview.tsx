import { useState } from 'react';
import { quizletSets } from '../content/quizletSets';

export function QuizletReview({ unit, title }: { unit: string; title: string }) {
  const [selected, setSelected] = useState('');
  const [loaded, setLoaded] = useState(false);
  const sets = quizletSets[unit];
  if (!sets?.length) return null;
  const deck = sets.find(set => set.id === selected) ?? sets[0];
  const frameId = `quizlet-frame-${unit}`;
  return <section className="quizlet-review" aria-labelledby={`quizlet-${unit}`}>
    <h2 id={`quizlet-${unit}`} tabIndex={-1}>Quizlet review</h2>
    <p>Choose a community flashcard set for Unit {unit}. Quizlet hosts these sets; they’re not official AP Classroom questions.</p>
    <label className="quizlet-picker">Quizlet set
      <select value={deck.id} onChange={event => setSelected(event.target.value)}>
        {sets.map(set => <option key={set.id} value={set.id}>{set.label}</option>)}
      </select>
    </label>
    <div className="quizlet-actions">
      <button type="button" className="primary" aria-expanded={loaded} aria-controls={frameId} onClick={() => setLoaded(value => !value)}>
        {loaded ? 'Hide Quizlet cards' : 'Study here with Quizlet'}
      </button>
      <a href={deck.url} target="_blank" rel="noopener">Open the set on Quizlet ↗</a>
    </div>
    <div id={frameId} hidden={!loaded}>
      {loaded && <iframe key={deck.id} title={`Quizlet Unit ${unit}: ${title} / ${deck.label}`}
        src={`https://quizlet.com/${deck.id}/flashcards/embed`} allowFullScreen />}
    </div>
  </section>;
}
