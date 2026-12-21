import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from build import *
from letters import *
import cairosvg

OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
WHITE='#FFFFFF'; BLACK='#000000'

# colour schemes: metal (ring/linework), field (badge disc), ink1 (primary text), ink2 (secondary text), rule, bg, sheen
SCHEMES={
 'master':          dict(metal=SILVER, field=GREEN, ink1=GREEN,  ink2=BLUE,   rule=BLUE,   bg=None,  sheen=True),
 'silver-on-green': dict(metal=SILVER, field=GREEN, ink1=SILVER, ink2=SILVER, rule=SILVER, bg=GREEN, sheen=False),
 'white-on-black':  dict(metal=WHITE,  field=BLACK, ink1=WHITE,  ink2=WHITE,  rule=WHITE,  bg=BLACK, sheen=False),
 'mono-emboss':     dict(metal=GREEN,  field=MIST,  ink1=GREEN,  ink2=GREEN,  rule=GREEN,  bg=None,  sheen=False),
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

E=2*R_OUT          # emblem diameter 178
WW=E*PHI           # wordmark width = emblem x golden ratio

def lockup(sc, teaches=False):
    S=SCHEMES[sc]
    pad=21; gap=34
    W=pad+E+gap+WW+pad
    H=E+2*pad
    cy=H/2
    o=[f'<g transform="translate({pad+R_OUT} {cy})">{emblem(S["metal"],S["field"],sheen=S["sheen"])}</g>']
    tx=pad+E+gap
    s2=fit_size(FONT_WORD,'TRUNKS AND TYRES',WW,0.16); c2=cap_height(FONT_WORD,s2)
    s1=s2*PHI*0.92; c1=cap_height(FONT_WORD,s1)
    if not teaches:
        g1=21; total=c1+g1+c2; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.10,S['ink1'],left=tx,baseline=top+c1); o.append(a)
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.16,S['ink2'],left=tx,baseline=top+c1+g1+c2); o.append(b)
    else:
        s3=s2*0.8; c3=cap_height(FONT_WORD,s3)
        g1=13; g2=21
        total=c1+g1+c2+g2+c3; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.10,S['ink1'],left=tx,baseline=top+c1); o.append(a)
        y2=top+c1+g1+c2
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.16,S['ink2'],left=tx,baseline=y2); o.append(b)
        y3=y2+g2+c3
        c,_,_=text_group(FONT_WORD,'TEACHES',s3,s3*0.42,S['ink1'],cx=tx+WW/2,baseline=y3); o.append(c)
        tw=width_of(FONT_WORD,'TEACHES',s3,s3*0.42)
        yy=y3-c3/2
        o.append(f'<line x1="{tx}" y1="{yy:.2f}" x2="{tx+WW/2-tw/2-13:.2f}" y2="{yy:.2f}" stroke="{S["rule"]}" stroke-width="2"/>')
        o.append(f'<line x1="{tx+WW/2+tw/2+13:.2f}" y1="{yy:.2f}" x2="{tx+WW:.2f}" y2="{yy:.2f}" stroke="{S["rule"]}" stroke-width="2"/>')
    defs=DEFS_BASE+(SHEEN if S['sheen'] else '')
    return svgdoc(f(W),f(H),''.join(o),defs,bg=S['bg'])

MONO={'TNT':(62,44,48,12.5,8,None),'TNTT':(72,28,48,9.5,5,8.5)}
def mono_letters(text,h,wT,wN,s,gap,dg,fill):
    widths=[wT if c=='T' else wN for c in text]
    total=sum(widths)+gap*(len(text)-1); x=-total/2; g=[]
    for c,w in zip(text,widths):
        g.append(f'<g transform="translate({f(x)} {-h/2})">'+(T(w,h,s) if c=='T' else N(w,h,s,dg))+'</g>'); x+=w+gap
    return f'<g fill="{fill}">'+''.join(g)+'</g>'

def badge(sc,text):
    S=SCHEMES[sc]
    h,wT,wN,s,gap,dg=MONO[text]
    pad=4
    o=[f'<circle r="{R_OUT}" fill="{S["metal"]}"/>', f'<circle r="{R_IN}" fill="{S["field"]}"/>']
    # hidden tesseract: the N sits in the inner cube; its diagonal is the cube-in-cube corner join
    o.append(mono_letters(text,h,wT,wN,s,gap,dg,S['metal']))
    size=2*(R_OUT+pad)
    return svgdoc(f(size),f(size),f'<g transform="translate({size/2} {size/2})">'+''.join(o)+'</g>',bg=S['bg'])

MARKS={
 'tommytrunksandtyres': lambda sc: lockup(sc,False),
 'tommytrunksandtyresteaches': lambda sc: lockup(sc,True),
 'tomtnt': lambda sc: badge(sc,'TNT'),
 'tomtntt': lambda sc: badge(sc,'TNTT'),
}
def w(name,content):
    with open(os.path.join(OUT,name),'w') as fh: fh.write(content)

for m,fn in MARKS.items():
    for sc in SCHEMES:
        name = f'{m}.svg' if sc=='master' else f'{m}-{sc}.svg'
        w(name, fn(sc))

# emblem alone (handy for small square uses)
for sc in SCHEMES:
    S=SCHEMES[sc]; pad=4; size=2*(R_OUT+pad)
    name='emblem.svg' if sc=='master' else f'emblem-{sc}.svg'
    w(name, svgdoc(f(size),f(size),f'<g transform="translate({size/2} {size/2})">{emblem(S["metal"],S["field"],sheen=S["sheen"])}</g>',DEFS_BASE+(SHEEN if S['sheen'] else ''),bg=S['bg']))

def png(src,dst,width=None,height=None,bg=None):
    kw={}
    if width: kw['output_width']=width
    if height: kw['output_height']=height
    if bg: kw['background_color']=bg
    cairosvg.svg2png(url=os.path.join(OUT,src),write_to=os.path.join(OUT,dst),**kw)

for m in MARKS:
    W=1400 if 'tommy' in m else 800
    png(f'{m}.svg', f'{m}-on-mist.png', width=W, bg=MIST)
    png(f'{m}-silver-on-green.svg', f'{m}-on-green.png', width=W)
png('emblem.svg','emblem-on-mist.png',width=800,bg=MIST)
png('emblem-silver-on-green.svg','emblem-on-green.png',width=800)

for m in ('tomtnt','tomtntt'):
    for p in (32,16):
        png(f'{m}.svg', f'{m}-{p}px-on-mist.png', width=p, bg=MIST)
        png(f'{m}-silver-on-green.svg', f'{m}-{p}px-on-green.png', width=p)

# favicons from the TNT badge (silver-on-green, full-bleed square with green corners)
w('favicon.svg', badge('silver-on-green','TNT'))
png('favicon.svg','favicon-16.png',width=16)
png('favicon.svg','favicon-32.png',width=32)
print('built')
