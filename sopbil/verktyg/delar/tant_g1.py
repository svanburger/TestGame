# KLÄNNING MED KOFTA, STRUMPOR OCH TOFFLOR – för Gerd. FIG: plagg.klanning, kofta, kant, knapp, strumpa, toffla, boll, krage
from form import *
from delar.mjukt_g1 import mjukt
def bygg(s, f):
    PL = s.plagg; b = (BAL,); a = {**dict(vidd=.36, fall=.20), **f.get('klanning', {})}
    def kl(p):
        x, y, z = p.T; r = .30 + (a['vidd'] - .30) * mjuk(.70, .25, y); v = np.arctan2(x, z); k = smax(np.hypot(x, z * 1.06) - r - .010 * np.cos(v * 9) * mjuk(.55, .22, y), a['fall'] - y, .03); return smin(s.bal(p), smax(k, y - .74, .04), .08)
    vikt = lambda p: (np.full(len(p), ROT), np.full(len(p), BAL), mjuk(.50, .72, p[:, 1])); s.add('klanning', lambda p: smax(smax(s.bal(p) - .006, -p[:, 2], .02), np.abs(p[:, 0]) - .30, .02), (-.4, .6, -.05), (.4, 1.34, .58), .0125, 240, PL['klanning'], SLAT, .8, b, ('kofta',), ao=.35)
    # kjolen: svarvad klocka med mjuka vågor och ljus kant
    y0, vi = a['fall'], a['vidd']; pr = [(.27, .74), (.325, .62), (.345, .52), (vi * .955, .45), (vi * .985, .39), (vi, y0 + .075), (vi + .003, y0 + .062), (vi + .006, y0 + .012), (vi - .004, y0), (vi - .03, y0 + .004), (vi - .05, y0 + .05)][::-1]; v, t, n = svarva(pr, V(0, 0, 0), 28)
    w = np.arctan2(v[:, 0], v[:, 2]); ut = mjuk(.60, .24, v[:, 1]); v0 = 1 + .040 * ut * np.cos(w * 9); n = n + np.stack([np.cos(w), 0 * w, -np.sin(w)], 1) * (.36 * ut * np.sin(w * 9))[:, None]; n /= np.linalg.norm(n, axis=1)[:, None]; v = v * np.stack([v0, 0 * v0 + 1, v0 / 1.05], 1)
    s.add('kjol', kl, (-.6, .1, -.55), (.6, .8, .58), .0125, 0, PL['klanning'], SLAT, .8, vikt, farg2=PL.get('klanning2', PL['klanning']), ton=lambda p: (p[:, 1] < y0 + .068) * 1., fast=(v, t, n))
    S = V(*f['armar']['v'][0]); opp = lambda x, y: x - .055 - .16 * np.maximum(y - .90, 0) - .30 * np.maximum(.72 - y, 0)
    def kofta(p):
        q = spegla(p); x, y, z = q.T; o = np.where(p[:, 2] > -.02, opp(x, y), .3); kant = np.minimum(o, y - .535 - .03 * z); d = kl(p) - .030 - .010 * mjuk(.062, .045, kant); d = smax(d, -o, .022); d = smax(d, .535 + .03 * z - y, .025); return smax(d, -ell(p, (0, 1.37, .02), (.20, .21, .21)), .025)
    s.add('kofta', kofta, (-.62, .45, -.55), (.62, 1.34, .6), .0115, 820, PL['kofta'], FICKA, .85, vikt, ('klanning', 'kjol'), farg2=PL['kant'], ton=lambda p: mjuk(.062, .050, np.minimum(np.where(p[:, 2] > -.02, opp(np.abs(p[:, 0]), p[:, 1]), .3), p[:, 1] - .535 - .03 * p[:, 2])))
    kn = []
    for y in (1.02, .90, .78, .66):
        z = np.linspace(.0, .8, 900); P = np.stack([np.full(900, .088 + .16 * max(y - .90, 0) + .30 * max(.72 - y, 0)), np.full(900, y), z], 1); i = np.where(kl(P) - .042 < 0)[0]; c = P[i[-1]]; v, t, n = svarva([(.022, -.012), (.022, .001), (.017, .008), (.0, .0105)], V(0, 0, 0), 9); R = vrid(math.pi / 2 - .1); kn.append((v @ R.T + c, t, n @ R.T))
    s.add('knapp', None, 0, 0, 0, 0, PL['knapp'], SLAT, .25, b, fast=laggihop(*kn))
    # rund liten krage
    a_ = np.arange(14) / 14 * 2 * math.pi; w = np.arange(28) / 28 * 2 * math.pi; R = vrid(math.pi / 2 + .18); nat = [slinga(V(0, 1.268, -.015) + np.stack([np.cos(w) * .150, np.sin(w) * .150, 0 * w], 1)[::2] @ R.T, .040, 5, True)]
    pr = [(1., .010), (1., .046), (.94, .058), (.80, .064), (.45, .066)]; P = [s.fram(.100 + rr * (.80 * .118 * math.cos(q) + .60 * .078 * math.sin(q)), 1.165 + rr * (-.60 * .118 * math.cos(q) + .80 * .078 * math.sin(q)), 0) + V(0, 0, 1) * ut * 1.15 for rr, ut in pr for q in a_] + [s.fram(.100, 1.165, .076)]; P = np.array(P); T = []
    for i in range(4):
        for j in range(14): q = [i * 14 + j, i * 14 + (j + 1) % 14, (i + 1) * 14 + (j + 1) % 14, (i + 1) * 14 + j]; T += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    T += [[70, 56 + j, 56 + (j + 1) % 14] for j in range(14)]; N = normal(s.bal, P); mi = V(*P[70]); ut = P - mi; ut /= np.maximum(np.linalg.norm(ut, axis=1)[:, None], 1e-6); vi = np.array([1.] * 14 + [.9] * 14 + [.5] * 14 + [.15] * 14 + [0.] * 15)[:, None]; N = N * (1 - vi * .8) + ut * vi; N /= np.linalg.norm(N, axis=1)[:, None]; b1 = ratt(P, np.array(T), N); nat += [b1, (b1[0] * V(-1, 1, 1), b1[1][:, ::-1], b1[2] * V(-1, 1, 1))]
    s.add('krage', None, 0, 0, 0, 0, PL['krage'], SLAT, .7, b, fast=laggihop(*nat))
    fx = .125; s.add('vad', lambda p: led(spegla(p), [(fx, .42, -.005), (fx, .22, -.01), (fx, .08, -.01)], [.088, .082, .066], .03), (-.27, .0, -.2), (.27, .5, .2), .011, 200, PL['strumpa'], SLAT, .6, (ROT,), ('kjol', 'toffla'))
    def toffla(p):
        q = spegla(p); x, y, z = q.T; ut = ihop(.05, ell(q, (fx + .008, .072, .105), (.108, .080, .125)), ell(q, (fx, .055, -.05), (.090, .062, .10))); d = smax(ut, .012 - y, .015); return smax(d, -ell(q, (fx, .155, -.045), (.075, .085, .105)), .02)
    s.add('toffla', toffla, (-.3, -.02, -.24), (.3, .22, .3), .0095, 440, PL['toffla'], SLAT, .9, (ROT,))
    rr = np.random.default_rng(2); K = [(V(fx + .01, .155, .135) + d * .026) for d in (lambda g: g / np.linalg.norm(g, axis=1)[:, None])(np.vstack([np.eye(3), -np.eye(3), rr.normal(size=(5, 3))]))]
    s.add('boll', lambda p: ihop(.008, *[np.linalg.norm(spegla(p) - k, axis=1) - .024 for k in K]), (-.25, .08, .05), (.25, .24, .23), .007, 130, PL['boll'], SLAT, .95, (ROT,), ('toffla',))
