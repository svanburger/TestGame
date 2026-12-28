# HÅR: HÄSTSKO – mjuk fluffig krans runt en blank hjässa: fylligast vid öronen, tunnas ut mot hjässan. FIG: har, har2, hastsko = dict(tj, topp)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(tj=.085, topp=.16), **f.get('hastsko', {})}; ry = V(*f['ora'][0])
    def har(p):
        q = p - H; m = spegla(q); x, y, z = m.T; topp = a['topp'] - .05 * mjuk(-.1, -.4, z); v = np.arctan2(x, -z)
        vol = a['tj'] * mjuk(topp + .02, topp - .20, y) * mjuk(-.33, -.14, y) * (1 + .55 * np.exp(-((v - 1.45) / .42) ** 2)); vag = np.abs(np.sin(v * 3.6 + .35)); d = s.kran(p) - vol + .006 + .022 * (1 - vag) ** 2 * mjuk(topp, topp - .1, y)
        d = smax(d, y - topp - .01, .03); d = smax(d, z - .085 + 1.1 * np.maximum(y - .02, 0) + 1.3 * np.maximum(-.05 - y, 0), .045); d = smax(d, -(y + .275 - .035 * (1 - vag) ** 2), .04); return smax(d, -ell(m, ry + V(.045, -.02, .015), (.125, .105, .085)), .03)
    s.add('har', har, H + (-.62, -.36, -.60), H + (.62, a['topp'] + .06, .28), .0105, f.get('hartri', 900), f['har'], HAR, .62, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: lockton(har, p))
