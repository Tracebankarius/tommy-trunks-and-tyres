from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
G='/usr/share/fonts/truetype/sand-box/google/'
fonts=[('Jost',G+'Jost/Jost-VariableFont_wght.ttf',600),('Montserrat',G+'Montserrat/Montserrat-VariableFont_wght.ttf',600),
('League Spartan',G+'League Spartan/LeagueSpartan-VariableFont_wght.ttf',600),('Oswald',G+'Oswald/Oswald-VariableFont_wght.ttf',500),
('Archivo',G+'Archivo/Archivo-VariableFont_wdth,wght.ttf',600),('Saira',G+'Saira/Saira-VariableFont_wdth,wght.ttf',600),
('Chakra Petch Bold',G+'Chakra Petch/ChakraPetch-Bold.ttf',None),('Michroma',G+'Michroma/Michroma-Regular.ttf',None),
('Rajdhani Bold',G+'Rajdhani/Rajdhani-Bold.ttf',None),('Barlow Condensed Bold',G+'Barlow Condensed/BarlowCondensed-Bold.ttf',None)]
def load(path, wght=None):
    f=TTFont(path)
    if 'fvar' in f and wght:
        axes={a.axisTag:a for a in f['fvar'].axes}
        loc={'wght':wght}
        if 'wdth' in axes: loc['wdth']=axes['wdth'].defaultValue
        f=instancer.instantiateVariableFont(f,loc)
    return f
def draw(font,text,x,y,size,tr,fill):
    gs=font.getGlyphSet(); cmap=font.getBestCmap(); s=size/font['head'].unitsPerEm; out=''
    for ch in text:
        if ch==' ': x+= size*0.4+tr; continue
        g=cmap[ord(ch)]; pen=SVGPathPen(gs); gs[g].draw(pen)
        out+=f'<path d="{pen.getCommands()}" transform="translate({x:.2f} {y:.2f}) scale({s:.5f} {-s:.5f})" fill="{fill}"/>'
        x+=gs[g].width*s+tr
    return out,x
svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="900" viewBox="0 0 1400 900"><rect width="1400" height="900" fill="#004225"/>']
y=60
for name,p,w in fonts:
    f=load(p,w)
    svg.append(f'<text x="10" y="{y+30}" fill="#E6E8EA" font-size="14" font-family="sans-serif">{name}</text>')
    s,_=draw(f,'TNT',170,y+50,64,10,'#C0C5CC'); svg.append(s)
    s,_=draw(f,'TNTT',330,y+50,64,8,'#C0C5CC'); svg.append(s)
    s,_=draw(f,'TOMMY TRUNKS AND TYRES',560,y+45,40,8,'#C0C5CC'); svg.append(s)
    y+=85
svg.append('</svg>')
open('src/specimen.svg','w').write(''.join(svg))
