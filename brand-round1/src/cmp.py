import cairosvg,sys
from PIL import Image
src=sys.argv[1]; out=sys.argv[2]
png=src[:-4]+'.png'
cairosvg.svg2png(url=src,write_to=png)
c=Image.open(png).convert('RGB')
outs=[]
for p,sc in ((16,8),(32,4)):
    cairosvg.svg2png(url=src,write_to='src/t.png',output_width=p*2)
    im=Image.open('src/t.png').convert('RGB'); outs.append(im.resize((im.width*sc,im.height*sc),Image.NEAREST))
W=c.width+sum(o.width for o in outs)+40
H=max([c.height]+[o.height for o in outs])
can=Image.new('RGB',(W,H),(230,232,234)); can.paste(c,(0,0)); x=c.width+20
for o in outs: can.paste(o,(x,0)); x+=o.width+20
can.save(out)
