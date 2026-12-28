# SJAL – hijab med mjuk kant runt ansiktet, några stora veck som löper ner mot hakan och ett draperat varv runt halsen. FIG: sjal, sjal2 (färg i vecken)
from form import *
from delar.mjukt_g1 import mjukt
def bygg(s, f):
    H = s.H; a = {**dict(bredd=.300, topp=.262, haka=-.395, vol=.040), **f.get('sjalmatt', {})}; oc, oh = (a['topp'] + a['haka']) / 2, (a['topp'] - a['haka']) / 2; pa = s.pa
    VECK = [([(.50, 1.05, .030), (.98, .58, .040), (1.16, .05, .048), (1.05, -.50, .055), (.72, -.92, .06)], (.012, .034, .040, .036, .02)), ([(1.0, 1.15, .028), (1.52, .55, .038), (1.66, -.02, .046), (1.50, -.56, .06), (1.1, -.95, .08)], (.010, .032, .040, .036, .02)), ([(2.0, .95, .030), (2.25, .35, .040), (2.25, -.18, .046), (2.0, -.62, .07)], (.010, .034, .038, .022)), ([(2.55, .85, .034), (2.86, .30, .050), (2.90, -.20, .058), (2.7, -.62, .08)], (.010, .036, .040, .024))]
    VECK = [([pa(*q) for q in P], r) for P, r in VECK]
    def huva(p):
        q = p - H; x, y, z = q.T; m = spegla(q); d = smin(s.kran(p) - a['vol'], ell(q, (0, -.19, -.02), (.360, .29, .350)), .16); d = smin(d, ell(q, (.0, .02, -.17), (.36, .37, .34)), .1)
        for P, r in VECK: d = smin(d, bana(m, P, r, 12)[0], .035)
        d = smin(d, s.hud(p) - .034, .04)
        o = np.hypot(x / a['bredd'], (y - oc) / oh); op = np.where(z > 0, (o - 1) * .30, .4); d = smax(d, -op, .035)
        return smin(d, np.hypot((o - 1.05) * .30, s.hud(p) - .022) - .028 + np.where(z > 0, 0, .4), .02)
    def varv(p):
        M = lambda t, r=0: vrid(math.pi / 2 + t, 0, r); d = ihop(.022, ringr(p, (0, 1.375, -.02), .205, .068, M(.10)), ringr(p, (0, 1.285, -.005), .235, .070, M(.16, .10)), ringr(p, (0, 1.200, .005), .245, .062, M(.20, -.08)))
        for P, r in (([(-.25, 1.25, .06), (-.13, 1.13, .25), (.05, 1.085, .315), (.20, 1.17, .23), (.27, 1.28, .04)], (.05, .066, .070, .062, .045)), ([(-.24, 1.20, .10), (-.08, 1.035, .27), (.06, 1.00, .30), (.18, 1.08, .23), (.27, 1.24, .06)], (.03, .056, .062, .052, .03))): d = smin(d, bana(p, P, r, 12)[0], .022)
        return smin(d, smax(ell(p, (.02, 1.13, .12), (.21, .18, .17)), .97 - p[:, 1], .02), .02)
    def sjal(p): return smin(huva(p), varv(p), .025)
    vikt = lambda p: (np.full(len(p), BAL), np.full(len(p), HUV), mjuk(1.30, 1.44, p[:, 1]))
    mjukt(s, 'sjal', sjal, H + (-.62, -.88, -.64), H + (.62, .60, .56), .0115, f.get('sjaltri', 2500), f['sjal'], SLAT, .78, vikt, ('hud',), e=.012, farg2=f['sjal2'], ton=lambda p: lockton(sjal, p, .03) * .65)
