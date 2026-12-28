# FLUGA G3 – klassisk rosett som sitter framför kragen: utsvängda vingar med veck och en knut. FIG: plagg.fluga
from form import *
def bygg(s, f):
    c = s.fram(0, 1.172, .092)
    def form(p):
        q = spegla(p - c); x, y, z = q.T; z = z + .9 * x * x; h = .024 + .34 * np.clip(x, 0, .12); veck = .007 * np.exp(-(y / (.006 + .10 * x)) ** 2) * mjuk(.085, .03, x) * mjuk(0, .02, z)
        v = smax(smax(np.abs(y) - h, x - .108 - .10 * np.abs(y), .018), np.abs(z) - .021 - .06 * np.clip(x, 0, .1) + veck, .020) * .9; return smin(v, lada(np.stack([x, y, z], 1), (0, 0, .006), (.022, .029, .029), .014), .004)
    s.add('fluga', form, c - (.16, .10, .10), c + (.16, .10, .07), .0055, 420, s.plagg['fluga'], SLAT, .55, (BAL,))
