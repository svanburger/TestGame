# SKJORTKRAGE, SMAL – två nätta kragsnibbar som ryms innanför kavajens slag. FIG: plagg.skjorta
from form import *
def bygg(s, f):
    c = V(.078, 1.205, 0); c[2] = s.fram(.080, 1.19, .036)[2] + .024; R = vrid(-.62, .42, 0); K = [(-.072, .022), (-.036, -.078), (.040, -.046), (.056, .040), (.0, .058)]
    def form(p):
        q = spegla(p); x, y, z = q.T; d = smax(np.abs(np.hypot(x, z + .012) - .142) - .016, np.abs(y - 1.245) - .045, .014); d = smax(d, np.minimum(.012 - x + .5 * np.minimum(0, .1 - z), z + .02), .01); u = lokalt(q, c, R); return smin(d, smax(np.abs(u[:, 2] + .9 * u[:, 0] ** 2) - .0135, poly(u, K) - .010, .012), .012)
    s.add('skjortkrage', form, (-.27, 1.07, -.22), (.27, 1.34, .48), .0065, 560, s.plagg['skjorta'], SLAT, .6, (BAL,), ('hud',))
