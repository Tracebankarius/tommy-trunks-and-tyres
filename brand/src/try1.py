import sys; sys.path.insert(0,'src')
from build import *
e=emblem(SILVER,GREEN,sheen=True)
s=svgdoc(220,220,f'<g transform="translate(110 110)">{e}</g>',DEFS_BASE+SHEEN,bg=MIST)
open('src/try1.svg','w').write(s)
