# ÖPPEN KRAGE – uppknäppt skjorta utan slips: bar hals i ett litet V och två breda kragsnibbar. FIG: plagg.skjorta
from form import *
def bygg(s, f):
    r = 1.075
    s.add('brost', lambda p: smax(smax(s.bal(p) - .007, np.abs(p[:, 0]) - .50 * (p[:, 1] - r), .012), -p[:, 2], .02), (-.2, r - .05, .0), (.2, 1.34, .45), .008, 130, f['hud'], HAND, .55, (BAL,), ('hud',))
    s.add('kant', lambda p: smax(smax(np.abs(np.abs(p[:, 0]) - .50 * (p[:, 1] - r) - .012) * .9 - .013, np.abs(s.bal(p) - .008) - .010, .006), np.maximum(r - .02 - p[:, 1], -p[:, 2]), .01), (-.2, r - .06, .05), (.2, 1.30, .45), .0065, 200, s.plagg['skjorta'], SLAT, .6, (BAL,), ('hud',))
    c = V(.125, 1.200, 0); c[2] = s.fram(.125, 1.18, .046)[2] + .022; R = vrid(-.62, .50, -.10); K = [(-.082, .020), (-.045, -.095), (.060, -.055), (.090, .046), (.0, .060)]
    def form(p):
        q = spegla(p); x, y, z = q.T; d = smax(np.abs(np.hypot(x, z + .012) - .155) - .016, np.abs(y - 1.245) - .045, .014); d = smax(d, np.minimum(.125 - x, z + .02), .01); u = lokalt(q, c, R); return smin(d, smax(np.abs(u[:, 2] + .9 * u[:, 0] ** 2) - .0125, poly(u, K) - .010, .012), .012)
    s.add('skjortkrage', form, (-.30, 1.07, -.22), (.30, 1.34, .46), .0065, 520, s.plagg['skjorta'], SLAT, .6, (BAL,), ('hud',))
    pr = [(.015, -.008), (.015, .002), (.010, .006), (.0, .0065)]; R2 = vrid(math.pi / 2 - .1); nat = []
    for y in (.98, .885, .79): v, t, n = svarva(pr, V(0, 0, 0), 8); nat.append((v @ R2.T + s.fram(0, y, .007), t, n @ R2.T))
    s.add('skjortknapp', None, 0, 0, 0, 0, 0xcfc8ba, SLAT, .4, (BAL,), fast=laggihop(*nat))
