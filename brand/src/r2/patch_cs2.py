
p='src/r2/contact_r2.py'
s=open(p).read()
s=s.replace("d.text((x,y-0),'Small-size","d.text((x,sy-0),'Small-size")
s=s.replace("if lock:\n        x=PAD; sy=bottom+10","if lock:\n        x=PAD; sy=bottom+34")
open(p,'w').write(s)
