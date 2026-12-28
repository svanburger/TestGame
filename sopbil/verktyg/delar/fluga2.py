# FLUGA, STOR – sitter utanpå kragen. FIG: plagg.fluga
from form import *
def bygg(s, f):
    c = s.fram(0, 1.165, .105)
    def form(p): q = spegla(p - c); x, y, z = q.T; v = smax(ell(q, (.066, 0, -.006), (.082, .060, .034), vrid(0, .35)), x - .112, .02); v = v + .006 * np.exp(-(y / .012) ** 2) * mjuk(.08, .03, x); return smin(v, ell(q, (0, 0, .010), (.026, .031, .028)), .006)
    s.add('fluga', form, c - (.17, .09, .10), c + (.17, .09, .08), .006, 300, s.plagg['fluga'], SLAT, .45, (BAL,))
