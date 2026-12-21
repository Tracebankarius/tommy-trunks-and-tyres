import sys; sys.path.insert(0,'src')
from build import *
def width_of(font,text,size,tr):
    _,w,_=text_group(font,text,size,tr,'#000',left=0); return w
def fit_size(font,text,target,tr_em):
    # tracking proportional to size
    lo,hi=1,400
    for _ in range(40):
        m=(lo+hi)/2
        if width_of(font,text,m,tr_em*m)<target: lo=m
        else: hi=m
    return lo
E=2*R_OUT
WW=E*PHI
print('emblem',E,'wordmark',WW)
def lockup(teaches=False, ink=GREEN, line2=BLUE, bg=None):
    pad=21; gap=34
    W=pad+E+gap+WW+pad
    H=E+2*21
    cy=H/2
    o=[f'<g transform="translate({pad+R_OUT} {cy})">{emblem(SILVER,GREEN,sheen=True)}</g>']
    tx=pad+E+gap
    # line 1 TOMMY big, line 2 TRUNKS AND TYRES fitted to WW
    s2=fit_size(FONT_WORD,'TRUNKS AND TYRES',WW,0.16)
    c2=cap_height(FONT_WORD,s2)
    s1=s2*PHI*0.92
    c1=cap_height(FONT_WORD,s1)
    if not teaches:
        g1=21; total=c1+g1+c2; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.10,ink,left=tx,baseline=top+c1); o.append(a)
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.16,line2,left=tx,baseline=top+c1+g1+c2); o.append(b)
    else:
        s3=s2*0.8; c3=cap_height(FONT_WORD,s3)
        g1=13; g2=13
        total=c1+g1+c2+g2+c3; top=cy-total/2
        a,_,_=text_group(FONT_WORD,'TOMMY',s1,s1*0.10,ink,left=tx,baseline=top+c1); o.append(a)
        y2=top+c1+g1+c2
        b,_,_=text_group(FONT_WORD,'TRUNKS AND TYRES',s2,s2*0.16,line2,left=tx,baseline=y2); o.append(b)
        y3=y2+g2+c3
        # TEACHES centred between two silver rules, spanning WW
        c,_,_=text_group(FONT_WORD,'TEACHES',s3,s3*0.42,ink,cx=tx+WW/2,baseline=y3); o.append(c)
        tw=width_of(FONT_WORD,'TEACHES',s3,s3*0.42)
        yy=y3-c3/2
        o.append(f'<line x1="{tx}" y1="{yy:.2f}" x2="{tx+WW/2-tw/2-13:.2f}" y2="{yy:.2f}" stroke="{SILVER}" stroke-width="2"/>')
        o.append(f'<line x1="{tx+WW/2+tw/2+13:.2f}" y1="{yy:.2f}" x2="{tx+WW:.2f}" y2="{yy:.2f}" stroke="{SILVER}" stroke-width="2"/>')
    return svgdoc(round(W,2),round(H,2),''.join(o),DEFS_BASE+SHEEN,bg=bg),W,H
s,W,H=lockup(bg=MIST); open('src/try6a.svg','w').write(s)
s,W,H=lockup(True,bg=MIST); open('src/try6b.svg','w').write(s)
s,W,H=lockup(bg=GREEN); 
