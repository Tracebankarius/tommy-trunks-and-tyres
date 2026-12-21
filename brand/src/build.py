import math
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

GREEN='#004225'; BLUE='#1F3A5F'; SILVER='#C0C5CC'; GRAPHITE='#3A3F44'; MIST='#E6E8EA'
G='/usr/share/fonts/truetype/sand-box/google/'
PHI=(1+5**.5)/2

def load(path, wght=None):
    f=TTFont(path)
    if 'fvar' in f and wght:
        axes={a.axisTag:a for a in f['fvar'].axes}
        loc={'wght':wght}
        if 'wdth' in axes: loc['wdth']=axes['wdth'].defaultValue
        f=instancer.instantiateVariableFont(f,loc)
    return f
FONT_WORD=load(G+'Jost/Jost-VariableFont_wght.ttf',500)
FONT_MONO=load(G+'Jost/Jost-VariableFont_wght.ttf',600)

def glyphs(font,text,size,tracking):
    """returns list of (path, x_offset, bounds) and total advance width; baseline y=0, y up -> we flip"""
    gs=font.getGlyphSet(); cmap=font.getBestCmap(); s=size/font['head'].unitsPerEm
    x=0; out=[]; 
    for ch in text:
        g=cmap[ord(ch)]; pen=SVGPathPen(gs); gs[g].draw(pen)
        bp=BoundsPen(gs); gs[g].draw(bp)
        if bp.bounds is None:
            x+=gs[g].width*s+tracking; continue
        out.append((pen.getCommands(),x,bp.bounds,s))
        x+=gs[g].width*s+tracking
    return out, x-tracking

def text_group(font,text,size,tracking,fill,cx=None,left=None,baseline=0):
    gl,adv=glyphs(font,text,size,tracking)
    # ink bounds
    xmin=min(x+b[0]*s for _,x,b,s in gl); xmax=max(x+b[2]*s for _,x,b,s in gl)
    if cx is not None: ox=cx-(xmin+xmax)/2
    else: ox=left-xmin
    parts=[]
    for d,x,b,s in gl:
        parts.append(f'<path d="{d}" transform="translate({ox+x:.3f} {baseline:.3f}) scale({s:.6f} {-s:.6f})"/>')
    return f'<g fill="{fill}">'+''.join(parts)+'</g>', (xmax-xmin), adv

def cap_height(font,size):
    gs=font.getGlyphSet(); bp=BoundsPen(gs); gs[font.getBestCmap()[ord('T')]].draw(bp)
    return bp.bounds[3]*size/font['head'].unitsPerEm

# ---------- EMBLEM (drawn around 0,0; outer radius 89) ----------
R_OUT=89.0
R_IN=80.0           # inside edge of silver band
HO=55.0             # outer cube half-size
HI=HO/PHI           # inner cube (trunk) half-size = 33.99
SW_CUBE=4.0
SW_JOIN=3.0

def emblem(ink, field, lid=None, sheen=False, band=True, lines=True):
    """ink = line/metal colour; field = colour of badge disc/band"""
    o=[]
    metal = 'url(#sheen)' if sheen else ink
    if band:
        o.append(f'<circle r="{R_OUT}" fill="{metal}"/>')
        o.append(f'<circle r="{R_IN}" fill="{field}"/>')
    # 3 Metatron lines, visible only in the ring gap between the outer cube and the band:
    # horizontal through centre (2 segments) + the vertical pair at x = +/-21
    if lines:
        g=HO+SW_CUBE/2
        seg=[f'<line x1="{-R_IN}" y1="0" x2="{-g}" y2="0"/>', f'<line x1="{g}" y1="0" x2="{R_IN}" y2="0"/>']
        for x in (-21.0,21.0):
            seg.append(f'<line x1="{x}" y1="{-R_IN}" x2="{x}" y2="{R_IN}"/>')
        o.append(f'<g clip-path="url(#gap)" stroke="{ink}" stroke-width="2" opacity="0.75">'+''.join(seg)+'</g>')
    # tesseract: outer cube
    o.append(f'<rect x="{-HO}" y="{-HO}" width="{2*HO}" height="{2*HO}" fill="{field}" stroke="{ink}" stroke-width="{SW_CUBE}"/>')
    # corner joins
    J=[]
    for sx in (-1,1):
        for sy in (-1,1):
            J.append(f'<line x1="{sx*HO}" y1="{sy*HO}" x2="{sx*HI:.3f}" y2="{sy*HI:.3f}"/>')
    o.append(f'<g stroke="{ink}" stroke-width="{SW_JOIN}">'+''.join(J)+'</g>')
    # inner cube = trunk, with lid seam across the middle
    o.append(f'<rect x="{-HI:.3f}" y="{-HI:.3f}" width="{2*HI:.3f}" height="{2*HI:.3f}" fill="{field}" stroke="{ink}" stroke-width="{SW_CUBE}"/>')
    o.append(f'<line x1="{-HI+SW_CUBE/2:.3f}" y1="0" x2="{HI-SW_CUBE/2:.3f}" y2="0" stroke="{ink}" stroke-width="3"/>')
    # trunk handle / lock plate, centred on lid seam
    hw=16.0; hh=7.0
    o.append(f'<rect x="{-hw/2}" y="{-hh/2}" width="{hw}" height="{hh}" rx="2" fill="{field}" stroke="{ink}" stroke-width="2.4"/>')
    return ''.join(o)

DEFS_BASE=(f'<clipPath id="gap"><path clip-rule="evenodd" d="M{-R_IN} 0a{R_IN} {R_IN} 0 1 0 {2*R_IN} 0a{R_IN} {R_IN} 0 1 0 {-2*R_IN} 0Z '
           f'M{-HO-SW_CUBE/2} {-HO-SW_CUBE/2}h{2*HO+SW_CUBE}v{2*HO+SW_CUBE}h{-2*HO-SW_CUBE}Z"/></clipPath>')
SHEEN=f'<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4D8DD"/><stop offset="0.45" stop-color="{SILVER}"/><stop offset="0.6" stop-color="#AEB4BC"/><stop offset="1" stop-color="#CDD1D6"/></linearGradient>'

def svgdoc(w,h,body,defs='',bg=None):
    b=f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><defs>{defs}</defs>{b}{body}</svg>'
