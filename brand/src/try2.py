import sys; sys.path.insert(0,'src')
from build import *
def badge(text, ink, field, size, tracking, sw, weight_font=FONT_MONO, tess=True):
    o=[f'<circle r="{R_OUT}" fill="{ink}"/>', f'<circle r="{R_IN}" fill="{field}"/>']
    if tess:
        # tesseract hidden: inner cube corners sit at +/- (R_IN/PHI?) 
        pass
    ch=cap_height(weight_font,size)
    g,_,_=text_group(weight_font,text,size,tracking,ink,cx=0,baseline=ch/2)
    o.append(g)
    return ''.join(o)
cells=[]
opts=[('TNT',64,6),('TNT',70,4),('TNTT',56,4),('TNTT',60,2)]
x=110
for t,sz,tr in opts:
    cells.append(f'<g transform="translate({x} 110)">{badge(t,SILVER,GREEN,sz,tr,0)}</g>')
    x+=220
s=svgdoc(880,220,''.join(cells),bg=MIST)
open('src/try2.svg','w').write(s)
