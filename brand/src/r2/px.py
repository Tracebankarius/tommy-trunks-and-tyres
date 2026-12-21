from PIL import Image
MIST=(230,232,234); GREEN=(0,66,37); SILVER=(192,197,204)
def disc_mask(n=16, r=8.0):
    m=[[ ((x+.5-n/2)**2+(y+.5-n/2)**2) <= r*r for x in range(n)] for y in range(n)]
    return m
def render(glyphs, bg, ring=True, n=16, r=8.0, ink=SILVER, field=GREEN):
    im=Image.new('RGB',(n,n),bg)
    m=disc_mask(n,r)
    inner=disc_mask(n,r-1.0) if ring else m
    for y in range(n):
        for x in range(n):
            if m[y][x]:
                im.putpixel((x,y), ink if not inner[y][x] else field)
    for (gx,gy,rows) in glyphs:
        for j,row in enumerate(rows):
            for i,ch in enumerate(row):
                if ch=='#':
                    im.putpixel((gx+i,gy+j), ink)
    return im
T3=["###",".#.",".#.",".#.",".#."]
T4=["####",".##.",".##.",".##.",".##."]
N4=["#..#","##.#","##.#","#.##","#..#"]
N5=["#...#","##..#","#.#.#","#..##","#...#"]
