# PÄRLOR – halsband som ligger mot blusen. FIG: parlor = dict(farg, r, y = lägsta punkten, b = bredd)
from form import *
def bygg(s, f):
    g = {**dict(farg=0xfff6ec, r=.021, y=1.085, b=.115, n=13), **f.get('parlor', {})}; n = g['n']; a = np.linspace(-1.35, 1.35, n); P = []
    for t in a: x = math.sin(t) / math.sin(1.35) * g['b']; y = g['y'] + (1 - math.cos(t)) * .175; P.append(s.fram(x, y, .012 + g['r']))
    k = np.linspace(-math.pi / 2, math.pi / 2, 5); v = [svarva([(max(math.cos(t), 0) * g['r'], math.sin(t) * g['r']) for t in k], c, 6) for c in P]
    s.add('parlor', None, 0, 0, 0, 0, g['farg'], SLAT, .22, (BAL,), fast=laggihop(*v))
