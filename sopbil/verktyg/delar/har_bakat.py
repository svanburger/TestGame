# HÅR: BAKÅTSVEPT – tjockt hår som sveps upp från pannan och bakåt, korta sidor. FIG: har, har2, bena = (0, .5, .87) så att fårorna går bakåt, bakat = dict(topp, panna, sido, lyft)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(topp=.105, panna=.235, sido=.032, lyft=.075), **f.get('bakat', {})}; ry = V(*f['ora'][0])
    def har(p):
        q = p - H; x, y, z = q.T; ax = np.abs(x); m = spegla(q)
        kant = .12 + .13 * mjuk(-.02, .20, y) - .12 * mjuk(-.03, -.13, y); hor = a['panna'] + .035 * np.exp(-((ax - .17) / .06) ** 2) - 1.1 * np.maximum(ax - .19, 0) ** 1.4; rem = smax(y - hor, kant - z, .06)
        vol = a['sido'] + (a['topp'] - a['sido']) * mjuk(.10, .34, y) + a['lyft'] * mjuk(.44, .02, ax) * mjuk(-.02, .26, z) * mjuk(.12, .34, y); vol = vol * (1 - .7 * mjuk(-.10, -.26, y)) * np.sqrt(np.clip(1 - (1 - np.clip(rem / .14, 0, 1)) ** 2, 0, 1)); fri = mjuk(.03, .17, rem)
        # breda slingor bakåt: vågor tvärs över hjässan
        sl = np.abs(np.sin((x + .05 * np.sin(z * 6)) * 11.5 + .7)); d = s.kran(p) - vol + .016 * (1 - sl) ** 2 * fri * mjuk(.12, .30, y) + .010 * fri * fara(q, '', f['bena']) * mjuk(.28, .1, y) * mjuk(-.35, -.1, z)
        d = smax(d, -rem, .055); d = smax(d, -(y + .275 + .10 * x * x), .05); return smax(d, -ell(m, ry + V(.04, -.01, .02), (.12, .118, .088)), .025)
    s.add('har', har, H + (-.60, -.38, -.62), H + (.60, .70, .64), .0115, f.get('hartri', 1500), f['har'], HAR, .5, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: .45 * lockton(har, p, .024))
    # svepta slingor från pannan och bakåt
    SL = [([(.02, .80), (.10, 1.06), (.60, 1.38), (2.7, 1.28), (2.95, .90)], (.020, .070, .088, .070, .006)), ([(-.42, .74), (-.74, .94), (-1.3, 1.06), (-2.05, .92), (-2.45, .58)], (.020, .066, .080, .062, .006)), ([(.50, .72), (.84, .90), (1.40, 1.0), (2.05, .86), (2.45, .52)], (.020, .064, .076, .058, .006))]

    def pk(az, el, ut=.004):      # punkt på hårets yta sett från H
        D = V(math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el)); t = np.linspace(.8, .2, 500); i = np.argmax(har(H + D * t[:, None]) < 0); return H + D * (t[i] + ut)
    nat = [slingor([pk(*q, -.030 if i == 0 else .002) for i, q in enumerate(P)], b, .026, n=7, m=12) for P, b in SL]; v, t, n = laggihop(*nat); s.add('slingor', None, 0, 0, 0, 0, f['har'], HAR, .5, (HUV,), farg2=f['har2'], fast=(v, t, n))
