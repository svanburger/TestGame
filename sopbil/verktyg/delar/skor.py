# SKOR – FIG: skor = 'kanga' | 'gympa' | 'lagsko' | 'pumps', plagg.skor, plagg.sula, skom (storlek), fot. Pumps hör ihop med kjol.
from form import *
def bygg(s, f):
    PL = s.plagg; typ = f['skor']; fx = f.get('fot', .15); sk = f.get('skom', 1.)
    if typ == 'pumps':
        def pumps(p): q = spegla(p); d = ihop(.03, ell(q, (.122, .038, .115), (.074, .052, .105)), ell(q, (.122, .075, -.045), (.062, .062, .07)), kap(q, (.122, .06, .08), (.122, .085, -.04), .05, .055)); d = smax(d, -ell(q, (.122, .13, .035), (.045, .06, .095)), .015); d = smin(d, kap(q, (.122, .07, -.075), (.122, .012, -.08), .032, .024), .015); return smax(d, .002 - p[:, 1], .008)
        return s.add('skor', pumps, (-.25, -.02, -.2), (.25, .2, .27), .008, 480, PL['skor'], SLAT, .25, (ROT,), ('vad',))
    l = 1.08 if typ == 'lagsko' else 1.; hk = .80 if typ == 'lagsko' else 1.; ut = lambda q: ihop(.06, ell(q, (fx + .018, .075, .125 * l), (.118 * sk * (.92 if typ == 'lagsko' else 1), .095 * hk, .15 * sk * l)), ell(q, (fx, .09, -.03), (.098, .11, .112))); a, b = ((.165, .10), .098) if typ == 'kanga' else ((.145, .09), .088)
    def sko(p): q = spegla(p); return smax(smin(ut(q), kap(q, (fx, .10, -.018), (fx, a[0], -.022), b, a[1]), .03), .045 - p[:, 1], .01)
    def sula(p): q = spegla(p).copy(); y = q[:, 1].copy(); q[:, 1] = .07; return smax(smax(ut(q) - .012, y - (.045 if typ == 'lagsko' else .058), .014), .002 - y, .014)
    s.add('skor', sko, (-.44, .02, -.24), (.44, .32, .38), .0105, 480, PL['skor'], GYMPA if typ == 'gympa' else SLAT, .28 if typ == 'lagsko' else .5, (ROT,), ('ben', 'sula')); s.add('sula', sula, (-.44, -.02, -.24), (.44, .1, .38), .009, 240, PL['sula'], SLAT, .6, (ROT,), ('skor',))
