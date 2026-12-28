# ÖRHÄNGEN – droppe eller pärla under örat. FIG: orhange = dict(farg, r, langd, metall)
from form import *
def bygg(s, f):
    g = {**dict(farg=0xe8bd5a, r=.022, langd=1.5, metall=1, ner=.0), **f['orhange']}; o, m = f['ora'][0], f['ora'][1]; r, l = g['r'], g['r'] * g['langd']; c = s.H + V(o[0] + .012, o[1] - m[1] - l * .7 - g['ner'], o[2] + .028); a = np.linspace(-math.pi / 2, math.pi / 2, 7)
    v = [svarva([(max(math.cos(t), 0) * r * (1 - .25 * math.sin(t)), math.sin(t) * l) for t in a], c * V(k, 1, 1), 9) for k in (1, -1)]; s.add('orhangen', None, 0, 0, 0, 0, g['farg'], METALL if g['metall'] else SLAT, .2, (HUV,), fast=laggihop(*v))
