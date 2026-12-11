import { useState } from 'react';
import { quizletSets } from '../content/quizletSets';

export function QuizletReview({unit, title}: {unit:string; title:string}) {
  const [loaded,setLoaded]=useState(false);
  const link=quizletSets[unit];
  const id=link?.split('/')[3];
  if (!id) return null;
  return <section className="quizlet-review" aria-labelledby={`quizlet-${unit}`}>
    <h2 id={`quizlet-${unit}`} tabIndex={-1}>Quizlet review</h2>
    <p>Community flashcards for Unit {unit}, hosted by Quizlet. These aren't official AP Classroom questions.</p>
    <div className="quizlet-actions">
      <button type="button" className="primary" aria-expanded={loaded} aria-controls={`quizlet-frame-${unit}`} onClick={()=>setLoaded(v=>!v)}>{loaded ? 'Hide Quizlet cards' : 'Study here with Quizlet'}</button>
      <a href={link} target="_blank" rel="noopener">Open the set on Quizlet ↗</a>
    </div>
    <div id={`quizlet-frame-${unit}`} hidden={!loaded}>
      {loaded && <iframe title={`Quizlet Unit ${unit}: ${title}`} src={`https://quizlet.com/${id}/flashcards/embed`} allowFullScreen />}
    </div>
  </section>;
}
