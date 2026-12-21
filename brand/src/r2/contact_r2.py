import os, io, cairosvg
from PIL import Image, ImageDraw, ImageFont
B=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
MIST=(230,232,234); GREEN=(0,66,37); SILVER=(192,197,204); GRAPHITE=(58,63,68); BLUE=(31,58,95)
FONT='/usr/share/fonts/truetype/sand-box/google/Jost/Jost-VariableFont_wght.ttf'
def font(sz):
    ft=ImageFont.truetype(FONT,sz)
    try: ft.set_variation_by_axes([500])
    except Exception: pass
    return ft
def render(name,h,bg=None):
    b=cairosvg.svg2png(url=os.path.join(B,name),output_height=h)
    im=Image.open(io.BytesIO(b)).convert('RGBA')
    if bg:
        base=Image.new('RGBA',im.size,bg+(255,)); base.alpha_composite(im); im=base
    return im.convert('RGB')

W=2160; PAD=60
marks=[('tommytrunksandtyres','tommytrunksandtyres.com   ·   main wordmark + emblem'),
       ('tommytrunksandtyresteaches','tommytrunksandtyresteaches.com   ·   emblem + Teaches lockup'),
       ('tomtnt','tomtnt.com   ·   TNT badge'),
       ('tomtntt','tomtntt.com   ·   TNTT badge')]
cols=[('.svg',MIST,'Master on mist'),('-silver-on-green.svg',None,'Silver on green'),('-white-on-black.svg',None,'White on black'),('-mono-emboss.svg',MIST,'Mono emboss')]
sheet=Image.new('RGB',(W,3000),MIST)
d=ImageDraw.Draw(sheet)
d.rectangle([0,0,W,150],fill=GREEN)
d.text((PAD,36),'TOMMY TRUNKS AND TYRES',font=font(48),fill=SILVER)
d.text((PAD,100),'Brand mark family   ·   round 2   ·   private staging',font=font(26),fill=SILVER)
y=190
for m,label in marks:
    d.text((PAD,y),label,font=font(30),fill=GREEN); y+=52
    lock=m.startswith('tommy')
    x=PAD
    h=190 if lock else 230
    for suf,bg,cap in cols:
        im=render(m+suf,h,bg)
        sheet.paste(im,(x,y)); d.rectangle([x,y,x+im.width-1,y+h-1],outline=SILVER)
        d.text((x,y+h+8),cap,font=font(22),fill=GRAPHITE)
        x+=im.width+30
    bottom=y+h+44
    if lock:
        x=PAD; sy=bottom+34
    else:
        x+=50; sy=y
    if True:
        d.text((x,sy-0),'Small-size tests: actual size on top, enlarged below',font=font(22),fill=GRAPHITE)
        sx=x
        for p,sc in ((32,5),(16,8)):
            for bgname in ('mist','green'):
                im=Image.open(os.path.join(B,f'{m}-{p}px-on-{bgname}.png')).convert('RGB')
                big=im.resize((im.width*sc,im.height*sc),Image.NEAREST)
                sheet.paste(im,(sx+(big.width-im.width)//2,sy+36))
                sheet.paste(big,(sx,sy+78))
                d.rectangle([sx,sy+78,sx+big.width-1,sy+78+big.height-1],outline=SILVER)
                d.text((sx,sy+100+big.height),f'{p}px on {bgname}',font=font(20),fill=GRAPHITE)
                sx+=big.width+26
        if not lock:
            d.text((sx+10,sy+36),'16px tests are pixel-hinted',font=font(20),fill=GRAPHITE)
            d.text((sx+10,sy+62),'versions of the badge.',font=font(20),fill=GRAPHITE)
        bottom=max(bottom,sy+92+max(128, int(32*5*0.4))+40) if lock else max(bottom,sy+92+128+40)
    y=bottom+30
d.text((PAD,y),'Palette',font=font(30),fill=GREEN); y+=50
pal=[('British racing green','#004225',GREEN),('Deep steel blue','#1F3A5F',BLUE),('Polished silver','#C0C5CC',SILVER),('Graphite grey','#3A3F44',GRAPHITE),('Mist grey','#E6E8EA',MIST)]
x=PAD
for name,hexv,col in pal:
    d.rectangle([x,y,x+380,y+90],fill=col,outline=SILVER)
    tc = MIST if col in (GREEN,BLUE,GRAPHITE) else GRAPHITE
    d.text((x+16,y+14),name,font=font(24),fill=tc)
    d.text((x+16,y+50),hexv,font=font(22),fill=tc)
    x+=400
y+=130
sheet=sheet.crop((0,0,W,y))
sheet.save(os.path.join(B,'contact-sheet.png'))
print(sheet.size)
