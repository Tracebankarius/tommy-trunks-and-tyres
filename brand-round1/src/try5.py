import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def badge(text,h,wT,wN,s,gap):
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    g,w=monogram(text,h,wT,wN,s,gap,SILVER); o.append(g)
    return ''.join(o)
rows=[
 [('TNT',55,40,44,11,9),('TNTT',55,29,32,11,6)],
 [('TNT',58,42,46,12,8),('TNTT',62,30,33,12,6)],
 [('TNT',60,42,46,12,10),('TNTT',66,31,34,12.5,5.5)],
]
cells=[];y=110
for r in rows:
    x=110
    for t,h,wT,wN,s,gap in r:
        cells.append(f'<g transform="translate({x} {y})">{badge(t,h,wT,wN,s,gap)}</g>'); x+=220
    y+=220
open('src/try5.svg','w').write(svgdoc(440,y-110,''.join(cells),bg=MIST))
