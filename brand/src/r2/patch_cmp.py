
p='src/r2/compare.py'
s=open(p).read()
s=s.replace("def px(base,name): return Image.open(os.path.join(base,name)).convert('RGB')",
"""def px(base,m,bg):
    name=f'{m}-16px-on-{bg}.png'
    pth=os.path.join(base,name)
    if os.path.exists(pth): return Image.open(pth).convert('RGB')
    src=m+'.svg' if bg=='mist' else m+'-silver-on-green.svg'
    kw=dict(url=os.path.join(base,src),output_height=16)
    if bg=='mist': kw['background_color']='#E6E8EA'
    return Image.open(io.BytesIO(cairosvg.svg2png(**kw))).convert('RGB')""")
s=s.replace("im=px(base,f'{m}-16px-on-{bg}.png')","im=px(base,m,bg)")
open(p,'w').write(s)
