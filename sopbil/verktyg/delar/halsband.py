# HALSBAND – stora runda pärlor i en båge över blusen. FIG: halsband = dict(farg, farg2, r, n)
from form import *
def bygg(s, f):
    g = {**dict(farg=0xffc93f, r=.027, n=9), **f['halsband']}; nat = []; r = g['r']; pr = [(math.sin(a) * r, math.cos(a) * r) for a in np.linspace(math.pi, 0, 6)]
    for a in np.linspace(-1.15, 1.15, g['n']): nat.append(svarva(pr, s.fram(math.sin(a) * .125, 1.235 - math.cos(a) * .105, r * .9), 8))
    s.add('halsband', None, 0, 0, 0, 0, g['farg'], SLAT, .25, (BAL,), fast=laggihop(*nat))
