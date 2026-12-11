import { useEffect, useState } from 'react';
import { units, topics } from './content/config';
import { homeFeature } from './content/homeFeature';
import { LessonView } from './components/LessonView';
import { PracticeView } from './components/PracticeView';
import { APPracticeView } from './components/APPracticeView';
import { PeriodicTableWindow } from './components/PeriodicTableWindow';
import { MidtermPage } from './components/MidtermPage';
import { BlueSheetPage } from './components/BlueSheetPage';
import { ReleasedThermochemistryPractice } from './components/ReleasedThermochemistryPractice';
import type { TopicId } from './content/types';

const getPath=()=>location.hash.slice(1)||'/';
export default function App(){const [path,setPath]=useState(getPath),[periodicOpen,setPeriodicOpen]=useState(false);useEffect(()=>{const f=()=>setPath(getPath());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);const navigate=(p:string)=>{location.hash=p;setPath(p);if(typeof scrollTo==='function')scrollTo({top:0,behavior:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 if(path==='/practice/released/6')return <ReleasedThermochemistryPractice navigate={navigate}/>;
 const blueSheet=path.match(/^\/blue-sheet(?:\/([1-9]))?$/);const ap=path.match(/^\/practice\/ap\/(2(?:\.[1-7])?)$/);if(ap)return <APPracticeView scope={ap[1] as TopicId|'2'} navigate={navigate}/>;
 const concepts=path.match(/^\/practice\/concepts\/(2(?:\.[1-7])?)$/),m=path.match(/^\/(learn|practice)\/(2\.[1-7])/);let content;if(concepts)content=<PracticeView topic={concepts[1] as TopicId|'2'} navigate={navigate}/>;else if(m)content=m[1]==='learn'?<LessonView topic={m[2] as TopicId} navigate={navigate}/>:<PracticeView topic={m[2] as TopicId} navigate={navigate}/>;else if(path==='/midterm')content=<MidtermPage navigate={navigate}/>;else if(path==='/unit/2')content=<UnitDashboard navigate={navigate}/>;else if(blueSheet)content=<BlueSheetPage navigate={navigate} unit={blueSheet[1]}/>;else content=<Dashboard navigate={navigate}/>;
 return <><header className="site-header"><button className="brand" onClick={()=>navigate('/')}><span>AP Chemistry</span><small>By AP</small></button><nav aria-label="Primary"><button onClick={()=>navigate('/')}>Units</button><button onClick={()=>navigate('/blue-sheet/6')}>Unit 6</button><button className="blue-sheet-nav" onClick={()=>navigate('/blue-sheet/6')}>Blue Sheet</button><button onClick={()=>navigate('/midterm')}>Midterm</button><button className="periodic-trigger" aria-expanded={periodicOpen} onClick={()=>setPeriodicOpen(v=>!v)}><span aria-hidden="true">⚛</span> Periodic table</button></nav></header>{periodicOpen&&<PeriodicTableWindow onClose={()=>setPeriodicOpen(false)}/>} {content}<footer><strong>AP Chemistry</strong><span>Independent learning and practice resource. Not affiliated with or endorsed by the College Board.</span><span>No accounts. No scores. No tracking.</span></footer></>}
function Dashboard({navigate}:{navigate:(p:string)=>void}){
 return <main id="main" className="page">
  {homeFeature.kind==='midterm'?<header className="hero">
   <p className="eyebrow">FEATURED · MIDTERM REVIEW</p>
   <h1>AP Chemistry Midterm</h1>
   <p>Review Units 1–6 with printable study guides, flashcards, and a mixed practice set with explanations.</p>
   <div className="feature-actions">
    <button className="primary" onClick={()=>navigate('/midterm')}>Open midterm review <span>→</span></button>
    <button className="feature-secondary" onClick={()=>navigate('/blue-sheet/6')}>Unit 6 Thermochemistry</button>
   </div>
   <div className="hero-stats"><div><strong>6</strong><span>printable study guides</span></div><div><strong>18</strong><span>Quizlet sets</span></div><div><strong>36</strong><span>practice problems</span></div></div>
  </header>:<header className="hero">
   <p className="eyebrow">ACTIVE UNIT · 6</p>
   <h1>Thermochemistry</h1>
   <p>Review heat transfer, calorimetry, phase changes, and Hess’s law, then try released AP free-response problems.</p>
   <div className="feature-actions">
    <button className="primary" onClick={()=>navigate('/blue-sheet/6')}>Explore active Unit 6 <span>→</span></button>
    <button className="feature-secondary" onClick={()=>navigate('/practice/released/6')}>Practice released questions</button>
   </div>
   <div className="hero-stats"><div><strong>9</strong><span>thermochemistry topics</span></div><div><strong>7</strong><span>released-question exercises</span></div><div><strong>3</strong><span>Quizlet sets per unit</span></div></div>
  </header>}
  <section className="dashboard-midterm" aria-labelledby="dashboard-midterm-title">
   <div><h2 id="dashboard-midterm-title">Midterm review · Units 1–6</h2><p>Printable guides, embedded Quizlet sets, and practice with explanations.</p></div>
   <button className="feature-secondary" onClick={()=>navigate('/midterm')}>Midterm study hub</button>
  </section>
  <section>
   <div className="section-head"><div><p className="eyebrow">COURSE MAP</p><h2>Nine AP Chemistry units</h2></div><p>Every unit has a printable Blue Sheet and Quizlet review. Unit 2 also has interactive lessons and practice.</p></div>
   <div className="unit-grid">{units.map(([n,title])=><article key={n} className="unit-card active" aria-current={n==='6'?'true':undefined}>
    <span className="unit-index">0{n}</span><div><p>{n==='2'?'LESSONS + PRACTICE':n==='6'?'ACTIVE UNIT':'STUDY RESOURCE'}</p><h3>{title}</h3>
    {n==='2'&&<button onClick={()=>navigate('/unit/2')}>Open unit <span>→</span></button>}
    <button onClick={()=>navigate(`/blue-sheet/${n}`)}>Unit {n} Blue Sheet <span>→</span></button>
    </div></article>)}</div>
  </section>
 </main>
}
function UnitDashboard({navigate}:{navigate:(p:string)=>void}){return <main id="main" className="page"><nav className="crumbs"><button onClick={()=>navigate('/')}>All units</button><span>/</span><span>Unit 2</span></nav><header className="unit-hero"><p className="eyebrow">UNIT 2 · 7–9% OF AP EXAM</p><h1>Compound Structure<br/>and Properties</h1><p>Move from bonds and energy to Lewis diagrams, resonance, and three-dimensional structure. Learn each topic, explore it interactively, then practice in the AP-style test environment.</p></header><section className="unit-practice-launch"><div><p className="eyebrow">WHOLE UNIT</p><h2>Ready to mix all seven topics?</h2><p>Choose interactive concept practice or a focused AP-style multiple-choice session.</p></div><div><button onClick={()=>navigate('/practice/concepts/2')}>Practice Concepts</button><button className="primary" onClick={()=>navigate('/practice/ap/2')}>Practice AP <span>→</span></button></div></section><div className="topic-list">{topics.map((t,i)=><article key={t.id}><span className="topic-num">{t.id}</span><div><p className="eyebrow">TOPIC {String(i+1).padStart(2,'0')}</p><h2>{t.title}</h2><p>{t.blurb}</p></div><div className="topic-actions"><button onClick={()=>navigate(`/learn/${t.id}`)}>Learn</button><button onClick={()=>navigate(`/practice/concepts/${t.id}`)}>Practice Concepts</button><button className="primary" onClick={()=>navigate(`/practice/ap/${t.id}`)}>Practice AP <span>→</span></button></div></article>)}</div></main>}
