"""Build the printable blue sheets (requires ReportLab + Poppler + DejaVu Sans)."""
import json, re, subprocess
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

root = Path(__file__).resolve().parents[1]
font = Path('/usr/share/fonts/truetype/dejavu')
pdfmetrics.registerFont(TTFont('Body',str(font/'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('Head',str(font/'DejaVuSans-Bold.ttf')))
palette = dict(ink='#152640', blue='#174b80', light='#eaf2fc', panel='#f8fbfe', edge='#b8cce3', muted='#445d78')
def color(name): return colors.HexColor(palette[name])
def rect(c,x,y,w,h,fill='light',stroke=None,r=0):
    c.setFillColor(color(fill))
    if stroke: c.setStrokeColor(color(stroke))
    c.roundRect(x,y,w,h,r,fill=1,stroke=bool(stroke))
def line(c,x,y,a,b,ink='blue',width=.85):
    c.setStrokeColor(color(ink)); c.setLineWidth(width); c.line(x,y,a,b)
def label(c,x,y,t,size=8,weight='Body',ink='ink'):
    c.setFillColor(color(ink)); c.setFont(weight,size); c.drawString(x,y,t)
def para(t,size=9.3,ink='ink',weight='Body'):
    t = re.sub(r'_([A-Za-z]+)',r'<sub>\1</sub>',escape(t))
    return Paragraph(t,ParagraphStyle('p',fontName=weight,fontSize=size,leading=size*1.37,textColor=color(ink)))

tables={
 'trend':[('Across a period →','radius ↓  |  IE and EN ↑'),('Down a group ↓','radius ↑  |  IE and EN ↓')],
 'vsepr':[
  ('Domains','0 lone pairs','1 lone pair','2+ lone pairs'),
  ('2 / 180°','linear','—','—'),('3 / 120°','trig. planar','bent','—'),
  ('4 / 109.5°','tetrahedral','trig. pyramid','bent'),
  ('5 / 90°, 120°','trig. bipyramid','seesaw','T-shape; linear*'),
  ('6 / 90°','octahedral','square pyramid','square planar'),
  ('* 3 lone pairs on 5 domains.','','','')],
 'mole':[('Given','→ mol given','→ mol target','→ requested unit'),('mass / M','or molarity × L','× νtarget/νgiven','e.g., × M for g')],
 'orders':[
  ('Order','Linear plot','Slope','t½'),
  ('0','[A] vs. t','−k','[A]₀/(2k)'),
  ('1','ln[A] vs. t','−k','0.693/k'),
  ('2*','1/[A] vs. t','+k','1/(k[A]₀)'),
  ('* For rate = k[A]².','','','')],
 'qk':[('Q < K','Q = K','Q > K'),('Net → products','Equilibrium','Net → reactants')],
 'signs':[('ΔH','ΔS','Forward thermodynamically favored'),
  ('−','+','All T'),('+','−','No T'),('−','−','Low T'),('+','+','High T')],
 'cell':[('Galvanic (voltaic)','Anode (−) → e⁻ → Cathode (+)'),
  ('Electrolytic','Anode (+) and Cathode (−); powered'),
  ('Always','Oxidation at anode; reduction at cathode')]
}

def visual_h(key): return len(tables[key])*16+3 if key in tables else 94
def visual(c,key,x,y,w):
    if key in tables:
        rows=tables[key]; n=len(rows[0]); proportions={
            'signs':[.12,.12,.76], 'orders':[.22,.31,.17,.3], 'cell':[.36,.64],
            'trend':[.45,.55],'vsepr':[.20,.25,.24,.31],'mole':[.16,.27,.28,.29]
        }.get(key,[1/n]*n)
        for j,row in enumerate(rows):
            top=y+(len(rows)-j)*16
            rect(c,x,top-15,w,15,'light' if j%2==0 else 'panel')
            xx=x+4
            for value,part in zip(row,proportions):
                label(c,xx,top-10.5,value,7.2,'Head' if j==0 else 'Body','blue' if j==0 else 'ink'); xx+=w*part
        return
    if key=='exoendo':
        for i,(name,level) in enumerate([('Exothermic',.18),('Endothermic',.52)]):
            a=x+7+i*(w/2); b=y+16
            line(c,a,b,a,b+55,'muted');line(c,a,b,a+105,b,'muted')
            label(c,a+13,b+58,name,7.4,'Head','blue');label(c,a+27,b-11,'Reaction progress',7,ink='muted')
            label(c,a+2,b+47,'H',7,ink='muted')
            start=30 if i==0 else 11; end=level*52
            p=c.beginPath();p.moveTo(a+7,b+start)
            p.curveTo(a+36,b+start,a+33,b+45,a+58,b+45)
            p.curveTo(a+76,b+45,a+76,b+end,a+98,b+end)
            c.setStrokeColor(color('blue'));c.setLineWidth(1.55);c.drawPath(p)
        return
    if key=='heating':
        a=x+20;b=y+15
        line(c,a,b,a,b+64,'muted');line(c,a,b,a+220,b,'muted')
        coords=[(0,4),(33,21),(77,21),(116,40),(170,40),(213,61)]
        for (x1,y1),(x2,y2) in zip(coords,coords[1:]): line(c,a+x1,b+y1,a+x2,b+y2,width=1.55)
        label(c,a+37,b+25,'Melting',7.4);label(c,a+123,b+44,'Boiling',7.4)
        label(c,a+2,b+67,'Temperature',7.4,ink='muted');label(c,a+162,b-12,'Heat added',7.4,ink='muted')
        return
    x0=x+22; y0=y+17; ww=w-35; hh=58
    X=lambda a:x0+ww*a
    Y=lambda a:y0+hh*a
    line(c,x0,y0,x0,Y(1.06),'muted'); line(c,x0,y0,X(1.04),y0,'muted')
    xf,yf={
       'isotope':('m/z','Relative abundance'), 'well':('Bond distance','Potential energy'),
       'beer':('Concentration','Absorbance'), 'profile':('Reaction progress','Potential energy'),
       'titration':('Strong base added','pH')
    }[key]
    label(c,x0,Y(1.06)+3,yf,7.4,ink='muted'); label(c,X(.52),y+3,xf,7.4,ink='muted')
    def path(start,segs):
        p=c.beginPath(); p.moveTo(X(start[0]),Y(start[1]))
        for u,v,a,b,i,j in segs: p.curveTo(X(u),Y(v),X(a),Y(b),X(i),Y(j))
        c.setStrokeColor(color('blue'));c.setLineWidth(1.45);c.drawPath(p)
    def dot(a,b):
        c.setFillColor(color('blue'));c.circle(X(a),Y(b),2,fill=1,stroke=0)
    if key=='isotope':
        for a,b,t in [(0.25,.73,'75%'),(.7,.24,'25%')]:
            line(c,X(a),y0,X(a),Y(b),width=2);label(c,X(a)-9,Y(b)+4,t,7.3)
    if key=='well':
        line(c,x0,Y(.64),X(1),Y(.64),'edge')
        path((.06,1),[(.18,.98,.20,.17,.39,.16),(.58,.14,.63,.58,1,.63)])
        dot(.39,.16); label(c,X(.46),Y(.07),'Bond length at minimum',7.1)
    if key=='beer':
        line(c,x0,y0,X(.94),Y(.84),width=1.6)
        for a in (.20,.39,.59,.8):dot(a,a*.84/.94)
        label(c,X(.35),Y(.69),'slope = εb',7.5,'Head','blue')
    if key=='profile':
        path((.02,.30),[(.19,.30,.19,.84,.30,.84),(.40,.85,.41,.41,.50,.41),(.64,.41,.64,.72,.72,.72),(.82,.70,.85,.18,1,.18)])
        label(c,X(.35),Y(.27),'Intermediate',7.1);label(c,X(.12),Y(.92),'TS₁',7.4);label(c,X(.72),Y(.8),'TS₂',7.4)
    if key=='titration':
        path((.02,.16),[(.10,.30,.25,.37,.44,.39),(.61,.42,.60,.67,.65,.79),(.70,.90,.80,.91,1,.94)])
        for a,b,t,dx in [(.33,.37,'½ eq: pH = pKₐ',-41),(.63,.68,'Equivalence',4)]:
            line(c,X(a),y0,X(a),Y(b),'edge');dot(a,b);label(c,X(a)+dx,Y(b)+5,t,7.1)

def render(n,unit):
    title,split,tip,topics=unit
    target=root/'public'/'assets'/f'unit{n}'
    target.mkdir(parents=True,exist_ok=True)
    pdf=target/('thermochemistry-blue-sheet.pdf' if n == '6' else 'blue-sheet.pdf')
    c=canvas.Canvas(str(pdf),pagesize=(612,792),pageCompression=1)
    c.setTitle(f'AP Chemistry Unit {n}: {title} Blue Sheet')
    c.setAuthor('AP Chemistry Study Site')
    rect(c,25,708,562,58,r=7)
    label(c,37,739,title+' Blue Sheet',22 if len(title)<30 else 19,'Head')
    label(c,38,720,f'AP CHEMISTRY  /  TOPICS {n}.1–{n}.{len(topics)}  /  ONE SIDE',9,'Head','blue')
    def prepare(col,sz):
        blocks=[]
        for index,entry in col:
            name,body,*v=entry
            heading=para(f'{n}.{index} {name}',10.35,'blue','Head')
            p=para(body,sz)
            sh=heading.wrap(254,999)[1]; ph=p.wrap(254,999)[1]
            vh=visual_h(v[0]) if v else 0
            blocks.append((heading,p,sh,ph,v,vh,22+sh+ph+vh))
        return blocks
    cols=[list(enumerate(topics[:split],1)),list(enumerate(topics[split:],split+1))]
    available=628
    for font_size in [10.1,9.8,9.5,9.2,8.9,8.6]:
        blocks=[prepare(col,font_size) for col in cols]
        totals=[sum(b[-1] for b in col)+8*(len(col)-1) for col in blocks]
        if max(totals)<=available:break
    else: raise ValueError((n,totals))
    for x,col,total in zip([25,311],blocks,totals):
        y=696
        slack=max(0,available-total)/len(col)
        for heading,p,sh,ph,v,vh,h in col:
            h+=slack
            rect(c,x,y-h,276,h,'panel','edge',5)
            rect(c,x+.55,y-sh-11,274.9,sh+10,'light',r=4)
            heading.drawOn(c,x+10,y-sh-5)
            body_top=y-sh-18
            p.drawOn(c,x+10,body_top-ph)
            if v:
                vy=body_top-ph-5-vh-(slack*.35)
                visual(c,v[0],x+9,vy,258)
            y-=h+8
        assert y>=59
    line(c,25,57,587,57,'edge')
    label(c,25,43,'QUICK CHECK',8,'Head','blue')
    p=para(tip,8.1,'muted')
    p.drawOn(c,92,53-p.wrap(495,90)[1])
    label(c,25,27,'Reference: College Board AP Chemistry course framework  •  Original study notes',7.2,ink='muted')
    c.linkURL('https://apcentral.collegeboard.org/courses/ap-chemistry',(25,24,420,37),relative=0)
    c.showPage(); c.save()
    subprocess.run(['pdftoppm','-scale-to-x','1190','-scale-to-y','1540','-png','-singlefile',str(pdf),str(pdf.with_suffix(''))],check=True)
    print(f'Unit {n}: {len(topics)} topics at {font_size} pt; column heights {totals}')

for n,data in json.loads((root/'content/blue-sheets/units.json').read_text()).items():
    render(n,data)
