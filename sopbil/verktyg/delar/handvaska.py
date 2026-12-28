# HANDVÄSKA – liten stadig väska som hänger i handen. FIG: vaska = dict(mitt = där handtaget hålls, sida 1/-1, vrid, farg, spanne)
from form import *
def bygg(s, f):
    g = {**dict(sida=1, vrid=0., farg=0x4a2f63, spanne=0xe8bd5a, skala=1.), **f['vaska']}; c = V(*g['mitt']); R = vrid(0, g['vrid']); ben = (VH if g['sida'] > 0 else HH,); k = g['skala']
    def lok(p): return lokalt(p, c, R) / k
    def vaska(p):
        q = lok(p); x, y, z = q.T; b = .150 - .16 * (y + .22); d = smax(smax(np.abs(x) - b, np.abs(z) - .058 + .25 * np.maximum(y + .22, 0), .05), np.abs(y + .225) - .105, .035); fl = smax(d - .010, smax(-.232 + .9 * x * x - y, -.03 - z, .01), .012); return smin(d, fl, .004) * k
    s.add('vaska', vaska, c - .36 * k, c + (.36 * k, .02, .36 * k), .0085 * k, f.get('vasktri', 420), g['farg'], SLAT, .32, ben)
    a = np.linspace(0, math.pi, 11); h = np.stack([np.cos(a) * .078, -.128 + np.sin(a) ** .8 * .128, 0 * a], 1); s.add('handtag', None, 0, 0, 0, 0, g['farg'], SLAT, .35, ben, fast=slinga(h * k @ R.T + c, .0135 * k, 6, upp=(0, 0, 1)))
    v, t, n = svarva([(.030, -.012), (.030, .003), (.022, .011), (.0, .0135)], V(0, 0, 0), 12); Q = vrid(math.pi / 2); s.add('spanne', None, 0, 0, 0, 0, g['spanne'], METALL, .22, ben, fast=(((v @ Q.T) + V(0, -.222, .066)) * k @ R.T + c, t, n @ Q.T @ R.T))
