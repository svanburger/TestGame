# KEPS – kupolen följer kraniet, skärmen växer ut ur pannkanten och pekar dit näsan pekar. FIG: keps (färg), ansikte.text (tryck)
from form import *
def bygg(s, f):
    H = s.H; kr = V(*f['kranie'][1]) / .40; fot = lambda x, z: .185 + .06 * z + .01 * np.abs(x)
    def keps(p):
        q = (p - H) / V(kr[0], 1, kr[2]); x, y, z = q.T; d = smax(ell(q, (0, .15, -.025), (.436, .378, .446)), fot(x, z) - y, .02); v = np.arctan2(x, z + .02); som = np.abs(np.sin(v * 3)) / 3 * np.hypot(x, z + .02)
        d = d + .006 * np.exp(-(som / .009) ** 2) * mjuk(.52, .46, y); return smin(d, ell(q, (0, .515, -.02), (.035, .02, .035)), .01)
    def skarm(p):
        q = (p - H) / V(kr[0], 1, kr[2]); x, y, z = q.T; bage = .238 - .60 * x * x - .10 * np.maximum(z - .30, 0) - .35 * np.maximum(z - .45, 0) ** 2; ut = np.hypot(x / .355, (z - .23) / .445) - 1
        d = smax(np.abs(y - bage) * .82 - .0135, ut * .37, .02); return smax(d, .24 - z, .02)
    s.add('keps', keps, H + (-.52, .08, -.55), H + (.52, .58, .52), .0115, 720, f['keps'], KEPS, .62, (HUV,), ('hud', 'har')); s.add('skarm', skarm, H + (-.44, .05, .2), H + (.44, .31, .75), .0085, 400, f['keps'], SLAT, .55, (HUV,), ('keps', 'hud'))
