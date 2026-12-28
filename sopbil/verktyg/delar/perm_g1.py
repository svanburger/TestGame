# HÅR: PERMANENT – stora mjuka rullade lockar som ligger omlott. Allt är EN sammanhängande form, så det finns inga glipor. FIG: har, har2,
# perm = dict(tat = avstånd mellan lockarna, R = rullens radie, r = lockens tjocklek, vol, topp, sido, panna, tinning (z), nacke, k = mjukhet mellan lockarna, fram = [(az, el, storlek, åt vilket håll)] lockarna längs pannan)
from form import *
from delar.mjukt_g1 import mjukt
def bygg(s, f):
    H = s.H; a = {**dict(tat=.345, fyll=1.05, kant=.27, ramp=.12, djup=.035, R=.084, r=.080, varv=1.05, vol=.050, topp=.06, sido=.035, panna=.250, tinning=.085, nacke=-.22, k=.016, fro=4, fram=[], blank=.75, start=1.25, slut=.25, spets=.62, kast=.5, tjock=.90, ton=.7, lyft=.030, e=.018, h=.0105), **f.get('perm', {})}
    rng = np.random.default_rng(a['fro']); c0, r0 = H + V(*f['kranie'][0]), V(*f['kranie'][1]); rikt = lambda az, el: V(math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el))
    rem = lambda q: smax(q[:, 1] - a['panna'] + .20 * q[:, 0] ** 2, a['tinning'] + .25 * np.maximum(q[:, 1], 0) - q[:, 2], .08); vol = lambda n: a['vol'] + a['topp'] * np.maximum(0, n[:, 1]) ** 1.5 + a['sido'] * np.abs(n[:, 0]) * (1 - np.abs(n[:, 1]))
    L = [(rikt(az, el), st, h) for az, el, st, h in a['fram']]; i = np.arange(900) + .5; el = np.arcsin(1 - i / 900 * 1.62); az = i * 2.399963; K = np.stack([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)], 1)
    q = c0 - H + K * r0; K = K[(rem(q) > .06) & (q[:, 1] > a['nacke'] + .03)]
    while True:  # lägg nästa locka där det är glesast, tills hela håret är täckt
        d = np.min([np.linalg.norm(K - k[0], axis=1) for k in L], axis=0); m = d.argmax()
        if d[m] < a['tat']: break
        L.append((K[m], rng.uniform(.94, 1.14), rng.choice([-1, 1])))
    SEG = []
    for n, st, hall in L:
        x = np.cross(V(0, 1, .02), n); x /= np.linalg.norm(x); y = np.cross(n, x); t = np.linspace(0, 1, 9); w = math.pi * .5 + hall * (t * a['varv'] * 2 * math.pi + rng.uniform(-1, 1) * a['kast']); R = a['R'] * st * (a['start'] + (a['slut'] - a['start']) * t)
        bas = float(r0[0] + vol(n[None])[0]); P = c0 + n * bas + (x[None] * np.cos(w)[:, None] + y[None] * np.sin(w)[:, None]) * R[:, None] + n * (a['lyft'] * st * t - R ** 2 / .9)[:, None]; SEG.append((c0 + n * (bas - a['djup']), a['R'] * st * a['fyll'], P, a['r'] * st * np.interp(t, [0, .25, .7, 1], [.45, .92, a['tjock'], a['spets']])))
    def har(p):
        q = p - H; n = (p - c0) / np.linalg.norm(p - c0, axis=1)[:, None]; r = rem(q); d = smax(smax(s.kran(p) - .010 - vol(n) * mjuk(-.03, a['ramp'], r), -r, .02), a['nacke'] - q[:, 1], .05)
        for c, fyll, P, rr in SEG:
            i = ((p - c) ** 2).sum(1) < .26 ** 2
            if i.any(): d[i] = smin(np.minimum(d[i], np.linalg.norm(p[i] - c, axis=1) - fyll), led(p[i], P, rr, .010), a['k'])   # en boll i mitten så att det aldrig blir hål
        return d
    mjukt(s, 'har', har, c0 - r0 - a['kant'], c0 + r0 + a['kant'], a['h'], f.get('hartri', 2300), f['har'], SLAT, a['blank'], (HUV,), ('hud',), e=a['e'], farg2=f['har2'], ton=lambda p: lockton(har, p, .026) * a['ton'])
