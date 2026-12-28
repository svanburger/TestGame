# KAVAJ, ÖPPEN – oknäppt eller knäppt med valfri öppning och slag. Under den syns skjorta, väst eller bar hals.
# FIG: plagg.kavaj, slag, skjorta, knapp (färg). oppen = dict(fall = nederkant, gap = halva öppningen vid knappen, stang = knappens höjd, slag = 'hack'|'spets'|'sjal', knappar = antal, rund = hur mycket framkanten svänger ut nertill)
from form import *
SLAG = dict(hack=[(.205, 1.055), (.165, 1.085), (.205, 1.125), (.185, 1.215)], spets=[(.198, 1.040), (.245, 1.118), (.168, 1.112), (.190, 1.170), (.180, 1.215)], sjal=[(.175, 1.00), (.205, 1.08), (.205, 1.16), (.180, 1.225)])
def bygg(s, f):
    PL = s.plagg; ben = (BAL,); a = {**dict(fall=.575, gap=.075, stang=.80, slag='hack', knappar=0, rund=.5), **f.get('oppen', {})}; g, st = a['gap'], a['stang']; lut = (.172 - g) / (1.235 - st)
    opp = lambda x, y: x - g - lut * np.maximum(y - st, 0) - a['rund'] * np.maximum(st - .08 - y, 0) ** 1.3
    vr = f.get('kostymvast', {}).get('ring', 1.) if 'kostymvast' in f['delar'] else None
    def blus(p):
        d = smax(s.bal(p) - .004, .68 - p[:, 1], .02); d = smax(d, np.minimum(opp(np.abs(p[:, 0]), p[:, 1]) - .04, ell(p, (0, 1.37, .02), (.175, .20, .20)) - .035), .01); d = smax(d, -.06 - p[:, 2], .01)   # slutar jämnt en bit in under kavajen
        return d if vr is None else smax(d, np.abs(p[:, 0]) - .62 * (p[:, 1] - vr) - .035, .01)   # bara det som syns ovanför västen
    s.add('blus', blus, (-.4037, .6213, -.1129), (.4, 1.36, .55), .012, 300, PL['skjorta'], SLAT, .6, ben)
    def kavaj(p):
        q = spegla(p); x, y, z = q.T; d = s.bal(p) - .032; d = smax(d, -np.where(p[:, 2] > 0, opp(x, y), .3), .022); d = smax(d, a['fall'] - y, .03); return smax(d, -ell(p, (0, 1.37, .02), (.175, .20, .20)), .03)
    s.add('kavaj', kavaj, (-.62, .45, -.52), (.62, 1.34, .58), .0115, 900, PL['kavaj'], FICKA, .72, ben, ('blus', 'slag', 'krage'))
    b = .085; P = [(g - .002, st + .005), (g + b, st + .085)] + SLAG[a['slag']] + [(.125, 1.235)]
    def slag(p): q = spegla(p); k = poly(q, P); d = smax(np.abs(s.bal(p) - .046) - .012, k - .004, .012); return smax(d, .02 - q[:, 2], .02)
    s.add('slag', slag, (-.32, st - .08, .0), (.32, 1.3, .58), .0075, 420, PL.get('slag', PL['kavaj']), SLAT, .7, ben, ('kavaj', 'blus'))
    s.add('krage', lambda p: smax(smin(ringr(p, (0, 1.262, -.02), .150, .036, vrid(math.pi / 2 + .30)), ringr(p, (0, 1.205, -.035), .160, .040, vrid(math.pi / 2 + .30)), .02), p[:, 2] - a.get('krage', .085), .03), (-.3, 1.04, -.35), (.3, 1.4, .2), .008, 240, PL.get('slag', PL['kavaj']), SLAT, .72, ben, ('kavaj', 'hud'))
    if a['knappar']:
        pr = [(.0285, -.012), (.0285, .001), (.022, .010), (.010, .013), (.0, .0135)]; nat = []
        for i in range(a['knappar']): c = s.fram(g + .024, st - .035 - .10 * i, .038); v, t, n = svarva(pr, V(0, 0, 0), 12); R = vrid(math.pi / 2 - .1); nat.append((v @ R.T + c, t, n @ R.T))
        s.add('knapp', None, 0, 0, 0, 0, PL.get('knapp', 0xe8bd5a), SLAT if 'knapp' in PL else METALL, .25, ben, fast=laggihop(*nat))
