import sys; sys.path.insert(0,'src')
from build import *
from letters import *
def badge(text,h,wT,wN,s,gap,dg=None,pad=4):
    size=2*(R_OUT+pad)
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    widths=[wT if c=='T' else wN for c in text]
    total=sum(widths)+gap*(len(text)-1); x=-total/2; g=[]
    for c,w in zip(text,widths):
        g.append(f'<g transform="translate({f(x)} {-h/2})">'+(T(w,h,s) if c=='T' else N(w,h,s,dg))+'</g>'); x+=w+gap
    o.append(f'<g fill="{SILVER}">'+''.join(g)+'</g>')
    return f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>', size
def stacked(h,wT,wN,s,gap,vgap,pad=4):
    size=2*(R_OUT+pad)
    o=[f'<circle r="{R_OUT}" fill="{SILVER}"/>', f'<circle r="{R_IN}" fill="{GREEN}"/>']
    dy=(h+vgap)/2
    for txt,yy in (('TN',-dy),('TT',dy)):
        widths=[wT if c=='T' else wN for c in txt]
        total=sum(widths)+gap*(len(txt)-1); x=-total/2; g=[]
        for c,w in zip(txt,widths):
            g.append(f'<g transform="translate({f(x)} {-h/2})">'+(T(w,h,s) if c=='T' else N(w,h,s))+'</g>'); x+=w+gap
        o.append(f'<g fill="{SILVER}" transform="translate(0 {yy:.2f})">'+''.join(g)+'</g>')
    return f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>', size
opts=[badge('TNTT',78,32,35,13.5,6),
      badge('TNTT',70,30,46,10,5,9),
      badge('TNTT',72,28,48,9.5,5,8.5),
      badge('TNTT',66,30,50,10,4,9),
      stacked(52,40,44,11,8,10),
      badge('TNT',62,44,48,12.5,8)]
cells=[];x=0
for b,size in opts:
    cells.append(f'<g transform="translate({x} 0)">{b}</g>'); x+=size
open('src/try11.svg','w').write(svgdoc(f(x),f(size),''.join(cells),bg=MIST))
