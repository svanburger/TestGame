# FRÄKNAR – små platta prickar som ligger på huden. FIG: frakne = dict(farg, prickar = [(u, v, radie), ...]) i ansiktets mått, speglas nästan
from form import *
def bygg(s, f):
    a = f['frakne']; nat = []; H = s.H
    for u, v, r in a['prickar']:
        n = 7; w = np.arange(n) / n * 2 * math.pi; P = np.array([s.yta(u + r * math.cos(t), v + r * .85 * math.sin(t), .0035) for t in w] + [s.yta(u, v, .0045)]); N = normal(s.hud, P); nat.append(ratt(P, np.array([[n, i, (i + 1) % n] for i in range(n)]), N))
    haka = lambda p: (np.full(len(p), HUV), np.full(len(p), HAKA), mjuk(-.10, -.27, p[:, 1] - H[1]) * mjuk(-.10, .16, p[:, 2]))
    s.add('frakne', None, 0, 0, 0, 0, a['farg'], SLAT, .55, haka, fast=laggihop(*nat))
