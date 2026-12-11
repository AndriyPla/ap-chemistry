import { cleanup,render,screen,fireEvent } from '@testing-library/react';
import { afterEach,describe,expect,it } from 'vitest';
import App from '../App';
afterEach(cleanup);
describe('student workflows',()=>{
 it('opens Unit 2 and a lesson without exposing scores or login',()=>{location.hash='/';render(<App/>);fireEvent.click(screen.getByRole('button',{name:/explore active unit 2/i}));expect(screen.getByText(/Compound Structure/)).toBeInTheDocument();expect(screen.queryByText(/log in|score:/i)).not.toBeInTheDocument();fireEvent.click(screen.getAllByRole('button',{name:'Learn'})[0]);expect(screen.getByText('Learning objectives')).toBeInTheDocument()});
 it('opens the periodic table and exposes element details',()=>{location.hash='/';render(<App/>);fireEvent.click(screen.getAllByRole('button',{name:/periodic table/i}).at(-1)!);expect(screen.getByLabelText('Interactive periodic table')).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Copper, atomic number 29, atomic mass 63.546'}));expect(screen.getByText('Atomic number 29')).toBeInTheDocument()});
 it('checks an alloy particle-structure model',()=>{location.hash='/practice/2.4';render(<App/>);fireEvent.click(screen.getByRole('radio',{name:/Pure metal/}));fireEvent.click(screen.getByRole('button',{name:'Check structure'}));expect(screen.getByText(/Correct. Only copper atoms/)).toBeInTheDocument()});
 it('provides three visual guides on every Unit 2 lesson',()=>{for(const topic of ['2.1','2.2','2.3','2.4','2.5','2.6','2.7']){location.hash=`/learn/${topic}`;const view=render(<App/>);expect(view.container.querySelectorAll('.step-visual')).toHaveLength(3);view.unmount()}});
 it('opens a printable Unit 2 Blue Sheet and exposes eight resize handles',()=>{location.hash='/blue-sheet';const view=render(<App/>);expect(screen.getByLabelText('Unit 2 printable blue sheet')).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:/periodic table/i}));expect(view.container.querySelectorAll('.resize-handle')).toHaveLength(8)});
 it('opens the Unit 6 PDF from the Blue Sheet selector',()=>{location.hash='/blue-sheet';render(<App/>);fireEvent.change(screen.getByLabelText('AP Chemistry unit'),{target:{value:'6'}});expect(location.hash).toBe('#/blue-sheet/6');expect(screen.getByRole('heading',{name:'Thermochemistry Blue Sheet'})).toBeInTheDocument();expect(screen.getByRole('link',{name:'Download PDF'}).getAttribute('href')).toMatch(/assets\/unit6\/thermochemistry-blue-sheet\.pdf$/);expect(screen.getByRole('img',{name:/Preview of the one-page Thermochemistry/i})).toBeInTheDocument()});
 it('opens the Unit 6 Blue Sheet from a direct link',()=>{location.hash='/blue-sheet/6';render(<App/>);expect(screen.getByLabelText('AP Chemistry unit')).toHaveValue('6');expect(screen.getByRole('link',{name:'Open / Print PDF'})).toHaveAttribute('target','_blank')});
 it('offers previews and printable PDFs for all nine units',()=>{
  location.hash='/';const {container}=render(<App/>);
  for(const n of ['1','2','3','4','5','6','7','8','9']){
   fireEvent.click(screen.getByRole('button',{name:new RegExp(`Unit ${n} Blue Sheet`,'i')}));
   expect(location.hash).toBe(`#/blue-sheet/${n}`);
   expect(screen.getByRole('link',{name:'Download PDF'})).toHaveAttribute('href',expect.stringContaining(`assets/unit${n}/`));
   expect(screen.getByRole('img',{name:/preview of the one-page/i})).toBeVisible();
   expect(container.querySelector('iframe')).toBeNull();
   fireEvent.click(screen.getByRole('button',{name:'All units'}));
  }
 });
 it('starts the external Quizlet embed only when requested and resets it when units change',()=>{
  location.hash='/blue-sheet/5';const {container}=render(<App/>);
  expect(container.querySelector('iframe')).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'Study here with Quizlet'}));
  expect(screen.getByTitle(/Quizlet Unit 5/)).toHaveAttribute('src','https://quizlet.com/1172204884/flashcards/embed');
  fireEvent.change(screen.getByLabelText('AP Chemistry unit'),{target:{value:'4'}});
  expect(container.querySelector('iframe')).toBeNull();
  expect(screen.getByRole('link',{name:/Open the set on Quizlet/})).toHaveAttribute('href',expect.stringContaining('1150038036'));
 });
 it('links to official Unit 6 practice from the blue sheet',()=>{location.hash='/blue-sheet/6';render(<App/>);expect(screen.getByRole('link',{name:'Practice released AP questions'})).toHaveAttribute('href','#/practice/released/6')});
 it('shows released questions with matched scoring, navigation, and per-question notes',()=>{
  location.hash='/practice/released/6';render(<App/>);
  expect(screen.getByRole('heading',{name:'Unit 6 Thermochemistry Practice'})).toBeInTheDocument();
  expect(screen.getByRole('link',{name:/Open official question PDF/})).toHaveAttribute('href','https://apcentral.collegeboard.org/media/pdf/ap26-frq-chemistry.pdf#page=3');
  const scoring=screen.getByText('Check the official scoring guide');fireEvent.click(scoring);expect(scoring.closest('details')).toHaveAttribute('open');
  expect(screen.getByText(/Open scoring guidelines for 2026/)).toHaveAttribute('href','https://apcentral.collegeboard.org/media/pdf/ap26-sg-chemistry.pdf#page=2');
  fireEvent.change(screen.getByRole('textbox',{name:/Scratch work/}),{target:{value:'q = mcΔT'}});
  fireEvent.click(screen.getByRole('button',{name:'Mark for Review'}));fireEvent.click(screen.getByRole('button',{name:'Next'}));
  expect(screen.getByRole('textbox',{name:/Scratch work/})).toHaveValue('');
  expect(scoring).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Back'}));expect(screen.getByRole('textbox',{name:/Scratch work/})).toHaveValue('q = mcΔT');
  expect(screen.getByRole('button',{name:'Marked for Review'})).toHaveAttribute('aria-pressed','true');
 });
 it('offers concept and AP practice for topics and the whole unit',()=>{location.hash='/unit/2';render(<App/>);expect(screen.getAllByRole('button',{name:'Practice Concepts'})).toHaveLength(8);expect(screen.getAllByRole('button',{name:/Practice AP/})).toHaveLength(8)});
 it('opens the focused AP-style practice player without an empty stimulus placeholder',()=>{location.hash='/practice/ap/2.1';const view=render(<App/>);expect(screen.getByText(/Question 1 of/)).toBeInTheDocument();expect(screen.getByRole('button',{name:/Mark for Review/})).toBeInTheDocument();expect(screen.getByRole('button',{name:/Highlights & Notes/})).toBeInTheDocument();expect(view.container.querySelector('.ap-stimulus')).not.toBeInTheDocument()});
 it('shows the candidate diagrams required by AP bank question 107',()=>{location.hash='/practice/ap/2.5';render(<App/>);for(let i=0;i<6;i++)fireEvent.click(screen.getByRole('button',{name:'Next'}));expect(screen.getByRole('img',{name:/five candidate electron-dot diagrams/i})).toBeInTheDocument();expect(screen.getByText(/Which candidate correctly represents N₂/)).toBeInTheDocument()});
 it('starts a 90-second question timer and permits guided retries',()=>{location.hash='/practice/ap/2.1';render(<App/>);expect(screen.getByLabelText('90 seconds remaining')).toHaveTextContent('1:30');fireEvent.click(screen.getByRole('radio',{name:/Localized electron pairs shared equally/}));fireEvent.click(screen.getByRole('button',{name:/Check Answer/}));expect(screen.getByText('Incorrect — keep trying')).toBeInTheDocument();expect(screen.getByText(/Recheck how the particles are held together/)).toBeInTheDocument();fireEvent.click(screen.getByRole('radio',{name:/Electrostatic attractions among/}));expect(screen.queryByText('Incorrect — keep trying')).not.toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:/Check Answer/}));expect(screen.getByText('Correct')).toBeInTheDocument()});
});
