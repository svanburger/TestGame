# PLATTA – pärm eller skrivplatta som hålls mot kroppen. FIG: platta = dict(mitt, vrid = (rx, ry, rz), b = (halva bredden, höjden, tjockleken), farg, papper, sida, klamma, bal=1 om den ska följa bålen)
from form import *
def bygg(s, f):
    g = {**dict(vrid=(0, 0, 0), b=(.12, .16, .02), farg=0x2f7f78, papper=0xfbf7ec, sida=1, klamma=None, etikett=None), **f['platta']}; c = V(*g['mitt']); R = vrid(*g['vrid']); B = V(*g['b']); ben = (VH if g['sida'] > 0 else HH,); r = float(np.linalg.norm(B)) + .03
    def lad(m, b, k=.010):   # rundad låda som färdigt nät: två varv runt kanten
        n = 4; a = [(sx, sy, w) for sx, sy, w0 in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)) for w in (w0 * math.pi / 2 + j * math.pi / 2 / (n - 1) for j in range(n))]; ko = min(.03, b[0] * .6, b[1] * .6); v, N, t = [], [], []; M = len(a)
        for z, inn, nz in ((-1, 1, -1.), (-1, 0, -.3), (1, 0, .3), (1, 1, 1.)):
            for sx, sy, w in a: e = V(math.cos(w), math.sin(w), 0); v.append(V(sx * (b[0] - ko), sy * (b[1] - ko), 0) + e * (ko - inn * k * .6) + V(0, 0, z * (b[2] - (0 if inn else k * .5)))); q = e * (0 if inn else 1) + V(0, 0, nz); N.append(q / np.linalg.norm(q))
        for i in range(3):
            for j in range(M): q = [i * M + j, i * M + (j + 1) % M, (i + 1) * M + (j + 1) % M, (i + 1) * M + j]; t += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
        for i, z in ((0, -1), (3, 1)): v.append(V(0, 0, z * b[2])); N.append(V(0, 0, z)); t += [[len(v) - 1, i * M + j, i * M + (j + 1) % M] for j in range(M)]
        return ratt(np.array(v) @ R.T @ np.eye(3) + c + R @ V(*m), np.array(t), np.array(N) @ R.T)
    s.add('platta', lambda p: lada(p, c, B, .012, R), c - r, c + r, .01, 0, g['farg'], SLAT, .35, ben, fast=laggihop(lad((0, 0, B[2] * .75), (B[0], B[1], B[2] * .25)), lad((0, 0, -B[2] * .75), (B[0], B[1], B[2] * .25)), *([lad((B[0] - .012, 0, 0), (.012, B[1], B[2]))] if B[2] > .015 else [])))
    s.add('papper', None, 0, 0, 0, 0, g['papper'], SLAT, .7, ben, fast=lad((-.004, -.004 if g['klamma'] is None else -.015, 0 if g['klamma'] is None else B[2]), (B[0] - .016, B[1] - (.012 if g['klamma'] is None else .028), B[2] * .55 if g['klamma'] is None else .004)))
    if g['klamma'] is not None: s.add('klamma', None, 0, 0, 0, 0, g['klamma'], METALL, .25, ben, fast=lad((0, B[1] - .006, B[2] + .008), (.052, .022, .014)))
    if g['etikett'] is not None: s.add('etikett', None, 0, 0, 0, 0, g['etikett'], SLAT, .7, ben, fast=lad((0, B[1] * .38, B[2] + .001), (B[0] * .55, B[1] * .20, .004)))
