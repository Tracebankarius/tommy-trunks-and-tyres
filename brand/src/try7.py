import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def badge(text,h,wT,wN,s,gap,tess):
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    if tess:
        Ho=58.0; Hi=Ho/PHI
        o.append(f'<rect x="{-Ho}" y="{-Ho}" width="{2*Ho}" height="{2*Ho}" fill="none" stroke="{SILVER}" stroke-width="2" opacity="0.55"/>')
        J=[]
        for sx in (-1,1):
            for sy in (-1,1):
                J.append(f'<line x1="{sx*Ho}" y1="{sy*Ho}" x2="{sx*Hi:.2f}" y2="{sy*Hi:.2f}"/>')
        o.append(f'<g stroke="{SILVER}" stroke-width="2" opacity="0.55" clip-path="url(#innerdisc)">'+''.join(J)+'</g>')
    g,w=monogram(text,h,wT,wN,s,gap,SILVER); o.append(g)
    return ''.join(o)
cells=[];x=110
for t,p,ts in [('TNT',(58,42,46,12,8),False),('TNT',(58,42,46,12,8),True),('TNTT',(62,30,33,12,6),False),('TNTT',(62,30,33,12,6),True)]:
    cells.append(f'<g transform="translate({x} 110)">{badge(t,*p,ts)}</g>'); x+=220
d=DEFS_BASE+'<clipPath id="innerdisc"><circle r="80"/></clipPath>'
open('src/try7.svg','w').write(svgdoc(880,220,''.join(cells),d,bg=MIST))
