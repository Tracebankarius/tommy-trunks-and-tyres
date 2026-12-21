
p='src/r2/compare.py'
s=open(p).read()
s=s.replace("T=[PAD+1320, PAD+1320+330, PAD+1320+660, PAD+1320+990]","T=[PAD+1320+k*380 for k in range(4)]")
s=s.replace("W=2400; PAD=60","W=2960; PAD=60")
open(p,'w').write(s)
