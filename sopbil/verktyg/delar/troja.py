# TRÖJA – bålen som plagg. FIG: plagg.troja, krage = 'polo' | 'huva' | ingen (rund mudd). plagg.snore = färg på huvans snören
from form import *
def bygg(s, f):
    PL = s.plagg; ben = (BAL,); s.add('bal', s.bal, (-.6, .4, -.5), (.6, 1.34, .55), .014, 500, PL['troja'], SLAT, .85, ben, ('vast',)); k = f.get('krage')
    if k == 'huva':
        def huva(p):
            a = spegla(p); d, _ = bana(a, [(.0, 1.33, -.255), (.17, 1.32, -.19), (.235, 1.275, -.02), (.165, 1.20, .165), (.045, 1.125, .275)], (.085, .085, .066, .05, .035)); d = smin(d, ell(p, (0, 1.17, -.285), (.215, .20, .105)), .07); return smax(d, -ell(p, (0, 1.42, -.05), (.17, .17, .20)), .04)
        s.add('krage', huva, (-.42, .9, -.5), (.42, 1.5, .42), .0105, 700, PL['troja'], SLAT, .85, ben, ('bal', 'vast', 'hud'))
        P = [s.fram(x, y, .052) for x, y in ((.062, 1.125), (.075, 1.06), (.072, .985))]; a = slinga([*P], .0105, 5); b = slinga([P[2] + V(0, .006, 0), P[2] - V(0, .035, 0)], .0155, 6); m = lambda t: (t[0] * V(-1, 1, 1), t[1][:, ::-1], t[2] * V(-1, 1, 1))
        s.add('snore', None, 0, 0, 0, 0, PL.get('snore', 0xc9c4b8), SLAT, .7, ben, fast=laggihop(a, b, m(a), m(b)))
    else:
        R = vrid(math.pi / 2 + .12); form = (lambda p: smin(ringr(p, (0, 1.265, -.01), .155, .05, R), ringr(p, (0, 1.215, -.01), .175, .045, R), .012)) if k == 'polo' else (lambda p: ringr(p, (0, 1.225, -.005), .165, .036, R))
        s.add('krage', form, (-.3, 1.1, -.3), (.3, 1.4, .3), .009, 420 if k == 'polo' else 260, PL['troja'], SLAT, .85, ben, ('bal', 'hud'))
