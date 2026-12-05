"""Build the three DOCX files from their sibling Markdown sources.
Run with the document skill's bundled Python. Rendering is a separate QA step.
"""
from pathlib import Path
import re, hashlib, json
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_BREAK
from docx.opc.constants import RELATIONSHIP_TYPE as RT

ROOT = Path(__file__).resolve().parent
FONT = 'Times New Roman'
INLINE = re.compile(r'(\*\*.*?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))')

def plain(text):
    text = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', text)
    return text.replace('**','').replace('`','')

def font(run, size=None):
    run.font.name=FONT
    if size: run.font.size=Pt(size)
    rfonts=run._r.get_or_add_rPr().get_or_add_rFonts()
    for key in ['ascii','hAnsi','eastAsia','cs']: rfonts.set(qn('w:'+key),FONT)
    for key in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:
        rfonts.attrib.pop(qn('w:'+key),None)
    return run

def text_run(p, text, bold=False, size=None):
    # Explicit symbol font prevents empty-checkbox substitution/missing glyphs.
    for part in re.split('(☐)',text):
        if not part: continue
        r=font(p.add_run(part),size);r.bold=bold
        if part=='☐':
            r.font.name='DejaVu Sans'
            r._r.rPr.rFonts.set(qn('w:ascii'),'DejaVu Sans')
            r._r.rPr.rFonts.set(qn('w:hAnsi'),'DejaVu Sans')

def link(p,label,target,size=None):
    if not target.startswith(('http://','https://')):
        target='https://github.com/thamtumang/thamtumang.github.io/blob/main/docs/teaching/vy/'+target
    h=OxmlElement('w:hyperlink');h.set(qn('r:id'),p.part.relate_to(target,RT.HYPERLINK,is_external=True))
    r=OxmlElement('w:r');rp=OxmlElement('w:rPr');rf=OxmlElement('w:rFonts')
    rf.set(qn('w:ascii'),FONT);rf.set(qn('w:hAnsi'),FONT);rp.append(rf)
    if size:
        sz=OxmlElement('w:sz');sz.set(qn('w:val'),str(int(size*2)));rp.append(sz)
    color=OxmlElement('w:color');color.set(qn('w:val'),'17365D');rp.append(color)
    under=OxmlElement('w:u');under.set(qn('w:val'),'single');rp.append(under)
    r.append(rp);t=OxmlElement('w:t');t.text=label;r.append(t);h.append(r);p._p.append(h)

def inline(p,text,size=None):
    for part in INLINE.split(text):
        if not part: continue
        if part.startswith('**'):text_run(p,part[2:-2],True,size)
        elif part.startswith('`'):text_run(p,part[1:-1],False,size)
        elif part.startswith('['):
            m=re.fullmatch(r'\[([^\]]+)\]\(([^)]+)\)',part);link(p,m[1],m[2],size)
        else:text_run(p,part,False,size)

def number(p,start):
    nums=p.part.numbering_part.element
    aid=max([int(x.get(qn('w:abstractNumId'))) for x in nums.findall(qn('w:abstractNum'))]+[0])+1
    nid=max([int(x.get(qn('w:numId'))) for x in nums.findall(qn('w:num'))]+[0])+1
    a=OxmlElement('w:abstractNum');a.set(qn('w:abstractNumId'),str(aid))
    lvl=OxmlElement('w:lvl');lvl.set(qn('w:ilvl'),'0')
    for tag,val in [('start',str(start)),('numFmt','decimal'),('lvlText','%1.'),('lvlJc','left')]:
        x=OxmlElement('w:'+tag);x.set(qn('w:val'),val);lvl.append(x)
    a.append(lvl);nums.append(a)
    n=OxmlElement('w:num');n.set(qn('w:numId'),str(nid));x=OxmlElement('w:abstractNumId');x.set(qn('w:val'),str(aid));n.append(x);nums.append(n)
    np=p._p.get_or_add_pPr().get_or_add_numPr();np.get_or_add_ilvl().val=0;np.get_or_add_numId().val=nid
    p.paragraph_format.left_indent=Cm(.55);p.paragraph_format.first_line_indent=Cm(-.55)

def setup():
    d=Document();s=d.sections[0];s.page_width=Cm(21);s.page_height=Cm(29.7)
    s.top_margin=s.bottom_margin=s.left_margin=s.right_margin=Cm(1.5)
    s.header_distance=s.footer_distance=Cm(.6)
    for name in ['Normal','Title','Heading 1','Heading 2','List Bullet','List Number','Footer']:
        st=d.styles[name];st.font.name=FONT;st.font.size=Pt(13);st.font.color.rgb=RGBColor(0,0,0)
        st.paragraph_format.line_spacing=1.0;st.paragraph_format.space_after=Pt(4)
        rf=st.element.get_or_add_rPr().get_or_add_rFonts()
        for k in ['ascii','hAnsi','eastAsia','cs']:rf.set(qn('w:'+k),FONT)
        for k in ['asciiTheme','hAnsiTheme','eastAsiaTheme','cstheme']:rf.attrib.pop(qn('w:'+k),None)
    d.styles['Title'].font.size=Pt(16);d.styles['Title'].font.bold=True
    d.styles['Title'].paragraph_format.space_after=Pt(7)
    for b in d.styles['Title'].element.xpath('./w:pPr/w:pBdr/w:bottom'):b.set(qn('w:val'),'nil')
    for name in ['Heading 1','Heading 2']:
        st=d.styles[name];st.font.size=Pt(14);st.font.bold=True
        st.paragraph_format.space_before=Pt(7);st.paragraph_format.space_after=Pt(4);st.paragraph_format.keep_with_next=True
    table_style=d.styles.add_style('Table Body',1);table_style.base_style=d.styles['Normal'];table_style.font.name=FONT;table_style.font.size=Pt(12)
    f=s.footer.paragraphs[0];font(f.add_run('Ca Vy, học liệu v2'),12)
    tab=OxmlElement('w:ptab')
    for key,val in [('alignment','right'),('relativeTo','margin'),('leader','none')]:tab.set(qn('w:'+key),val)
    f.add_run()._r.append(tab);fld=OxmlElement('w:fldSimple');fld.set(qn('w:instr'),'PAGE');f._p.append(fld)
    d.core_properties.author='Thám Tử Mạng';d.core_properties.title='Học liệu ca Vy';d.core_properties.comments='Generated from sibling Markdown; no assessment responses entered.'
    return d

def table(d,rows,kind,expected):
    n=len(rows[0]);t=d.add_table(rows=0,cols=n);t.alignment=WD_TABLE_ALIGNMENT.CENTER;t.autofit=False
    widths={4:[4.3,4.4,4.1,5.2],3:[7.3,4.6,6.1],2:[1.6,16.4]}[n]
    if rows[0][0]=='Giai đoạn':widths=[2.4,1.8,6.9,6.9]
    if rows[0][0]=='Mục tiêu':widths=[3.2,4.4,4.7,5.7]
    for col,w in zip(t.columns,widths):col.width=Cm(w)
    for idx,row in enumerate(rows):
        cells=t.add_row().cells
        for c,w in zip(cells,widths):c.width=Cm(w);c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.TOP
        group=idx>0 and row[0].startswith('**') and not any(row[1:])
        if group:cells[0].merge(cells[-1])
        trp=t.rows[-1]._tr.get_or_add_trPr();trp.append(OxmlElement('w:cantSplit'))
        if idx==0:trp.append(OxmlElement('w:tblHeader'))
        if kind=='C' and re.match(r'^[1-5][a-d]\.',plain(row[0])):
            h=OxmlElement('w:trHeight');h.set(qn('w:val'),'650');h.set(qn('w:hRule'),'atLeast');trp.append(h)
        for j,txt in enumerate(row):
            if group and j:continue
            c=cells[j];p=c.paragraphs[0];p.style='Table Body';p.paragraph_format.space_after=Pt(1);p.paragraph_format.line_spacing=1.0
            inline(p,txt,12);expected.append(plain(txt))
            if idx==0 or group:
                for r in p.runs:r.bold=True
                sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'EDEDED');c._tc.get_or_add_tcPr().append(sh)
                p.paragraph_format.keep_with_next=True
            mar=OxmlElement('w:tcMar')
            for side,val in [('top','55'),('bottom','55'),('left','75'),('right','75')]:
                x=OxmlElement('w:'+side);x.set(qn('w:w'),val);x.set(qn('w:type'),'dxa');mar.append(x)
            c._tc.get_or_add_tcPr().append(mar)
    pr=t._tbl.tblPr;b=OxmlElement('w:tblBorders')
    for side in ['top','left','bottom','right','insideH','insideV']:
        x=OxmlElement('w:'+side);x.set(qn('w:val'),'single');x.set(qn('w:sz'),'4');x.set(qn('w:color'),'B8B8B8');b.append(x)
    pr.append(b)

def build(path):
    d=setup();kind=path.name[0];expected=[];lines=path.read_text().splitlines();i=0;page_before=False
    while i<len(lines):
        line=lines[i].strip();i+=1
        if not line:continue
        if line=='<!-- WORD_PAGE_BREAK -->':page_before=True;continue
        if line.startswith('|'):
            rows=[]
            while True:
                row=[c.strip() for c in line.strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?',c) for c in row):rows.append(row)
                if i>=len(lines) or not lines[i].strip().startswith('|'):break
                line=lines[i].strip();i+=1
            table(d,rows,kind,expected);continue
        m=re.match(r'^(#{1,3})\s+(.*)',line)
        if m:
            p=d.add_paragraph(style='Title' if len(m[1])==1 else 'Heading 1');txt=m[2]
        else:
            p=d.add_paragraph();txt=line
            if line.startswith('> '):txt=line[2:]
            elif line.startswith('- '):p.style='List Bullet';txt=line[2:]
            else:
                m=re.match(r'^(\d+)\.\s+(.*)',line)
                if m:number(p,int(m[1]));txt=m[2]
        if page_before:p.paragraph_format.page_break_before=True;page_before=False
        inline(p,txt);expected.append(plain(txt))
        if txt.startswith('...'):
            p.paragraph_format.space_before=Pt(4);p.paragraph_format.space_after=Pt(8)
        p.paragraph_format.widow_control=True
    output=path.with_suffix('.docx');d.save(output)
    # Compare visible source text with native body paragraphs/cells in document order.
    got=[''.join(p.xpath('.//w:t/text()')) for p in d.element.body.xpath('.//w:p')]
    normal=lambda seq:[' '.join(x.split()) for x in seq if x.strip()]
    assert normal(expected)==normal(got),(path,normal(expected),normal(got))
    assert all(r._tr.trPr.find(qn('w:cantSplit')) is not None for t in d.tables for r in t.rows)
    assert all(t.rows[0]._tr.trPr.find(qn('w:tblHeader')) is not None for t in d.tables)
    print(json.dumps({'file':output.name,'source_sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'text_parity':True},ensure_ascii=False))

if __name__=='__main__':
    for p in sorted(ROOT.glob('[ABC]-*.md')):build(p)
