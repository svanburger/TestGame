# HÅR: PAGE – hel volym med mjuka veck och svepta slingor från sidbenan. FIG: har, har2, bena (axel som fårorna strålar ur), page = dict(langd = nederkanten under H, bredd, djup = fårornas djup, flik = hur ojämn nederkanten är)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(langd=.36, bredd=1., djup=.050, flik=.075), **f.get('page', {})}; b = a['bredd']; pa = s.pa
    # slingor: egna släta band ovanpå volymen, alla börjar i benan och slutar i en spets. (punkter, halva bredden)
    SL = [([(-.2, 1.26, .026), (.50, .98, .062), (.95, .62, .064), (1.24, .22, .068), (1.36, -.20, .076), (1.33, -.52, .090)], (.040, .085, .100, .095, .070, .008)),
          ([(-.3, 1.17, .045), (.22, .86, .068), (.68, .54, .078), (1.00, .18, .090), (1.12, -.16, .088), (1.10, -.42, .088)], (.035, .072, .088, .084, .060, .006)),
          ([(-.34, 1.05, .040), (.10, .72, .060), (.52, .43, .066), (.84, .14, .070), (.95, -.08, .072)], (.028, .054, .064, .050, .005)),
          ([(-.6, 1.24, .026), (-.95, .92, .062), (-1.20, .50, .064), (-1.34, .10, .068), (-1.40, -.28, .075), (-1.36, -.55, .088)], (.040, .080, .092, .086, .064, .008)),
          ([(-.48, 1.13, .042), (-.76, .76, .066), (-1.01, .38, .078), (-1.13, .02, .088), (-1.12, -.34, .088)], (.034, .066, .076, .058, .006)),
          ([(-.42, 1.02, .038), (-.62, .66, .058), (-.84, .34, .066), (-.94, .08, .070)], (.026, .048, .046, .005))]
    def har(p):
        q = p - H; x, y, z = q.T; m = spegla(q) / V(b, 1, 1); u = q / V(b, 1, 1)
        d = ell(u, (0, .09, -.06), (.435, .405, .425)); d = smin(d, ell(m, (.25, -.16, -.12), (.210, .235, .25)), .14); d = smin(d, ell(u, (0, -.15, -.19), (.395, .235, .270)), .14)
        d = d + a['djup'] * (1.1 - np.sqrt((1 - fara(q, 'tand', f['bena'])) ** 2 + .02)).clip(0, 1) ** 2 * mjuk(.44, .16, y); d = smax(d, -(y + a['langd'] - .06 * np.maximum(z, 0) + a['flik'] * fara(q, 'tand', f['bena'])), .07); d = smax(d, -ell(q, (0, -.10 - a['langd'], -.05), (.31, .20, .30)), .05)
        d = smax(d, -ell(q, (.0, -.06, .46), (.352, .50, .49)), .04); return d
    s.add('har', har, H + (-.64, -.24 - a['langd'], -.62), H + (.64, .62, .58), .0115, f.get('hartri', 1650), f['har'], HAR, .5, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: .6 * lockton(har, p, .024))
    def vaxut(nat):
        """Slingans bakre halva sänks ner i håret, så att den växer ur volymen utan skarv"""
        v, t, n = nat; m, k = 13, 7; w = np.zeros(len(v)); c = v[:m * k].reshape(m, k, 3); mitt = c.mean(1)
        for i in range(m):
            z = c[i, :, 2] - mitt[i, 2] + .6 * (c[i, :, 1] - mitt[i, 1]) * (mitt[i, 1] > H[1] + .25); w[i * k:i * k + k] = mjuk(.35, -.75, z / max(np.abs(z).max(), 1e-6)) if i < m - 2 else .5 * mjuk(.2, -.8, z / max(np.abs(z).max(), 1e-6))
        w[:k] = 1; w[m * k] = 1; hn = normal(har, v); v = v - hn * ((har(v) + .010) * w)[:, None]; a, b_, c_ = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; f_ = np.cross(b_ - a, c_ - a); N = np.zeros_like(v)
        for j in range(3): np.add.at(N, t[:, j], f_)
        N /= np.maximum(np.linalg.norm(N, axis=1)[:, None], 1e-9); N = N + (hn - N) * mjuk(.35, 1., w)[:, None]; return v, t, N / np.linalg.norm(N, axis=1)[:, None]
    nat = [slingor([H + V(*pa(*q)) * V(b, 1, 1) for q in P], r, .024, n=7, m=13) for P, r in SL]
    for i in (0, 3): nat[i] = vaxut(nat[i])
    v, t, n = laggihop(*nat)
    s.add('slingor', None, 0, 0, 0, 0, f['har'], HAR, .5, (HUV,), farg2=f['har2'], ton=lambda p: .55 * mjuk(.22, .02, np.linalg.norm(p - H - V(-.13, .44, .10), axis=1)), fast=(v, t, n))
