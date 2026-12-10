import { useState } from 'react';

type ReleasedExercise = {
 year: number; question: string; title: string; topics: string;
 focus: string; promptPage: number; scoringPage: number;
};

// Labels and study focus are original descriptions. The documents stay on AP Central.
const exercises: ReleasedExercise[] = [
 {year:2026,question:'Q1 B–E',title:'Dissolving a salt in a calorimeter',topics:'6.1 · 6.3 · 6.4 · 6.6',focus:'Use a cooling data set to find molar enthalpy, then reason about insulation and using a different salt.',promptPage:3,scoringPage:2},
 {year:2025,question:'Q3 C–D',title:'From temperature change to reaction enthalpy',topics:'6.1 · 6.4 · 6.6',focus:'Convert the measured temperature rise into heat and molar enthalpy, then explain the effect of transferring less reactant.',promptPage:9,scoringPage:6},
 {year:2025,question:'Q3 E',title:'Building a formation reaction with Hess’s law',topics:'6.6 · 6.8 · 6.9',focus:'Scale and combine two equations to form exactly one mole of product from its elements.',promptPage:10,scoringPage:7},
 {year:2025,question:'Q4 C',title:'Energy removed during condensation',topics:'6.1 · 6.5',focus:'Use a phase-data table to identify a temperature range and calculate energy removed during a phase change.',promptPage:11,scoringPage:8},
 {year:2024,question:'Q4 A–D',title:'Heat transfer from a hot metal',topics:'6.3 · 6.4',focus:'Read a thermometer, relate water particle speed to temperature, and compare specific heat capacities.',promptPage:15,scoringPage:7},
 {year:2024,question:'Q1 E',title:'Neutralization and heat lost to the room',topics:'6.1 · 6.4 · 6.6',focus:'Use the combined solution mass to find heat and molar enthalpy, then explain the effect of heat escaping.',promptPage:7,scoringPage:3},
 {year:2023,question:'Q3 F–G',title:'Interpreting a temperature-over-time table',topics:'6.1 · 6.4 · 6.6',focus:'Use the temperature trend to determine the reaction’s heat sign and calculate its enthalpy per mole.',promptPage:13,scoringPage:7},
];

const documentHref = (year:number, kind:'frq'|'sg', page:number) =>
 `https://apcentral.collegeboard.org/media/pdf/ap${String(year).slice(-2)}-${kind}-chemistry.pdf#page=${page}`;

export function ReleasedThermochemistryPractice({navigate}:{navigate:(path:string)=>void}){
 const [index,setIndex]=useState(0);
 const [marked,setMarked]=useState<number[]>([]);
 const [notes,setNotes]=useState<Record<number,string>>({});
 const q=exercises[index];
 const position=`Question ${index+1} of ${exercises.length}`;
 return <main id="main" className="ap-practice-shell released-practice">
  <header className="ap-practice-top">
   <h1 className="ap-practice-title">Unit 6 Thermochemistry Practice</h1>
   <div className="ap-tools"><button onClick={()=>navigate('/blue-sheet/6')}>Blue Sheet</button></div>
  </header>
  <div className="ap-progress" aria-hidden="true">{exercises.map((_,i)=><span key={i} className={i===index?'current':marked.includes(i)?'marked':i<index?'visited':''}/>)}</div>
  <section className="ap-question-stage released-question">
   <div className="released-topline"><span className="ap-mcq-tag">FRQ</span><b>{q.year} AP Exam · {q.question}</b><button type="button" aria-pressed={marked.includes(index)} onClick={()=>setMarked(current=>current.includes(index)?current.filter(i=>i!==index):[...current,index])}>{marked.includes(index)?'Marked for Review':'Mark for Review'}</button></div>
   <h2>{q.title}</h2>
   <p className="released-topics">Topics {q.topics}</p>
   <p>{q.focus}</p>
   <p className="released-instruction">Open the College Board PDF and answer the listed part(s). Then compare your work with the official scoring guidelines.</p>
   <a className="released-cta" href={documentHref(q.year,'frq',q.promptPage)} target="_blank" rel="noopener">Open official question PDF ↗</a>
   <label className="released-notes">Scratch work <small>(clears when you leave this page)</small>
    <textarea value={notes[index]??''} onChange={e=>setNotes({...notes,[index]:e.target.value})} placeholder="Show your setup, units, and reasoning…" rows={4}/>
   </label>
   <details key={index} className="released-scoring">
    <summary>Check the official scoring guide</summary>
    <a href={documentHref(q.year,'sg',q.scoringPage)} target="_blank" rel="noopener">Open scoring guidelines for {q.year} {q.question} ↗</a>
   </details>
   <p className="released-source">Questions and scoring guides are hosted by <a href="https://apcentral.collegeboard.org/courses/ap-chemistry/exam/past-exam-questions" target="_blank" rel="noopener">College Board AP Central</a>. This is a selected set of released FRQ parts.</p>
  </section>
  <footer className="ap-practice-bottom released-bottom">
   <button className="ap-brand" aria-label="Back to Unit 6 Blue Sheet" onClick={()=>navigate('/blue-sheet/6')}><span>⚗</span>Unit 6 Blue Sheet</button>
   <label className="released-jump"><span className="sr-only">Choose a released question</span><select value={index} onChange={e=>setIndex(Number(e.target.value))}>{exercises.map((exercise,i)=><option key={i} value={i}>{`Question ${i+1} of ${exercises.length}${marked.includes(i)?' · Marked':''}`}</option>)}</select></label>
   <div className="ap-bottom-actions"><button onClick={()=>setIndex(i=>i-1)} disabled={index===0}>Back</button><button className="ap-next" onClick={()=>setIndex(i=>i+1)} disabled={index===exercises.length-1}>Next</button></div>
   <span className="sr-only" aria-live="polite">{position}: {q.title}</span>
  </footer>
 </main>;
}
