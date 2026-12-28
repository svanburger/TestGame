# MUGG – kaffemugg i handen. FIG: mugg = (mitt, sida 1 vänster / -1 höger, örats vinkel, färg). Handen ska ha greppet 'mugg'
from form import *
def bygg(s, f):
    c, sida, v, farg = f['mugg']; c = V(*c); ben = (VH if sida > 0 else HH,); r, h = .088, .098
    kropp = svarva([(.0, -h), (r - .022, -h), (r - .006, -h + .005), (r, -h + .020), (r, 0), (r, h - .012), (r - .003, h - .003), (r - .010, h), (r - .016, h - .004), (r - .018, h - .014), (r - .018, h - .036)], c, 26)
    a = np.linspace(-1.75, 1.75, 11); ore = np.stack([r - .004 + np.cos(a) * .052 + .004, np.sin(a) * .058, 0 * a], 1) @ vrid(0, v).T + c
    s.add('mugg', lambda p: ror(p, c, r, h, .02), c - .12, c + .12, .01, 0, farg, SLAT, .22, ben, fast=laggihop(kropp, slinga(ore, .0145, 7, upp=(0, 0, 1)))); d = svarva([(r - .017, 0), (.0, .0005)], c + (0, h - .030, 0), 26); s.add('kaffe', None, 0, 0, 0, 0, 0x3a1d0e, SLAT, .12, ben, fast=(d[0], d[1], np.tile(V(0, 1, 0), (len(d[0]), 1))))
