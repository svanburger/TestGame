# HÅR: KNUT – slätt uppsatt hår med stor tvinnad knut högt bak och en sned lugg. Fårorna strålar mot knuten: sätt bena=(0, .80, -.60). FIG: har, har2, knut = dict(r = storlek), orhange = färg
from delar.g3_lock import *
def bygg(s, f):
    H = s.H; a = {**dict(r=1.), **f.get('knut', {})}; A = V(*f['bena']); A /= np.linalg.norm(A); c, r = s.f['kranie']; K = V(*c) + A * (V(*r) + .11 * a['r']); R = lambda *q: rikt(s, *q)
    L = [([R(-.34, 1.02, .008), R(-.02, .97, .042), R(.40, .86, .052), R(.80, .66, .044), R(1.12, .30, .026), R(1.30, 1.6, .018)], (.030, .082, .100, .090, .062, .010), .42),
         ([R(-.38, 1.02, .008), R(-.64, 1.02, .034), R(-.92, .96, .036), R(-1.18, 1.1, .024), R(-1.24, 1.8, .016)], (.028, .066, .074, .060, .010), .42)]
    def har(p):
        q = p - H; rem = faste(q, .285, .09, -.225, .50, sned=.10, tand=.050, n=4.4); t = .044 - .026 * faror(q, f['bena']) * mjuk(.0, .12, np.linalg.norm(q - K, axis=1) - .1); return skal(s, q, t, rem, .13, lockar(q, L, .012), .020)
    s.add('har', har, H + (-.52, -.32, -.54), H + (.52, .58, .52), .0105, f.get('hartri', 1300), f['har'], HAR, .80, (HUV,), ('hud',), ao=.22, farg2=f['har2'], ton=lambda p: lockton(har, p, .02))
    X = np.cross(A, V(1, 0, 0)); X /= np.linalg.norm(X); M = np.stack([np.cross(X, A), A, X], 1); g = a['r']
    def knut(p):
        q = lokalt(p - H, K, M) / g; an = np.arctan2(q[:, 0], q[:, 2]); rr = np.hypot(q[:, 0], q[:, 2]); d = ell(q, (0, 0, 0), (.185, .150, .185)); lat = np.arcsin(np.clip(q[:, 1] / .15, -1, 1)); w = np.sin(an * 2.5 + lat * 2.4); d = d + .030 * (1 - w * w) ** 3 * mjuk(.0, .07, rr); band = ringr(np.stack([q[:, 0], q[:, 2], q[:, 1] + .118], 1), (0, 0, 0), .118, .034); return smin(d, band, .010) * g
    s.add('knuten', knut, H + K - .24 * g, H + K + .24 * g, .009, 600, f['har'], SLAT, .78, (HUV,), ('har',), ao=.7, farg2=f['har2'], ton=lambda p: lockton(knut, p, .02))
