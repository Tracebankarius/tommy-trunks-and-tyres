import sys; sys.path.insert(0,'src')
from build import *
def emb(ink, field, style, sheen=False):
    o=[]
    metal='url(#sheen)' if sheen else ink
    Rin = 81
    o.append(f'<circle r="89" fill="{metal}"/>')
    o.append(f'<circle r="{Rin}" fill="{field}"/>')
    if style=='r1':
        return emblem(ink, field, sheen=sheen)
    HO=58.0; HI=HO/PHI
    sw=6.0; jw=4.5
    if style in ('b','c'):
        # 3 Metatron lines in the gap only: horizontal (2 segs) + vertical pair at +/-21
        g=HO+sw/2
        seg=[f'<line x1="{-Rin}" y1="0" x2="{-g}" y2="0"/>', f'<line x1="{g}" y1="0" x2="{Rin}" y2="0"/>']
        for x in (-21.0,21.0):
            seg.append(f'<line x1="{x}" y1="{-Rin}" x2="{x}" y2="{Rin}"/>')
        o.append(f'<g clip-path="url(#gap2)" stroke="{ink}" stroke-width="2.6" opacity="0.8">'+''.join(seg)+'</g>')
    o.append(f'<rect x="{-HO}" y="{-HO}" width="{2*HO}" height="{2*HO}" fill="{field}" stroke="{ink}" stroke-width="{sw}"/>')
    J=[]
    for sx in (-1,1):
        for sy in (-1,1):
            J.append(f'<line x1="{sx*(HO-sw/2)}" y1="{sy*(HO-sw/2)}" x2="{sx*(HI+sw/2):.3f}" y2="{sy*(HI+sw/2):.3f}"/>')
    o.append(f'<g stroke="{ink}" stroke-width="{jw}">'+''.join(J)+'</g>')
    o.append(f'<rect x="{-HI:.3f}" y="{-HI:.3f}" width="{2*HI:.3f}" height="{2*HI:.3f}" fill="{field}" stroke="{ink}" stroke-width="{sw}"/>')
    if style=='c':
        # trunk lid seam, upper golden division
        ly=-HI+2*HI/PHI/PHI*1.0
        o.append(f'<line x1="{-HI+sw/2:.3f}" y1="{ly:.3f}" x2="{HI-sw/2:.3f}" y2="{ly:.3f}" stroke="{ink}" stroke-width="4"/>')
    return ''.join(o)
GAP=f'<clipPath id="gap2"><path clip-rule="evenodd" d="M-81 0a81 81 0 1 0 162 0a81 81 0 1 0 -162 0Z M-61 -61h122v122h-122Z"/></clipPath>'
cells=[];x=0
for st in ('r1','b','c'):
    cells.append(f'<g transform="translate({x+100} 100)">{emb(SILVER,GREEN,st,sheen=(st!="r1"))}</g>'); x+=200
open('src/r2/t3.svg','w').write(svgdoc(x,200,''.join(cells),DEFS_BASE+GAP+SHEEN,bg=MIST))
