# ÖRHÄNGEN – stora ringar i örsnibben. FIG: orhangen = dict(farg, r = ringens storlek, x, y, z från H)
from form import *
def bygg(s, f):
    o = V(*f['ora'][0]); r0 = V(*f['ora'][1]); g = {**dict(farg=0xf0c050, r=.078, tj=.0165), **f['orhangen']}; c = s.H + V(g.get('x', o[0] + .035), g.get('y', o[1] - r0[1] - g['r'] + .015), g.get('z', o[2] + .03)); a = np.arange(20) / 20 * 2 * math.pi; R = vrid(0, .45); P = np.stack([np.cos(a) * g['r'], np.sin(a) * g['r'], 0 * a], 1) @ R.T + c; k = V(-1, 1, 1)
    s.add('orhangen', None, 0, 0, 0, 0, g['farg'], METALL, .2, (HUV,), fast=laggihop(slinga(P, g['tj'], 7, True, R @ V(0, 0, 1)), slinga(P * k, g['tj'], 7, True, (R @ V(0, 0, 1)) * k)))
