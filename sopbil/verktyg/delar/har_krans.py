# HÅR: KRANS – hår runt om i stora mjuka tofsar, passar under keps eller runt en flint. FIG: har, har2, krans (tjocklek, 1 = Börje), topp (högsta höjd, .24)
from form import *
def bygg(s, f):
    H = s.H; tj = f.get('krans', 1.); topp = f.get('topp', .24)
    tunn = (lambda y: 1) if 'keps' in f else (lambda y: mjuk(topp + .01, topp - .13, y))
    def har(p):
        q = spegla(p - H); x, y, z = q.T; ry = V(*f['ora'][0]); bul = tj * (.040 + .034 * mjuk(.20, -.10, y) * mjuk(.0, -.2, z)) * tunn(y) - .006 * (1 - tunn(y)); u = p - H
        d = s.kran(p) - bul; d = smax(d, -(y + .285 + .05 * tj * fara(u, 'tand')), .055); d = d + .026 * tj * fara(u) * mjuk(.17, .02, y)
        d = smax(d, z - .055 - .45 * np.maximum(y, 0) + .05 * mjuk(-.05, -.2, y), .035); d = smax(d, -ell(q, ry + V(.04, -.005, .015), (.12, .112, .088)), .025); return smax(d, y - topp, .02 if 'keps' in f else .05)
    s.add('har', har, H + (-.6, -.42, -.62), H + (.6, topp + .03, .25), .011, f.get('hartri', 640), f['har'], HAR, .62, (HUV,), ('hud', 'keps'), farg2=f['har2'], ton=lambda p: lockton(har, p))
