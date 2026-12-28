# ARMAR – ärmar, manschetter och händer. Alltid med.
# FIG: armar = {v, h: (axel, armbåge, handled, handens riktning, handflatans riktning, grepp)}, armtj, hand (storlek), mudd = 'mudd' eller 'rak', manschett
# grepp: lugn, oppen, grepp (knuten), mugg, peka, tumme (tummen upp), haller (håller i en kant, t.ex. västen)
from form import *
FING = dict(oppen=[(.04, .10, .16)] * 4, lugn=[(.42, .85, 1.25), (.38, .80, 1.2), (.40, .82, 1.2), (.48, .92, 1.3)], grepp=[(1.35, 2.95, 4.1)] * 4, mugg=[(.50, 1.35, 2.15)] * 4,
            peka=[(.04, .08, .12)] + [(1.35, 2.95, 4.1)] * 3, tumme=[(1.35, 2.95, 4.1)] * 4, haller=[(.70, 2.15, 3.5)] * 4)
TUM = dict(oppen=[(.045, .03, .0), (.100, .075, .012), (.128, .125, .02)], lugn=[(.045, .03, .012), (.078, .082, .035), (.080, .130, .052)], grepp=[(.05, .04, .025), (.074, .092, .062), (.030, .108, .098)], mugg=[(.05, .035, .02), (.088, .075, .05), (.085, .110, .095)],
           peka=[(.05, .04, .025), (.074, .092, .062), (.030, .108, .098)], tumme=[(.05, .05, .02), (.085, .095, .02), (.10, .155, .01)], haller=[(.05, .035, .005), (.092, .078, .004), (.108, .132, .012)])
def handform(vrist, dirr, inat, sida, typ, s=1.):
    """Hand med flata, fyra mjuka fingrar och tumme. dirr = åt vilket håll fingrarna pekar, inat = vart handflatan vetter"""
    Y = V(*dirr); Y /= np.linalg.norm(Y); Z = V(*inat); Z = Z - Y * (Z @ Y); Z /= np.linalg.norm(Z); X = np.cross(Y, Z); R = np.stack([X * -sida, Y, Z], 1)
    X0 = (.057, .019, -.019, -.055); LEN = (.92, 1., .96, .80); SPR = (.13, .04, -.05, -.16)
    def f(p):
        q = lokalt(p, vrist, R) / s; d = ihop(.035, ell(q, (0, .068, 0), (.080, .076, .040)), kap(q, (0, -.03, 0), (0, .04, 0), .042, .048)); fi = None
        for i, v in enumerate(FING[typ]):
            rak = v[0] < .2; k = LEN[i]; b = V(X0[i], .112 - abs(X0[i]) * .25, .002); P = [b]
            for a, l in zip(v, (.050, .044, .036)): P.append(P[-1] + l * k * V(SPR[i] * (1 if rak else .15), math.cos(a), math.sin(a)))
            g = led(q, P, [.0245, .0238, .0228, .0212], .008); fi = g if fi is None else smin(fi, g, .004)
        d = smin(d, fi, .014); return smin(d, led(q, TUM[typ], [.032, .0285, .0245], .010), .016) * s
    return f
def fingrar(vrist, dirr, inat, sida, typ, s, hand, ny):
    """Två leder i handen så att fingrarna kan böjas i vila: alla fyra (oppen), pekfingret (peka) eller tummen (tumme).
    hand = handens led, ny = numret på den första nya leden. Ger (vikter, [ledernas lägen], [vridningarna till vila])"""
    from bygg import qmellan
    Y = V(*dirr); Y /= np.linalg.norm(Y); Z = V(*inat); Z = Z - Y * (Z @ Y); Z /= np.linalg.norm(Z); X = np.cross(Y, Z); R = np.stack([X * -sida, Y, Z], 1); X0 = (.057, .019, -.019, -.055); LEN = (.92, 1., .96, .80); SPR = (.13, .04, -.05, -.16)
    def finger(q, i):
        v = FING[typ][i]; b = V(X0[i], .112 - abs(X0[i]) * .25, .002); P = [b]
        for w, l in zip(v, (.050, .044, .036)): P.append(P[-1] + l * LEN[i] * V(SPR[i] * (1 if v[0] < .2 else .15), math.cos(w), math.sin(w)))
        return led(q, P, [.0245, .0238, .0228, .0212], .004)
    tum = lambda q: led(q, TUM[typ], [.032, .0285, .0245], .004)
    if typ == 'tumme': T = [V(*q) for q in TUM[typ]]; G = [V(*q) for q in TUM['grepp']]; d1, d2 = T[1] - T[0], T[2] - T[1]; p1, p2 = T[0], T[1]; g1, g2 = G[1] - G[0], G[2] - G[1]; mina, andra = [tum], [lambda q, i=i: finger(q, i) for i in range(4)]
    else:
        fl = (.50, .62) if typ == 'oppen' else (1.25, 1.50); d1 = d2 = V(0, 1, 0); p1, p2 = V(0 if typ == 'oppen' else .057, .106, .002), V(0 if typ == 'oppen' else .063, .160, .004); g1, g2 = V(0, math.cos(fl[0]), math.sin(fl[0])), V(0, math.cos(sum(fl)), math.sin(sum(fl)))
        n = 4 if typ == 'oppen' else 1; mina = [lambda q, i=i: finger(q, i) for i in range(n)]; andra = [tum] + [lambda q, i=i: finger(q, i) for i in range(n, 4)]
    e1, e2 = d1 / np.linalg.norm(d1), d2 / np.linalg.norm(d2); q1 = qmellan(R @ d1, R @ g1)
    from bygg import qrot, qvand
    q2 = qmellan(R @ d2, qrot(qvand(q1), R @ g2))
    def vikt(p):
        q = lokalt(p, vrist, R) / s; m = mjuk(-.007, .007, np.min([a(q) for a in andra], 0) - np.min([a(q) for a in mina], 0)); w1 = m * mjuk(-.014, .016, (q - p1) @ e1); w2 = m * mjuk(-.014, .014, (q - p2) @ e2); ut = w2 > .001
        return np.where(ut, ny, hand), np.where(ut, ny + 1, ny), np.where(ut, w2, w1)
    return vikt, [V(*vrist) + R @ p1 * s, V(*vrist) + R @ p2 * s], [q1, q2]
def bygg(s, f):
    PL = s.plagg; r = f['armtj']; man = 'manschett' in f; farg = PL.get('arm', PL.get('troja', PL.get('kavaj'))); BB = lambda *P, r=.2: (np.min(P, 0) - r, np.max(P, 0) + r)
    for sida, k in ((1, 'v'), (-1, 'h')):
        S, E, W, L = s.arm[k]; _, _, _, hd, hn, typ = f['armar'][k]; o, u, h = (VO, VU, VH) if sida > 0 else (HO, HU, HH); ax = L + (E - S) / np.linalg.norm(E - S); ax /= np.linalg.norm(ax)
        vikt = lambda p, E=E, ax=ax, o=o, u=u: (np.full(len(p), o), np.full(len(p), u), mjuk(-.055, .055, (p - E) @ ax))
        def arm(p, S=S, E=E, W=W, L=L):
            d = led(p, [S, E, W + L * .02], r, .05)
            if f.get('mudd', 'mudd') == 'mudd': d = ihop(.012, d, kap(p, W - L * .05, W, r[2] + .011, r[2] + .009))
            return smax(d, (p - W) @ L - .004, .016)
        s.add('arm' + k, arm, *BB(S, E, W, r=.17), .0105, f.get('armtri', 330), farg, SLAT, .85, vikt)
        if man: s.add('mans' + k, lambda p, W=W, L=L: smax(kap(p, W - L * .03, W + L * .05, r[2] - .010, r[2] - .010), (p - W) @ L - .030, .012), *BB(W, r=.12), .007, 90, PL.get('skjorta', PL.get('blus')), SLAT, .6, (u,), ('arm' + k,))
        vr = W + L * (.045 if man else .02); bh = (h,)
        if s.vilar.get(k) and typ in ('oppen', 'peka', 'tumme'): ny = 11 + 2 * len(s.fing); bh, lg, qs = fingrar(vr, hd, hn, sida, typ, f.get('hand', 1.), h, ny); s.fing[k] = dict(led=ny, lagen=lg, q=[[round(float(x), 5) for x in q] for q in qs])
        s.add('hand' + k, handform(vr, hd, hn, sida, typ, f.get('hand', 1.)), *BB(W + V(*hd) / np.linalg.norm(hd) * .11, r=.2), .0055, f.get('handtri', 555), f.get('handske', f['hud']), HAND, .55, bh, ('arm' + k, 'mugg'))
