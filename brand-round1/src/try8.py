import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def badge(text,h,wT,wN,s,gap,pad=8):
    size=2*(R_OUT+pad)
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    g,w=monogram(text,h,wT,wN,s,gap,SILVER); o.append(g)
    return f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>', size
opts=[('TNTT',62,30,33,12,6),('TNTT',74,31,34,13,6),('TNTT',80,32,35,14,6),('TNTT',86,32,35,14,5),
      ('TNT',58,42,46,12,8),('TNT',70,44,48,13,9),('TNT',76,46,50,14,9)]
cells=[];x=0;size=0
for t,*p in opts:
    b,size=badge(t,*p); cells.append(f'<g transform="translate({x} 0)">{b}</g>'); x+=size
open('src/try8.svg','w').write(svgdoc(f(x),f(size),''.join(cells),bg=MIST))
