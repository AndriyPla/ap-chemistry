import { useState } from 'react';
import { units } from '../content/config';
import questionBank from '../content/midtermQuestions.json';
import { QuizletReview } from './QuizletReview';

const covered = units.slice(0, 6);
type MidtermUnit = keyof typeof questionBank;
const tips: Record<MidtermUnit, { focus: string; steps: string[]; trap: string }> = {
  '1': {focus:'Moles, spectra, and periodic trends', steps:['Convert grams to moles before comparing samples; use subscripts to count atoms within a compound.','On mass spectra, use peak position for isotope mass and height for abundance. For PES, compare binding energies and relative peak areas.','For trends, explain the number of occupied shells or the effective nuclear charge.'], trap:'For transition-metal cations, remove the highest-n electrons first (4s before 3d).'},
  '2': {focus:'Bonding, Lewis structures, and shape', steps:['Name the mobile charge carrier when explaining conductivity.','Count valence electrons and check formal charges before choosing a resonance contributor.','Count electron domains, then determine molecular geometry and whether bond dipoles cancel.'], trap:'A double or triple bond is still just one VSEPR electron domain.'},
  '3': {focus:'Intermolecular forces, gases, and solutions', steps:['Name the attraction between particles; use it to explain boiling point, vapor pressure, or solubility.','Use Kelvin in gas laws. For gas collected over water, subtract water’s vapor pressure from the total.','For dilutions and absorbance, label the quantities that stay constant before using proportions.'], trap:'At the same temperature, different gases have the same average translational kinetic energy, not the same speed.'},
  '4': {focus:'Reaction equations and stoichiometry', steps:['Balance the reaction, write phases, and cancel only genuine spectator ions.','Convert measured quantities to moles. Compare n divided by the balanced coefficient for the limiting reactant.','At titration equivalence, use the balanced mole ratio. For redox, identify which species gains or loses electrons.'], trap:'Only split strong aqueous electrolytes in a net ionic equation; keep solids and weak acids intact.'},
  '5': {focus:'Rates, mechanisms, and energy profiles', steps:['Compare initial-rate trials where only one concentration changes.','Identify reaction order by the linear plot or first-order constant half-life.','For mechanisms, sum the steps; derive the slow-step law and eliminate any intermediate with a justified pre-equilibrium.'], trap:'Overall stoichiometric coefficients don’t tell you experimental rate-law exponents.'},
  '6': {focus:'Heat flow, calorimetry, and Hess’s law', steps:['Identify the system; if the solution gains heat, the reaction loses it in an insulated setup.','Use mcΔT on temperature-change steps and nΔH on phase-change steps. Convert J to kJ before reporting kJ/mol.','Reverse a Hess step to flip the sign. Multiply its coefficients and enthalpy by the same factor.'], trap:'Formation enthalpies are products minus reactants; bond enthalpies are broken minus formed.'}
};
const pdfLink = (unit: MidtermUnit) => `${import.meta.env.BASE_URL}assets/unit${unit}/${unit==='6' ? 'thermochemistry-blue-sheet' : 'blue-sheet'}.pdf`;

const formatted = Object.fromEntries(covered.map(([key]) => [
  key,
  questionBank[key as MidtermUnit].map(([topic, prompt, correct, wrong1, wrong2, wrong3, explanation],index)=>{
    const raw=[correct,wrong1,wrong2,wrong3];
    const rotation=(Number(key)+index*3)%4;
    return { topic,prompt,correct,options:raw.slice(rotation).concat(raw.slice(0,rotation)),explanation };
  })
])) as Record<MidtermUnit,{topic:string;prompt:string;correct:string;options:string[];explanation:string}[]>;
const mixed = Array.from({length:6},(_,index)=>covered.map(([n])=>formatted[n as MidtermUnit][index])).flat();

export function MidtermPage({navigate}:{navigate:(path:string)=>void}) {
  const [unit,setUnit]=useState<MidtermUnit>('1');
  const [filter,setFilter]=useState<MidtermUnit|'mixed'>('mixed');
  const selectedUnit=covered.find(([n])=>n===unit)!;
  const info=tips[unit];
  return <main id="main" className="page midterm-page">
    <nav className="crumbs"><button onClick={()=>navigate('/')}>All units</button><span>/</span><span>Midterm</span></nav>
    <header className="midterm-hero">
      <p className="eyebrow">AP CHEMISTRY · MIDTERM REVIEW</p>
      <h1>Units 1–6 study hub</h1>
      <p>Start with the mixed diagnostic, then use the guides and flashcards to review the topics you missed. This review ends with Thermochemistry; Unit 7 is not included.</p>
      <div className="feature-actions">
        <button className="primary" onClick={()=>document.getElementById('midterm-practice')?.focus()}>Start practice</button>
        <button className="feature-secondary" onClick={()=>document.getElementById('midterm-guides')?.focus()}>Find a unit guide</button>
      </div>
      <div className="midterm-stats"><span>6 one-page guides</span><span>18 Quizlet sets</span><span>36 original practice problems</span></div>
    </header>
    <section className="midterm-panel">
      <p className="eyebrow">REVIEW BY UNIT</p>
      <h2 id="midterm-guides" tabIndex={-1}>Study guides and Quizlet sets</h2>
      <label className="midterm-picker">Study guide unit
        <select value={unit} onChange={e=>setUnit(e.target.value as MidtermUnit)}>
          {covered.map(([n,title])=><option key={n} value={n}>{n}. {title}</option>)}
        </select>
      </label>
      <div className="midterm-guide">
        <h3>{info.focus}</h3>
        <ul>{info.steps.map(step=><li key={step}>{step}</li>)}</ul>
        <p><strong>Watch for:</strong> {info.trap}</p>
        <div className="feature-actions">
          <a className="primary thermochem-pdf-link" href={pdfLink(unit)} target="_blank" rel="noopener">Open printable Unit {unit} PDF</a>
          <button className="feature-secondary" onClick={()=>navigate(`/blue-sheet/${unit}`)}>View the full Blue Sheet page</button>
        </div>
      </div>
      <QuizletReview key={unit} unit={unit} title={selectedUnit[1]}/>
    </section>
    <section className="midterm-panel">
      <p className="eyebrow">CHECK WHAT YOU KNOW</p>
      <h2 id="midterm-practice" tabIndex={-1}>Practice problems</h2>
      <p>These are original review questions, not AP Classroom copies. Pick a unit to drill or mix all six.</p>
      <label className="midterm-picker">Practice scope
        <select value={filter} onChange={e=>setFilter(e.target.value as MidtermUnit|'mixed')}>
          <option value="mixed">Mixed: Units 1–6</option>
          {covered.map(([n,title])=><option key={n} value={n}>{n}. {title}</option>)}
        </select>
      </label>
      <MidtermPractice key={filter} questions={filter==='mixed'?mixed:formatted[filter]}/>
    </section>
    <aside className="midterm-panel midterm-extra">
      <h2>More practice</h2>
      <p>Try longer written answers for Thermochemistry or drill more bonding questions.</p>
      <div className="feature-actions">
        <a className="feature-secondary" href="#/practice/released/6">Released Unit 6 free-response practice</a>
        <a className="feature-secondary" href="#/practice/ap/2">Unit 2 AP-style practice</a>
        <a className="feature-secondary" href="https://apcentral.collegeboard.org/courses/ap-chemistry/exam/past-exam-questions" target="_blank" rel="noopener">College Board released question archive ↗</a>
      </div>
    </aside>
  </main>;
}

function MidtermPractice({questions}:{questions:typeof mixed}){
  const [number,setNumber]=useState(0);
  const [responses,setResponses]=useState<Record<number,string>>({});
  const [checked,setChecked]=useState<Record<number,boolean>>({});
  const q=questions[number];
  const response=responses[number]??'';
  const revealed=checked[number];
  const answerMatches=response===q.correct;
  const done=Object.keys(checked).length;
  const go=(n:number)=>{
    setNumber(n);
    requestAnimationFrame(()=>document.getElementById('midterm-question-position')?.focus({preventScroll:true}));
  };
  return <div className="midterm-question">
    <div className="midterm-question-top">
      <p id="midterm-question-position" tabIndex={-1}>Question {number+1} / {questions.length} · Topic {q.topic}</p>
      <label>Jump to question <select value={number} onChange={e=>go(Number(e.target.value))}>
        {questions.map((question,i)=><option key={i} value={i}>{i+1}. Topic {question.topic}{checked[i]?' (checked)':''}</option>)}
      </select></label>
    </div>
    <fieldset key={number}>
      <legend>{q.prompt}</legend>
      {q.options.map((option,i)=><label key={option} className="midterm-option">
        <input type="radio" name="midterm-answer" value={option} checked={response===option} disabled={revealed}
          onChange={()=>setResponses(previous=>({...previous,[number]:option}))}/>
        <span><b>{String.fromCharCode(65+i)}.</b> {option}</span>
      </label>)}
    </fieldset>
    {!revealed && <button type="button" className="primary" disabled={!response}
      onClick={()=>setChecked(previous=>({...previous,[number]:true}))}>Check answer</button>}
    {revealed && <div className="midterm-feedback" role="status">
      <strong>{answerMatches?'Correct.':`Not quite. Answer: ${q.correct}`}</strong>
      <p>{q.explanation}</p>
    </div>}
    <div className="midterm-question-nav">
      <button className="feature-secondary" disabled={number===0} onClick={()=>go(number-1)}>Back</button>
      <span>{done} of {questions.length} checked</span>
      <button className="feature-secondary" disabled={number===questions.length-1} onClick={()=>go(number+1)}>Next</button>
    </div>
  </div>
}
