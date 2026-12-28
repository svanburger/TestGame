# HÅR: SVEPTA TWISTS – halvlånga tvinnade lockar som faller åt figurens vänstra sida, fullt hår även på sidorna. FIG: har, har2, locs = dict(n, r, langd, panna)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(n=64, r=.056, langd=.20, panna=.26), **f.get('locs', {})}; c, r = V(*f['kranie'][0]), V(*f['kranie'][1]); ry = V(*f['ora'][0]); N = a['n']; i = np.arange(N) + .5; yy = 1 - 2 * i / N; w = np.sqrt(1 - yy ** 2); fi = i * 2.399963
    U = np.stack([np.sin(fi) * w, yy, np.cos(fi) * w], 1); P = c + U * r; ok = (P[:, 1] > .30 - .16 * mjuk(.12, -.1, P[:, 2])) ; P, U = P[ok], U[ok]; L = []
    def ut(q, m):       # aldrig in i skallen
        e = (q - c) / r; k = np.linalg.norm(e); return c + e / k * r + (q - c) / np.linalg.norm(q - c) * max(m, (k - 1) * r.min())
    for j, (p0, u) in enumerate(zip(P, U)):
        topp = mjuk(.45, .85, u[1]); D = V(1., -.15, .30 * np.sign(u[2] + .2)) * (.35 + .65 * topp) + V(0, -.9, 0) * (1 - topp); D -= u * (D @ u) * .8; D /= np.linalg.norm(D); l = a['langd'] * (.62 + .38 * topp) * (1 + .12 * math.sin(j * 5.1))
        A = p0 + u * .01; B = ut(A + u * .055 + D * l * .35, .055); C = ut(B + D * l * .45 - V(0, .01, 0), .055); E = ut(C + D * l * .35 - V(0, .045, 0), .045); L.append((A, B, C, E))
    print('  lockar:', len(L))
    def har(p):
        q = p - H; x, y, z = q.T; m = spegla(q); kant = .10 + .13 * mjuk(-.02, .20, y) - .11 * mjuk(-.03, -.13, y); hor = a['panna'] + .02 - .9 * np.maximum(np.abs(x) - .15, 0) ** 1.6; rem = smax(y - hor, kant - z, .06)
        d = s.kran(p) - (.034 + .018 * mjuk(.0, .3, y)) * np.sqrt(np.clip(1 - (1 - np.clip(rem / .10, 0, 1)) ** 2, 0, 1)); d = smax(d, -rem, .04); d = smax(d, -(y + .235), .05); d = smax(d, -ell(m, ry + V(.04, -.01, .02), (.11, .11, .085)), .025); e = np.full(len(p), 9.); R = a['r']
        for K in L:
            n = (np.linalg.norm(q - K[1], axis=1) < .32)
            if n.any(): e[n] = smin(e[n], led(q[n], K, [R * .9, R * 1.05, R, R * .72], .03), .012)
        return smin(d, e, .018)
    s.add('har', har, H + (-.62, -.30, -.62), H + (.66, .72, .62), .0115, f.get('hartri', 2300), f['har'], KRULL, .9, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: lockton(har, p, .028), ao=.8)
