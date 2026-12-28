# SKJORTKRAGE G3 – hel krage som färdigt nät: ståndkrage och två släta snibbar som viks ner över bröstet. FIG: plagg.skjorta
from form import *
def bygg(s, f):
    aw = np.array([.06, .30, .55, .80, 1.05, 1.35]); E = [(.010, 1.222), (.050, 1.160), (.094, 1.098), (.140, 1.138), (.172, 1.185), None]; nv = 5; T = []
    for a, e in zip(aw, E):
        A = V(math.sin(a) * .150, 1.292, -.012 + math.cos(a) * .150); B = V(.182, 1.225, .035) if e is None else s.fram(*e, .040); M = (A + B) / 2 + V(math.sin(a) * .012, .014, .020); T.append([(1 - t) ** 2 * A + 2 * t * (1 - t) * M + t * t * B for t in np.linspace(0, 1, nv)])
    G = np.array(T); m = len(aw); du = np.gradient(G, axis=0); dv = np.gradient(G, axis=1); N = np.cross(dv, du); N /= np.linalg.norm(N, axis=2)[..., None]; N *= np.where((N * V(.25, .3, 1)).sum(2) < 0, -1, 1)[..., None]
    top = G + N * .014; rand = [(i, 0) for i in range(m)] ; kant = [(0, j) for j in range(nv)] + [(i, nv - 1) for i in range(1, m)] + [(m - 1, j) for j in range(nv - 2, -1, -1)]
    v, n, t = list(top.reshape(-1, 3)), list(N.reshape(-1, 3)), []
    for i in range(m - 1):
        for j in range(nv - 1): q = [i * nv + j, i * nv + j + 1, (i + 1) * nv + j + 1, (i + 1) * nv + j]; t += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    # rundad kant: två steg ut och ner
    mitt = G.reshape(-1, 3).mean(0); K = np.array([G[i, j] for i, j in kant]); KN = np.array([N[i, j] for i, j in kant]); tg = np.gradient(K, axis=0); ut = np.cross(tg, KN); ut /= np.linalg.norm(ut, axis=1)[:, None]; ut *= np.where((ut * (K - mitt)).sum(1) < 0, -1, 1)[:, None]; forra = [i * nv + j for i, j in kant]
    for hojd, bred, nn in ((.007, .0065, .25), (-.004, .004, -.4)):
        b = len(v); v += list(K + KN * hojd + ut * bred); n += list((ut + KN * nn) / math.hypot(1, nn)); nu = list(range(b, b + len(K)))
        for a in range(len(K) - 1): t += [[forra[a], forra[a + 1], nu[a + 1]], [forra[a], nu[a + 1], nu[a]]]
        forra = nu
    vinge = ratt(np.array(v), np.array(t), np.array(n)); fl = V(-1, 1, 1); andra = ratt(vinge[0] * fl, vinge[1], vinge[2] * fl)
    std = svarva([(.150, 1.19), (.158, 1.25), (.157, 1.292), (.149, 1.300), (.141, 1.290)], V(0, 0, -.012), 22)
    s.add('skjortkrage', lambda p: ihop(.01, np.abs(np.hypot(p[:, 0], p[:, 2] + .012) - .150) + np.maximum(np.abs(p[:, 1] - 1.25) - .045, 0) - .010), (-.2, 1.18, -.2), (.2, 1.31, .2), .01, 0, s.plagg['skjorta'], SLAT, .65, (BAL,), ao=.7, fast=laggihop(vinge, andra, std))
