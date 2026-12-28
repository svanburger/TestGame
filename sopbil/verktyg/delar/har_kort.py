# HÅR: KORT AFRO – växer sömlöst ur skallen. Sidorna tonas i huden (målas i spelet med ansikte.fade).
# FIG: har, har2, afro = dict(topp = höjd på hjässan, panna = hårfästets höjd). Vill man ha större hår: höj topp och sido.
from form import *
from scipy.spatial import cKDTree
def bygg(s, f):
    H = s.H; a = {**dict(topp=.075, panna=.262, sido=.020, knopp=.010), **f.get('afro', {})}; N = 260; i = np.arange(N); yy = 1 - i / N * 1.1; fi = i * 2.399963; w = np.sqrt(1 - yy ** 2); trad = cKDTree(np.stack([np.sin(fi) * w, yy, np.cos(fi) * w], 1)); zf = f['ansikte']['fade'][2]
    def har(p):
        q = p - H; x, y, z = q.T; ax = np.abs(x); kant = zf + .06 * mjuk(.0, .22, y); rem = smax(y - a['panna'] + .20 * x * x, kant - z, .075)
        # nederkanten går in under huden på ojämn höjd, så att det inte blir en linje runt huvudet
        yo = y + .034 * np.sin(x * 23 + 2.1 * np.sin(z * 17)) + .026 * np.sin(z * 31 - x * 19 + 1); vol = -.014 + (a['sido'] + .014) * mjuk(.05, .33, yo) + (a['topp'] - a['sido']) * mjuk(.16, .44, y); vol = vol + (.006 - vol) * mjuk(.17, .0, rem) * mjuk(.05, .25, y); d = s.kran(p) - vol
        u = (q - V(0, .10, -.03)) / V(.40, .42, .40); u /= np.linalg.norm(u, axis=1)[:, None]; av = trad.query(u)[0]
        # pannan: rundad kontur som svänger ner vid tinningen, samma linje som den målade toningen
        d = d + (av * av * 2.0 - .010) * a['knopp'] / .010 * mjuk(.06, .30, yo) * mjuk(.005, .05, rem); return smax(d, -rem, .018)
    s.add('har', har, H + (-.56, .0, -.56), H + (.56, .62, .52), .0105, f.get('hartri', 1800), f['har'], KRULL, .95, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: lockton(har, p, .02) * mjuk(.12, .34, p[:, 1] - H[1]), ao=.7)
