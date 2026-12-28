# SLIPS – knut och blad som följer magen. FIG: plagg.slips, slipslangd (nederkant, .78)
from form import *
def bygg(s, f):
    n = f.get('slipslangd', .74); knut = s.fram(0, 1.180, .026)
    def form(p):
        x, y, z = p.T; b = np.interp(y, [n, n + .06, 1.15], [.006, .048, .026]); blad = smax(np.abs(s.bal(p) - .013) - .011, np.abs(x) - b, .012); blad = smax(smax(blad, n - y, .01), y - 1.17, .01); blad = smax(blad, -z, .01); return smin(blad, smax(ell(p, knut, (.044, .046, .032)), 1.140 - y, .02), .008)
    s.add('slips', form, (-.12, n - .03, .1), (.12, 1.26, .55), .007, 300, s.plagg['slips'], SLAT, .5, (BAL,), ('blus',))
