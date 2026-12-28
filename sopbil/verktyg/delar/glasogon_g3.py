# GLASÖGON G3 – som glasogon.py men skalmarna håller sig utanför glasen på smala ansikten. bågar runt de ritade ögonen, följer ansiktet och går till öronen. FIG: glasogon = dict(farg, form = 'runda' eller 'fyrkantiga', r = (bredd, höjd), tj, y)
from form import *
def bygg(s, f):
    o = f['ansikte']['ogon']; g = {**dict(form='runda', r=(o['rx'] + .036, o['ry'] + .022), tj=.0125, y=0.), **f['glasogon']}; H = s.H; bx, by = g['r']; n = 4.2 if g['form'] == 'fyrkantiga' else 2.; cy = o['y'] + g['y']; bx = min(bx, o['x'] - .022); nat = []; a = np.arange(26) / 26 * 2 * math.pi
    ex = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** (2 / n) * bx; ey = np.sign(np.sin(a)) * np.abs(np.sin(a)) ** (2 / n) * by
    # prova olika vinklar på glaset och ta den som får sitta närmast ansiktet
    C = s.yta(o['x'], cy); flip = V(-1, 1, 1); bast = None
    for az in np.linspace(.12, .62, 11):
        for lut in (-.10, 0, .10, .20):
            X = V(math.cos(az), 0, -math.sin(az)); fr = V(math.sin(az) * math.cos(lut), math.sin(lut), math.cos(az) * math.cos(lut)); Y = np.cross(fr, X); R0 = C + ex[:, None] * X + ey[:, None] * Y; d = -.03
            while (s.hud(R0 + fr * d) < g['tj'] + .002).any() and d < .2: d += .004     # hela bågen precis utanför huden
            if bast is None or d + .02 * abs(lut) < bast[0]: bast = (d + .02 * abs(lut), R0 + fr * d, fr)
    _, R, fr = bast; nat += [slinga(R, g['tj'], 6, True, fr), slinga(R * flip, g['tj'], 6, True, fr * flip)]
    i = np.argmin(R[:, 0] + np.abs(R[:, 1] - H[1] - cy - .02) * .4); A = R[i]; m = V(0, A[1] + .022, A[2] + .012); m[2] = max(m[2], s.yta(0, cy + .03)[2] + g['tj'] + .004); nat.append(slinga([A, A * V(.55, 1, 1) + V(0, .016, .008), m, A * V(-.55, 1, 1) + V(0, .016, .008), A * flip], g['tj'] * .9, 6))
    # skalmen: från bågens ytterkant längs tinningen, över örat och krökt ner bakom det
    j = np.argmax(R[:, 0] - np.abs(R[:, 1] - H[1] - cy - .02) * .3); B = R[j]; O, m = V(*f['ora'][0]), V(*f['ora'][1]); ju = f['kake']; t0 = np.linspace(.15, .75, 300)
    def sida(z, y, ut):   # punkt på huvudets sida (utan öra) vid z, y
        P = np.stack([t0, np.full(300, H[1] + y), np.full(300, z)], 1); d = smin(s.kran(P), ell(P, H + ju[0], ju[1]), f.get('kakmjuk', .2)); return V(t0[min(np.where(d < 0)[0].max(initial=0) + 1, 299)] + ut, H[1] + y, z)
    yt = O[1] + m[1] * .80; zf, zb = O[2] + m[2] * .55, O[2] - m[2] * .95; T = [B]
    for t in (.14, .28, .42, .57, .72, .86, 1.): z = B[2] + (zf - B[2]) * t; y = (B[1] - H[1]) * (1 - t) + yt * t; q = sida(z, y, g['tj'] * 1.15); T.append(V(max(q[0], B[0] + .004), q[1], z))
    T += [sida((zf + zb) / 2, yt + .012, g['tj'] * 1.15), sida(zb, yt - .030, g['tj'] * 1.), sida(zb - .012, O[1] - m[1] * .15, g['tj'] * .5)]
    for k in (V(1, 1, 1), flip): nat.append(slinga([q * k for q in T], g['tj'] * .85, 5, upp=(1, 0, 0)))
    s.add('glasogon', None, 0, 0, 0, 0, g['farg'], SLAT, .22, (HUV,), fast=laggihop(*nat))
