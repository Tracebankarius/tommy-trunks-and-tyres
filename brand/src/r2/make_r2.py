import sys, os
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..'))
from build import *
from letters import f
import cairosvg
from PIL import Image

OUT=os.path.abspath(os.path.join(HERE,'..','..'))
WHITE='#FFFFFF'; BLACK='#000000'
FONT_WORD=load(G+'Jost/Jost-VariableFont_wght.ttf',600)

SCHEMES={
 'master':          dict(metal=SILVER, field=GREEN, ink1=GREEN,  ink2=BLUE,   rule=BLUE,   bg=None,  sheen=True),
 'silver-on-green': dict(metal=SILVER, field=GREEN, ink1=SILVER, ink2=SILVER, rule=SILVER, bg=GREEN, sheen=False),
 'white-on-black':  dict(metal=WHITE,  field=BLACK, ink1=WHITE,  ink2=WHITE,  rule=WHITE,  bg=BLACK, sheen=False),
 'mono-emboss':     dict(metal=GREEN,  field=MIST,  ink1=GREEN,  ink2=GREEN,  rule=GREEN,  bg=None,  sheen=False),
}
# pixel-hinted 16px palette per scheme: ink, field, outside
PX={
 'master': (SILVER, GREEN, MIST),
 'silver-on-green': (SILVER, GREEN, GREEN),
 'white-on-black': (WHITE, BLACK, BLACK),
 'mono-emboss': (GREEN, MIST, MIST),
}

def width_of(font,text,size,tr):
    _,w,_=text_group(font,text,size,tr,'#000',left=0); return w
def fit_size(font,text,target,tr_em):
    lo,hi=1.0,400.0
    for _ in range(40):
        m=(lo+hi)/2
        if width_of(font,text,m,tr_em*m)<target: lo=m
        else: hi=m
    return lo

# ---------------- EMBLEM ----------------
R_OUT=89.0; RIN=81.0
HO=58.0; HI=HO/PHI
SW=6.0; JW=4.5
GAPDEF=(f'<clipPath id="gap2"><path clip-rule="evenodd" d="M{-RIN} 0a{RIN} {RIN} 0 1 0 {2*RIN} 0a{RIN} {RIN} 0 1 0 {-2*RIN} 0Z '
        f'M{-HO-SW/2} {-HO-SW/2}h{2*HO+SW}v{2*HO+SW}h{-2*HO-SW}Z"/></clipPath>')

def emblem2(ink, field, sheen=False):
    o=[]
    metal='url(#sheen)' if sheen else ink
    o.append(f'<circle r="{R_OUT}" fill="{metal}"/>')
    o.append(f'<circle r="{RIN}" fill="{field}"/>')
    # 3 Metatron lines, only in the ring gap: horizontal through centre (2 segments) + vertical pair at x=+/-21
    g=HO+SW/2
    seg=[f'<line x1="{-RIN}" y1="0" x2="{-g}" y2="0"/>', f'<line x1="{g}" y1="0" x2="{RIN}" y2="0"/>']
    for x in (-21.0,21.0):
        seg.append(f'<line x1="{x}" y1="{-RIN}" x2="{x}" y2="{RIN}"/>')
    o.append(f'<g clip-path="url(#gap2)" stroke="{ink}" stroke-width="2.6" opacity="0.8">'+''.join(seg)+'</g>')
    # tesseract: outer cube, four corner joins, inner cube = trunk
    o.append(f'<rect x="{-HO}" y="{-HO}" width="{2*HO}" height="{2*HO}" fill="{field}" stroke="{ink}" stroke-width="{SW}"/>')
    J=[]
    for sx in (-1,1):
        for sy in (-1,1):
            J.append(f'<line x1="{sx*(HO-SW/2)}" y1="{sy*(HO-SW/2)}" x2="{sx*(HI+SW/2):.3f}" y2="{sy*(HI+SW/2):.3f}"/>')
    o.append(f'<g stroke="{ink}" stroke-width="{JW}">'+''.join(J)+'</g>')
    o.append(f'<rect x="{-HI:.3f}" y="{-HI:.3f}" width="{2*HI:.3f}" height="{2*HI:.3f}" fill="{field}" stroke="{ink}" stroke-width="{SW}"/>')
    return ''.join(o)

E=2*R_OUT
WW=E*PHI

def lockup(sc, teaches=False):
    S=SCHEMES[sc]
    pad=21; gap=34
    W=pad+E+gap+WW+pad
    H=E+2*pad
    cy=H/2
    o=[f'<g transform="translate({pad+R_OUT} {cy})">{emblem2(S["metal"],S["field"],sheen=S["sheen"])}</g>']
    tx=pad+E+gap
    s2=fit_size(FONT_WORD,'TRUNKS AND TYRES',WW,0.18); c2=cap_height(FONT_WORD,s2)
    s1=s2*PHI*0.92; c1=cap_height(FONT_WORD,s1)
    if not teaches:
        g1=21; total=c1+g1+c2; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.12,S['ink1'],left=tx,baseline=top+c1); o.append(a)
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.18,S['ink2'],left=tx,baseline=top+c1+g1+c2); o.append(b)
    else:
        s3=s2*0.8; c3=cap_height(FONT_WORD,s3)
        g1=13; g2=21
        total=c1+g1+c2+g2+c3; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.12,S['ink1'],left=tx,baseline=top+c1); o.append(a)
        y2=top+c1+g1+c2
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.18,S['ink2'],left=tx,baseline=y2); o.append(b)
        y3=y2+g2+c3
        c,_,_=text_group(FONT_WORD,'TEACHES',s3,s3*0.46,S['ink1'],cx=tx+WW/2,baseline=y3); o.append(c)
        tw=width_of(FONT_WORD,'TEACHES',s3,s3*0.46)
        yy=y3-c3/2
        o.append(f'<line x1="{tx}" y1="{yy:.2f}" x2="{tx+WW/2-tw/2-13:.2f}" y2="{yy:.2f}" stroke="{S["rule"]}" stroke-width="2.4"/>')
        o.append(f'<line x1="{tx+WW/2+tw/2+13:.2f}" y1="{yy:.2f}" x2="{tx+WW:.2f}" y2="{yy:.2f}" stroke="{S["rule"]}" stroke-width="2.4"/>')
    return svgdoc(f(W),f(H),''.join(o),GAPDEF+(SHEEN if S['sheen'] else ''),bg=S['bg'])

# ---------------- MONOGRAM LETTERS (geometric, filled) ----------------
def T(w,h,s):
    bar=s*1.0; cx=w/2
    return f'<path d="M0 0H{f(w)}V{f(bar)}H{f(cx+s/2)}V{f(h)}H{f(cx-s/2)}V{f(bar)}H0Z"/>'
def N(w,h,s,dg=None):
    dg=dg or s*0.85
    stemL=f'<rect x="0" y="0" width="{f(s)}" height="{f(h)}"/>'
    stemR=f'<rect x="{f(w-s)}" y="0" width="{f(s)}" height="{f(h)}"/>'
    x1=s*0.55; x2=w-s*0.55
    diag=f'<path d="M{f(x1)} 0L{f(x1+dg)} 0L{f(x2)} {f(h)}L{f(x2-dg)} {f(h)}Z"/>'
    return stemL+stemR+diag
def row(txt,h,wT,wN,s,gap,dg,y):
    widths=[wT if c=='T' else wN for c in txt]
    total=sum(widths)+gap*(len(txt)-1); x=-total/2; g=[]
    for c,w in zip(txt,widths):
        g.append(f'<g transform="translate({f(x)} {y-h/2:.2f})">'+(T(w,h,s) if c=='T' else N(w,h,s,dg))+'</g>'); x+=w+gap
    return ''.join(g)

def badge_letters(kind):
    if kind=='TNT':
        return row('TNT',66,42,50,14,7,None,0)
    # TNTT stacked: TN over TT
    return row('TN',56,46,56,14,8,13,-34)+row('TT',56,46,56,14,8,None,34)

RIN_BADGE=82.0
def badge(sc,kind):
    S=SCHEMES[sc]
    o=[f'<circle r="{R_OUT}" fill="{S["metal"]}"/>', f'<circle r="{RIN_BADGE}" fill="{S["field"]}"/>']
    o.append(f'<g fill="{S["metal"]}">'+badge_letters(kind)+'</g>')
    size=2*R_OUT   # tight crop: circle touches the edges
    return svgdoc(f(size),f(size),f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>',bg=S['bg'])

# ---------------- pixel-hinted 16px badges ----------------
T3=["###",".#.",".#.",".#.",".#."]
N4=["#..#","##.#","##.#","#.##","#..#"]
T4=["####",".##.",".##.",".##.",".##."]
N5=["#...#","##..#","#.#.#","#..##","#...#"]
PXG={
 'TNT':[(2,6,T3),(6,6,N4),(11,6,T3)],
 'TNTT':[(3,2,T4),(8,2,N5),(3,9,T4),(8,9,T4)],
}
def hexrgb(h):
    h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def pixel16(kind, sc):
    ink,field,outside=[hexrgb(c) for c in PX[sc]]
    n=16; r=8.0
    im=Image.new('RGB',(n,n),outside)
    for y in range(n):
        for x in range(n):
            d=(x+.5-8)**2+(y+.5-8)**2
            if d<=r*r: im.putpixel((x,y), ink if d>(r-1.0)**2 else field)
    for gx,gy,rows in PXG[kind]:
        for j,rw in enumerate(rows):
            for i,ch in enumerate(rw):
                if ch=='#': im.putpixel((gx+i,gy+j), ink)
    return im

MARKS={
 'tommytrunksandtyres': lambda sc: lockup(sc,False),
 'tommytrunksandtyresteaches': lambda sc: lockup(sc,True),
 'tomtnt': lambda sc: badge(sc,'TNT'),
 'tomtntt': lambda sc: badge(sc,'TNTT'),
}
def w(name,content):
    with open(os.path.join(OUT,name),'w') as fh: fh.write(content)
def png(src,dst,width=None,height=None,bg=None):
    kw={}
    if width: kw['output_width']=width
    if height: kw['output_height']=height
    if bg: kw['background_color']=bg
    cairosvg.svg2png(url=os.path.join(OUT,src),write_to=os.path.join(OUT,dst),**kw)

for m,fn in MARKS.items():
    for sc in SCHEMES:
        w(f'{m}.svg' if sc=='master' else f'{m}-{sc}.svg', fn(sc))
for sc in SCHEMES:
    S=SCHEMES[sc]; size=2*R_OUT
    w('emblem.svg' if sc=='master' else f'emblem-{sc}.svg', svgdoc(f(size),f(size),f'<g transform="translate({size/2} {size/2})">{emblem2(S["metal"],S["field"],sheen=S["sheen"])}</g>',GAPDEF+(SHEEN if S['sheen'] else ''),bg=S['bg']))

for m in MARKS:
    Wd=1400 if 'tommy' in m else 800
    png(f'{m}.svg', f'{m}-on-mist.png', width=Wd, bg=MIST)
    png(f'{m}-silver-on-green.svg', f'{m}-on-green.png', width=Wd)
png('emblem.svg','emblem-on-mist.png',width=800,bg=MIST)
png('emblem-silver-on-green.svg','emblem-on-green.png',width=800)

# small-size tests for all four marks
for m in MARKS:
    for p in (32,16):
        if m in ('tomtnt','tomtntt') and p==16:
            kind='TNT' if m=='tomtnt' else 'TNTT'
            pixel16(kind,'master').save(os.path.join(OUT,f'{m}-16px-on-mist.png'))
            pixel16(kind,'silver-on-green').save(os.path.join(OUT,f'{m}-16px-on-green.png'))
        else:
            png(f'{m}.svg', f'{m}-{p}px-on-mist.png', height=p, bg=MIST)
            png(f'{m}-silver-on-green.svg', f'{m}-{p}px-on-green.png', height=p)
# lockup small tests are wide; also export emblem-only small tests
for p in (48,32,16):
    png('emblem.svg', f'emblem-{p}px-on-mist.png', width=p, bg=MIST)
    png('emblem-silver-on-green.svg', f'emblem-{p}px-on-green.png', width=p)

w('favicon.svg', badge('silver-on-green','TNT'))
png('favicon.svg','favicon-32.png',width=32)
pixel16('TNT','silver-on-green').save(os.path.join(OUT,'favicon-16.png'))
print('built r2')
