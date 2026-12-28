# KAVAJ – med slag, krage, skjortbröst och två knappar. Passar alla, med byxor eller kjol.
# FIG: plagg.kavaj, slag, skjorta (eller blus), knapp. mudd='rak' och manschett=1 ger skjortmanschetter. Lägg till skjortkrage, slips, fluga, knytblus eller brosch som egna delar.
from form import *
def bygg(s, f):
    PL = s.plagg; ben = (BAL,); a = {**dict(fall=.575, djup=.84), **f.get('kavajmatt', {})}; dj = a['djup']; skj = PL.get('skjorta', PL.get('blus'))
    s.add('blus', lambda p: smax(s.bal(p) - .004, .70 - p[:, 1], .02), (-.4, .65, -.1), (.4, 1.34, .55), .012, 300, skj, SLAT, .6, ben, ('kavaj',)); opp = lambda x, y: x - .012 - .40 * np.maximum(y - dj, 0) - .5 * np.maximum(dj - .10 - y, 0) ** 1.2
    def kavaj(p):
        q = spegla(p); x, y, z = q.T; d = s.bal(p) - .030; d = smax(d, -np.where(p[:, 2] > 0, opp(x, y), .3), .02); d = smax(d, a['fall'] - y, .03); return smax(d, -ell(p, (0, 1.37, .02), (.175, .20, .20)), .03)
    s.add('kavaj', kavaj, (-.6, .5, -.5), (.6, 1.34, .55), .0115, 900, PL['kavaj'], FICKA, .72, ben, ('blus', 'slag', 'krage'))
    def slag(p):
        q = spegla(p); x, y, z = q.T; k = poly(q, [(.012, dj + .005), (.10, dj + .09), (.205, 1.055), (.165, 1.085), (.205, 1.125), (.185, 1.215), (.125, 1.235)]); d = smax(np.abs(s.bal(p) - .043) - .012, k - .004, .012); return smax(d, .02 - z, .02)
    s.add('slag', slag, (-.3, .74, .0), (.3, 1.3, .55), .0075, 420, PL.get('slag', PL['kavaj']), SLAT, .7, ben, ('kavaj', 'blus'))
    s.add('krage', lambda p: smax(ringr(p, (0, 1.262, -.02), .150, .036, vrid(math.pi / 2 + .30)), p[:, 2] - .085, .03), (-.3, 1.1, -.35), (.3, 1.4, .2), .008, 240, PL.get('slag', PL['kavaj']), SLAT, .72, ben, ('kavaj', 'hud'))
    kn = [s.fram(.033, y, .036) for y in (dj - .035, dj - .135)]; pr = [(.0265, -.012), (.0265, .001), (.021, .009), (.010, .012), (.0, .0125)]
    def knapp(c): v, t, n = svarva(pr, V(0, 0, 0), 10); R = vrid(math.pi / 2 - .1); return v @ R.T + c, t, n @ R.T
    s.add('knapp', None, 0, 0, 0, 0, PL.get('knapp', 0xe8bd5a), METALL if 'knapp' not in PL else SLAT, .25, ben, fast=laggihop(*map(knapp, kn)))
