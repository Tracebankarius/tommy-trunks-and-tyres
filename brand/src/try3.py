import sys; sys.path.insert(0,'src')
from build import *
G='/usr/share/fonts/truetype/sand-box/google/'
F={
 'jost7':load(G+'Jost/Jost-VariableFont_wght.ttf',700),
 'jost8':load(G+'Jost/Jost-VariableFont_wght.ttf',800),
 'osw6':load(G+'Oswald/Oswald-VariableFont_wght.ttf',600),
 'barlowB':load(G+'Barlow Condensed/BarlowCondensed-Bold.ttf'),
 'spartan7':load(G+'League Spartan/LeagueSpartan-VariableFont_wght.ttf',700),
}
def badge(text,font,size,tracking,ink=SILVER,field=GREEN):
    o=[f'<circle r="{R_OUT}" fill="{ink}"/>', f'<circle r="{R_IN}" fill="{field}"/>']
    ch=cap_height(font,size)
    g,w,_=text_group(font,text,size,tracking,ink,cx=0,baseline=ch/2)
    o.append(g)
    return ''.join(o),w
rows=[('jost7',68,2),('jost8',68,2),('osw6',84,3),('barlowB',90,3),('spartan7',66,2)]
cells=[];y=110
for k,sz,tr in rows:
    x=110
    for t in ('TNT','TNTT'):
        b,w=badge(t,F[k],sz if t=='TNTT' else sz*1.12,tr)
        cells.append(f'<g transform="translate({x} {y})">{b}</g>'); x+=220
    y+=220
s=svgdoc(440,y-110,''.join(cells),bg=MIST)
open('src/try3.svg','w').write(s)
