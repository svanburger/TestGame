# HÅR: MOLN – stort runt lockigt hår, som en mjuk sky av lockar. FIG: har, har2, moln = dict(r = halva måtten, mitt, lock = lockarnas storlek, n = antal, panna)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(r=(.44, .40, .40), mitt=(0, .15, -.09), lock=.145, n=78, panna=.32), **f.get('moln', {})}; c, r = V(*a['mitt']), V(*a['r']); N = a['n']; i = np.arange(N) + .5; yy = 1 - 2 * i / N; w = np.sqrt(1 - yy ** 2); fi = i * 2.399963
    U = np.stack([np.sin(fi) * w, yy, np.cos(fi) * w], 1); st = 1 + .10 * np.sin(i * 7.7); P = c + U * r; oppning = lambda q: ell(q, (0, -.10, .40), (.355, a['panna'] + .10, .42)); behall = (oppning(P) > a['lock'] * .62) & (P[:, 1] > -.02 - .50 * np.maximum(-P[:, 2] - .05, 0)); P, st = P[behall], st[behall]
    from scipy.spatial import cKDTree
    trad = cKDTree(P)
    def har(p):
        q = p - H; d = smax(ell(q, c, r + .055), -(q[:, 1] + .10 + .4 * np.maximum(-q[:, 2], 0)), .08); dd, ii = trad.query(q, k=5); k = .018; e = dd - a['lock'] * st[ii]; e = -k * np.log(np.exp(-np.clip(e, -.5, .8) / k).sum(1)); return smin(smax(d, -oppning(q) + .02, .04), e, .02)
    s.add('har', har, H + (-.76, -.46, -.74), H + (.76, .78, .60), .0125, f.get('hartri', 2300), f['har'], KRULL, .8, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: lockton(har, p, .035))
