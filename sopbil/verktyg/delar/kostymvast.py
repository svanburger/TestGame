# KOSTYMVÄST – med V-ringning, fyra knappar, två spetsar nertill och klockkedja. FIG: plagg.kostymvast, kostymvast = dict(ring = ringningens botten, kedja = 1), plagg.vastknapp
from form import *
def bygg(s, f):
    PL = s.plagg; a = {**dict(ring=1.0, kedja=1), **f.get('kostymvast', {})}; r = a['ring']
    def vast(p):
        q = spegla(p); x, y, z = q.T; d = s.bal(p) - .020; d = smax(d, np.where(z > 0, .62 * (y - r) - x, -.3), .012); d = smax(smax(d, x - .22, .01), y - 1.29, .01); return smax(smax(d, .655 - .9 * np.minimum(np.abs(x - .07), .1) + .06 - y, .015), -.02 - z, .02)
    s.add('kostymvast', vast, (-.2731, .5527, -.0563), (.27, 1.34, .58), .010, 420, PL['kostymvast'], SLAT, .75, (BAL,))
    pr = [(.0165, -.010), (.0165, .001), (.012, .007), (.0, .0085)]; R = vrid(math.pi / 2 - .1); nat = []
    for y in np.linspace(r - .055, .745, 4): v, t, n = svarva(pr, V(0, 0, 0), 9); nat.append((v @ R.T + s.fram(0, y, .023), t, n @ R.T))
    s.add('vastknapp', None, 0, 0, 0, 0, PL.get('vastknapp', 0xe8bd5a), METALL, .25, (BAL,), fast=laggihop(*nat))
    if a['kedja']:
        P = [s.fram(x, y, .031) for x, y in [(q, .80 + .062 * (1 - q / .08) ** 2) for q in np.linspace(0, .17, 9)]]; s.add('kedja', None, 0, 0, 0, 0, 0xe8bd5a, METALL, .22, (BAL,), fast=slinga(P, .0075, 5))
