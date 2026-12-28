# HÅR: UPPSATT VÅG – stramt och elegant: hög våg från pannan, släta sidor som dras bakåt till en låg tvinnad knut i nacken. FIG: har, har2, bena=(0, .22, -.97), vag = dict(lyft)
from delar.g3_lock import *
def bygg(s, f):
    H = s.H; a = {**dict(lyft=.115), **f.get('vag', {})}; R = lambda *q: rikt(s, *q); ly = a['lyft']
    L = [([R(.24, .86, .010), R(.02, 1.06, ly * .8), R(-.24, 1.30, ly), R(-.42, 1.75, ly * .8), R(-.44, 2.3, .050), R(-.30, 2.9, .030)], (.050, .115, .135, .130, .105, .040), .52),
         ([R(.30, .90, .010), R(.44, 1.18, ly * .72), R(.48, 1.65, ly * .72), R(.40, 2.3, .050), R(.26, 2.9, .030)], (.050, .105, .120, .105, .040), .52)]
    def har(p):
        q = p - H; x, y, z = q.T; t = .040 + .045 * mjuk(.14, .40, y); rem = faste(q, .300, .03, -.250, .50, sned=-.06, tand=.0)
        t = t - .020 * faror(q, f['bena']) * mjuk(.0, .10, rem); return skal(s, q, t, rem, .13, lockar(q, L, .014), .026)
    s.add('har', har, H + (-.54, -.34, -.58), H + (.54, .68, .56), .0108, f.get('hartri', 1650), f['har'], HAR, .74, (HUV,), ('hud', 'rulle'), ao=.35, farg2=f['har2'], ton=lambda p: lockton(har, p, .026))
    c = V(0, -.040, -.470)
    def rulle(p):   # liggande, tvinnad knut
        q = p - H - c; x, y, z = q.T; d = ell(q, (0, 0, 0), (.165, .145, .115)); an = np.arctan2(y / .145, x / .165); rr = np.hypot(x / .165, y / .145); w = np.sin(an * 1. + rr * 4.2 + .6); return d + .024 * (1 - w * w) ** 3 * mjuk(.10, .45, rr)
    s.add('rulle', rulle, H + c - (.24, .16, .15), H + c + (.24, .16, .15), .009, 430, f['har'], SLAT, .74, (HUV,), ('har',), ao=.6, farg2=f['har2'], ton=lambda p: lockton(rulle, p, .024))
