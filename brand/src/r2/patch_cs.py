
p='src/r2/contact_r2.py'
s=open(p).read()
s=s.replace("    bottom=y+h+44\n    if True:\n        x+=50\n","    bottom=y+h+44\n    if lock:\n        x=PAD; sy=bottom+10\n    else:\n        x+=50; sy=y\n    if True:\n")
a=s.index("    if True:\n        d.text((x,y-0),'Small-size")
b=s.index("    y=bottom+30")
blk=s[a:b].replace("y+","sy+")
s=s[:a]+blk+s[b:]
open(p,'w').write(s)
