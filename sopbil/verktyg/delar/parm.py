# PÄRM – pärm med papper och etikett, hålls mot bröstet. FIG: parm = dict(mitt, vrid = (rx, ry, rz), matt = halva måtten, farg, etikett, sida 1 vänster / -1 höger)
from form import *
def block(c, b, R, fas=.007):
    """Låda med fasade kanter och mjuka normaler: 44 trianglar"""
    b = V(*b); v, n, t, ix = [], [], [], {}
    for a in range(3):
        for s in (-1, 1):
            for i in (-1, 1):
                for j in (-1, 1): q = V(0, 0, 0); q[a] = s * b[a]; q[(a + 1) % 3] = i * (b[(a + 1) % 3] - fas); q[(a + 2) % 3] = j * (b[(a + 2) % 3] - fas); k = [0, 0, 0]; k[a], k[(a + 1) % 3], k[(a + 2) % 3] = s, i, j; ix[(a, *k)] = len(v); v.append(q); N = V(0, 0, 0); N[a] = s; n.append(N)
            f = [ix[(a, *[(s if m == a else i if m == (a + 1) % 3 else j) for m in range(3)])] for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; t += [[f[0], f[1], f[2]], [f[0], f[2], f[3]]]
    for a in range(3):
        d, e = (a + 1) % 3, (a + 2) % 3
        for i in (-1, 1):
            for j in (-1, 1):
                k = lambda s: tuple({a: s, d: i, e: j}[m] for m in range(3)); f = [ix[(d, *k(-1))], ix[(d, *k(1))], ix[(e, *k(1))], ix[(e, *k(-1))]]; t += [[f[0], f[1], f[2]], [f[0], f[2], f[3]]]
    t += [[ix[(m, x, y, z)] for m in range(3)] for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
    return ratt(np.array(v) @ R.T + c, np.array(t), np.array(n) @ R.T)
def bygg(s, f):
    g = f['parm']; c = V(*g['mitt']); R = vrid(*g['vrid']); b = V(*g.get('matt', (.155, .195, .042))); ben = (VH if g['sida'] > 0 else HH,); r = np.linalg.norm(b) + .05; L = lambda x, y, z: c + R @ V(x, y, z)
    s.add('parm', lambda p: lada(p, c, b, .01, R), c - r, c + r, .01, 0, g['farg'], SLAT, .45, ben, fast=laggihop(block(L(0, 0, b[2]), (b[0], b[1], .010), R), block(L(0, 0, -b[2]), (b[0], b[1], .010), R), block(L(b[0] - .008, 0, 0), (.010, b[1], b[2] + .008), R)))
    s.add('papper', None, 0, 0, 0, 0, 0xfdf8ea, SLAT, .8, ben, fast=block(L(-.004, 0, 0), (b[0] - .012, b[1] - .014, b[2] - .008), R)); s.add('etikett', None, 0, 0, 0, 0, g.get('etikett', 0xfdf8ea), SLAT, .7, ben, fast=block(L(0, .075, b[2] + .010), (b[0] * .66, .055, .004), R, .003))
