import { units } from '../content/config';
import { QuizletReview } from './QuizletReview';
import sheets from '../../content/blue-sheets/units.json';

const base = import.meta.env.BASE_URL;
function isSheetUnit(unit: string): unit is keyof typeof sheets {
  return Object.hasOwn(sheets, unit);
}
function source(unit: string, extension: 'pdf' | 'png') {
  return `${base}assets/unit${unit}/${unit === '6' ? 'thermochemistry-blue-sheet' : 'blue-sheet'}.${extension}`;
}
export function BlueSheetPage({ navigate, unit = '2' }: { navigate: (path: string) => void; unit?: string }) {
  const title = units.find(([n]) => n === unit)?.[1] ?? 'AP Chemistry';
  const topicRows = isSheetUnit(unit) ? sheets[unit][3] : undefined;
  const notes = Array.isArray(topicRows) ? topicRows : undefined;
  const lastTopic = notes?.length ?? 9;
  const pdf = source(unit, 'pdf');
  return <main id="main" className="page blue-sheet-page">
    <nav className="crumbs"><button onClick={() => navigate('/')}>All units</button><span>/</span><span>Blue Sheets</span></nav>
    <header className="blue-sheet-head">
      <div><p className="eyebrow">ONE-SIDED STUDY NOTES</p><h1>Blue Sheets</h1><p>Choose any AP Chemistry unit for a single letter-size page of numbered topics, formulas, and quick visuals.</p></div>
      <div className="blue-sheet-controls">
        <label>AP Chemistry unit<select value={unit} onChange={e => navigate(`/blue-sheet/${e.target.value}`)}>
          {units.map(([n, name]) => <option key={n} value={n}>{n}. {name}</option>)}
        </select></label>
        <a className="primary thermochem-pdf-link" href={pdf} target="_blank" rel="noopener">Open / Print PDF</a>
        <button className="thermochem-pdf-link unit6-practice-link" type="button" onClick={() => document.getElementById(`quizlet-${unit}`)?.focus()}>Jump to Quizlet review</button>
        {unit === '6' && <a className="thermochem-pdf-link unit6-practice-link" href="#/practice/released/6">Practice released AP questions</a>}
      </div>
    </header>
    <section className="thermochem-sheet" aria-label={`Unit ${unit} printable blue sheet`}>
      <header><div><p className="eyebrow">UNIT {unit} · TOPICS {unit}.1–{unit}.{lastTopic}</p><h2>{title} Blue Sheet</h2>
        <p>{unit === '6' ? 'Heat transfer, calorimetry, phase changes, reaction enthalpy, and Hess’s law.' : 'One letter-size page. Use the PDF for full-size charts and printing.'}</p>
      </div><a className="thermochem-pdf-link" href={pdf} download>Download PDF</a></header>
      <a className="thermochem-preview" href={pdf} target="_blank" rel="noopener" aria-label={`Open the Unit ${unit} PDF`}>
        <img src={source(unit,'png')} width="1190" height="1540" alt={`Preview of the one-page ${title} Blue Sheet, topics ${unit}.1 through ${unit}.${lastTopic}`}/>
      </a>
      {notes && <details className="blue-sheet-notes"><summary>Read the topic notes as text</summary>
        {notes.map(([heading, body],i) => <div key={heading}><h3>{unit}.{i+1} {heading}</h3><p>{body.split(/(_[a-z]+)/gi).map((part, index) => part.startsWith('_') ? <sub key={index}>{part.slice(1)}</sub> : part)}</p></div>)}
      </details>}
    </section>
    <QuizletReview key={unit} unit={unit} title={title}/>
  </main>;
}
