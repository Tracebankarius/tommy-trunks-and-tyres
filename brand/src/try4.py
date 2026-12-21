import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def badge(text,h,wT,wN,s,gap):
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    g,w=monogram(text,h,wT,wN,s,gap,SILVER); o.append(g)
    return ''.join(o)
rows=[
 [('TNT',62,50,54,13,9),('TNTT',62,40,44,13,7)],
 [('TNT',66,52,56,14,8),('TNTT',66,38,42,14,6)],
 [('TNT',70,54,58,15,8),('TNTT',70,40,44,15,6)],
]
cells=[];y=110
for r in rows:
    x=110
    for t,h,wT,wN,s,gap in r:
        cells.append(f'<g transform="translate({x} {y})">{badge(t,h,wT,wN,s,gap)}</g>'); x+=220
    y+=220
open('src/try4.svg','w').write(svgdoc(440,y-110,''.join(cells),bg=MIST))
