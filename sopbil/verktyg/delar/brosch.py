# BROSCH – guldknapp på vänster slag. FIG: brosch = (x, y) om man vill flytta den
from form import *
def bygg(s, f):
    x, y = f.get('brosch', (.185, 1.0)); c = s.fram(x, y, .050); n = normal(s.bal, c[None])[0]; X = np.cross(V(0, 1, 0), n); X /= np.linalg.norm(X); R = np.stack([X, n, np.cross(X, n)], 1); v, t, m = svarva([(.034, -.014), (.034, .002), (.026, .011), (.012, .015), (.0, .0155)], V(0, 0, 0), 14)
    s.add('brosch', None, 0, 0, 0, 0, s.plagg.get('brosch', 0xe8bd5a), METALL, .22, (BAL,), fast=(v @ R.T + c, t, m @ R.T))
