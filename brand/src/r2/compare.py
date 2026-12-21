
import os, io, cairosvg
from PIL import Image, ImageDraw, ImageFont
R2='/workspace/tommy-trunks-staging/brand'; R1='/workspace/tommy-trunks-staging/brand-round1'
MIST=(230,232,234); GREEN=(0,66,37); SILVER=(192,197,204); GRAPHITE=(58,63,68)
FONT='/usr/share/fonts/truetype/sand-box/google/Jost/Jost-VariableFont_wght.ttf'
def font(sz):
    ft=ImageFont.truetype(FONT,sz)
    try: ft.set_variation_by_axes([500])
    except Exception: pass
    return ft
def rd(base,name,h,bg):
    b=cairosvg.svg2png(url=os.path.join(base,name),output_height=h,background_color=bg)
    return Image.open(io.BytesIO(b)).convert('RGB')
def px(base,m,bg):
    name=f'{m}-16px-on-{bg}.png'
    pth=os.path.join(base,name)
    if os.path.exists(pth): return Image.open(pth).convert('RGB')
    src=m+'.svg' if bg=='mist' else m+'-silver-on-green.svg'
    kw=dict(url=os.path.join(base,src),output_height=16)
    if bg=='mist': kw['background_color']='#E6E8EA'
    return Image.open(io.BytesIO(cairosvg.svg2png(**kw))).convert('RGB')
marks=[('tommytrunksandtyres','tommytrunksandtyres.com  ·  main lockup'),
       ('tommytrunksandtyresteaches','tommytrunksandtyresteaches.com  ·  Teaches lockup'),
       ('tomtnt','tomtnt.com  ·  TNT badge'),
       ('tomtntt','tomtntt.com  ·  TNTT badge')]
W=2960; PAD=60
sheet=Image.new('RGB',(W,4000),MIST); d=ImageDraw.Draw(sheet)
d.rectangle([0,0,W,150],fill=GREEN)
d.text((PAD,36),'TOMMY TRUNKS AND TYRES',font=font(48),fill=SILVER)
d.text((PAD,100),'Round 1 vs round 2   ·   private staging',font=font(26),fill=SILVER)
# columns
C1=PAD; C2=PAD+640; Z=7
T=[PAD+1320+k*380 for k in range(4)]
y=180
hdr=[(C1,'Round 1'),(C2,'Round 2'),(T[0],'Round 1  16px'),(T[1],'Round 2  16px'),(T[2],'Round 1  16px on green'),(T[3],'Round 2  16px on green')]
for x,t in hdr: d.text((x,y),t,font=font(28),fill=GREEN)
y+=50
for m,label in marks:
    d.text((PAD,y),label,font=font(26),fill=GRAPHITE); y+=42
    lock=m.startswith('tommy')
    h=230 if lock else 300
    a=rd(R1,m+'.svg',h,'#E6E8EA'); b=rd(R2,m+'.svg',h,'#E6E8EA')
    sheet.paste(a,(C1,y)); d.rectangle([C1,y,C1+a.width-1,y+h-1],outline=SILVER)
    sheet.paste(b,(C2,y)); d.rectangle([C2,y,C2+b.width-1,y+h-1],outline=SILVER)
    ty=y+ (h-16*Z)//2
    for i,(base,bg) in enumerate([(R1,'mist'),(R2,'mist'),(R1,'green'),(R2,'green')]):
        im=px(base,m,bg)
        big=im.resize((im.width*Z,im.height*Z),Image.NEAREST)
        x=T[i]
        sheet.paste(im,(x+(big.width-im.width)//2, ty-30))
        sheet.paste(big,(x,ty)); d.rectangle([x,ty,x+big.width-1,ty+big.height-1],outline=SILVER)
    y+=h+50
sheet=sheet.crop((0,0,W,y))
sheet.save(os.path.join(R2,'compare-round1-round2.png')); print(sheet.size)
