import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def row(txt,h,wT,wN,s,gap,dg,y):
    widths=[wT if c=='T' else wN for c in txt]
    total=sum(widths)+gap*(len(txt)-1); x=-total/2; g=[]
    for c,w in zip(txt,widths):
        g.append(f'<g transform="translate({f(x)} {y-h/2:.2f})">'+(T(w,h,s) if c=='T' else N(w,h,s,dg))+'</g>'); x+=w+gap
    return ''.join(g)
def badge(kind, ring=84, Rout=89):
    o=[f'<circle r="{Rout}" fill="{SILVER}"/>', f'<circle r="{ring}" fill="{GREEN}"/>']
    if kind=='tnt':
        g=row('TNT',70,46,52,15,8,None,0)
    elif kind=='tnt-big':
        g=row('TNT',80,48,54,16,7,None,0)
    elif kind=='tntt-stack':
        g=row('TN',56,46,54,14,8,13,-33)+row('TT',56,46,54,14,8,None,33)
    elif kind=='tntt-stack2':
        g=row('TN',60,44,52,15,7,13,-34)+row('TT',60,44,52,15,7,None,34)
    elif kind=='tntt-line':
        g=row('TNTT',72,28,48,9.5,5,8.5,0)
    o.append(f'<g fill="{SILVER}">'+g+'</g>')
    return ''.join(o)
kinds=['tnt','tnt-big','tntt-stack','tntt-stack2','tntt-line']
cells=[];x=0
for k in kinds:
    cells.append(f'<g transform="translate({x+93} 93)">{badge(k)}</g>'); x+=186
open('src/r2/t1.svg','w').write(svgdoc(x,186,''.join(cells),bg=MIST))
