# Geometric monogram letters as filled shapes. Box x in [0,w], y in [0,h], y down.
def f(v): return f'{v:.3f}'.rstrip('0').rstrip('.')
def T(w,h,s,bar=None):
    bar=bar or s*1.02; cx=w/2
    return f'<path d="M0 0H{f(w)}V{f(bar)}H{f(cx+s/2)}V{f(h)}H{f(cx-s/2)}V{f(bar)}H0Z"/>'
def N(w,h,s,dg=None):
    dg=dg or s*0.95
    stemL=f'<rect x="0" y="0" width="{f(s)}" height="{f(h)}"/>'
    stemR=f'<rect x="{f(w-s)}" y="0" width="{f(s)}" height="{f(h)}"/>'
    # diagonal parallelogram from inner top of left stem to inner bottom of right stem
    x1=s*0.6; x2=w-s*0.6
    diag=f'<path d="M{f(x1)} 0L{f(x1+dg)} 0L{f(x2)} {f(h)}L{f(x2-dg)} {f(h)}Z"/>'
    return stemL+stemR+diag
def monogram(text,h,wT,wN,s,gap,fill):
    widths=[wT if c=='T' else wN for c in text]
    total=sum(widths)+gap*(len(text)-1)
    x=-total/2; o=[]
    for c,w in zip(text,widths):
        o.append(f'<g transform="translate({f(x)} {f(-h/2)})">'+(T(w,h,s) if c=='T' else N(w,h,s))+'</g>')
        x+=w+gap
    return f'<g fill="{fill}">'+''.join(o)+'</g>', total
