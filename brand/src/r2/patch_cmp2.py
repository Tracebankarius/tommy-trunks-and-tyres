
p='src/r2/compare.py'
s=open(p).read()
s=s.replace("T=[PAD+1320, PAD+1320+130, PAD+1320+130+250, PAD+1320+130+250+130]","T=[PAD+1320, PAD+1320+330, PAD+1320+660, PAD+1320+990]")
s=s.replace("W=2400; PAD=60","W=2400; PAD=60")
open(p,'w').write(s)
