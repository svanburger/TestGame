# FLUGA – FIG: plagg.fluga
from form import *
def bygg(s, f):
    c = s.fram(0, 1.178, .084)
    def form(p): q = spegla(p - c); x, y, z = q.T; v = smax(ell(q, (.058, 0, -.006), (.072, .056, .030), vrid(0, .35)), x - .100, .02); return smin(v, ell(q, (0, 0, .008), (.024, .028, .024)), .008)
    s.add('fluga', form, c - (.17, .08, .10), c + (.17, .08, .08), .006, 260, s.plagg['fluga'], SLAT, .45, (BAL,), ('blus', 'skjortkrage'))
