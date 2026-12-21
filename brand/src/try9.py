import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def stacked(h,wT,wN,s,gap,vgap,pad=8):
    size=2*(R_OUT+pad)
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    top,_=monogram('TN',h,wT,wN,s,gap,SILVER)
    bot,_=monogram('TT',h,wT,wN,s,gap,SILVER)
    dy=(h+vgap)/2
    o.append(f'<g transform="translate(0 {-dy:.2f})">{top}</g>')
    o.append(f'<g transform="translate(0 {dy:.2f})">{bot}</g>')
    return f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>', size
def single(text,h,wT,wN,s,gap,pad=8):
    size=2*(R_OUT+pad)
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    g,w=monogram(text,h,wT,wN,s,gap,SILVER); o.append(g)
    return f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>', size
opts=[stacked(50,42,46,12,9,12),stacked(46,40,44,11,10,12),stacked(54,44,48,13,9,10),single('TNTT',74,31,34,13,6), single('TNT',58,42,46,12,8)]
cells=[];x=0
for b,size in opts:
    cells.append(f'<g transform="translate({x} 0)">{b}</g>'); x+=size
open('src/try9.svg','w').write(svgdoc(f(x),f(size),''.join(cells),bg=MIST))
