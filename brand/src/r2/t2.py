import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def row(txt,h,wT,wN,s,gap,dg,y,bar=None):
    widths=[wT if c=='T' else wN for c in txt]
    total=sum(widths)+gap*(len(txt)-1); x=-total/2; g=[]
    for c,w in zip(txt,widths):
        g.append(f'<g transform="translate({f(x)} {y-h/2:.2f})">'+(T(w,h,s,bar) if c=='T' else N(w,h,s,dg))+'</g>'); x+=w+gap
    return ''.join(g)
def badge(rows, ring_in=82):
    o=[f'<circle r="89" fill="{SILVER}"/>', f'<circle r="{ring_in}" fill="{GREEN}"/>']
    o.append(f'<g fill="{SILVER}">'+''.join(rows)+'</g>')
    return ''.join(o)
def tess_badge(rows):
    # tesseract outline: outer square + inner square rotated? use rounded? We'll draw outer square circle combo
    o=[]
    return o
opts=[
 badge([row('TNT',76,50,56,16,8,None,0)]),
 badge([row('TNT',72,48,56,15,9,None,0)], ring_in=84),
 badge([row('TN',58,46,56,14,8,13,-34),row('TT',58,46,56,14,8,None,34)]),
 badge([row('TN',54,44,54,13,9,12,-33),row('TT',54,44,54,13,9,None,33)], ring_in=84),
]
cells=[];x=0
for b in opts:
    cells.append(f'<g transform="translate({x+93} 93)">{b}</g>'); x+=186
open('src/r2/t2.svg','w').write(svgdoc(x,186,''.join(cells),bg=MIST))
