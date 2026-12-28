# HÅR: SIDBENA – kammat åt sidan från en bena på figurens vänstra sida, med våg över pannan. FIG: har, har2, bena (axel för fårorna, peka mot benan), sidbena = dict(topp, vag, panna, sido)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(topp=.085, vag=.075, panna=.235, sido=.040, x=.175), **f.get('sidbena', {})}; ry = V(*f['ora'][0]); bx = a['x']
    def har(p):
        q = p - H; x, y, z = q.T; ax = np.abs(x); m = spegla(q)
        kant = .13 + .10 * mjuk(-.02, .20, y) - .13 * mjuk(-.03, -.13, y); hor = a['panna'] + .13 * np.exp(-((x - bx) / .055) ** 2) - .9 * np.maximum(ax - .16, 0) ** 1.6
        rem = smax(y - hor, kant - z, .06)                       # > 0 där håret växer
        vol = a['sido'] + (a['topp'] - a['sido']) * mjuk(.10, .36, y); vol = vol + a['vag'] * np.exp(-((x + .10) / .20) ** 2) * mjuk(.02, .30, z) * mjuk(.10, .32, y) + .030 * mjuk(-.05, -.30, x) * mjuk(.0, .22, y)
        nack = mjuk(-.10, -.26, y); vol = vol * (1 - .75 * nack)
        vol = vol * np.sqrt(np.clip(1 - (1 - np.clip(rem / .14, 0, 1)) ** 2, 0, 1)); d = s.kran(p) - vol; d = d + .022 * np.exp(-((x - bx - .02) / .016) ** 2) * mjuk(-.16, .05, z) * mjuk(.2, .3, y)      # benan
        d = d + .017 * fara(q, '', f['bena']) * mjuk(.0, .12, np.abs(x - bx) + np.maximum(.1 - z, 0) * .4)
        d = smax(d, -rem, .055); d = smax(d, -(y + .27 + .03 * fara(q, 'tand', f['bena'])), .05); return smax(d, -ell(m, ry + V(.04, -.01, .02), (.12, .118, .088)), .025)
    s.add('har', har, H + (-.60, -.38, -.62), H + (.60, .68, .64), .0115, f.get('hartri', 1500), f['har'], HAR, .55, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: lockton(har, p, .024))
    # svepta slingor från benan, över pannan och ner mot tinningen
    SL = [([(.42, 1.12), (.10, .86), (-.42, .66), (-.92, .50), (-1.28, .30)], (.030, .075, .088, .070, .006)), ([(.38, 1.25), (-.20, 1.08), (-.85, .84), (-1.32, .58), (-1.55, .30)], (.030, .075, .090, .072, .006)), ([(.62, 1.02), (.92, .74), (1.16, .46), (1.34, .20)], (.026, .062, .058, .006))]
    def pk(az, el, ut=.004):      # punkt på hårets yta sett från H
        D = V(math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el)); t = np.linspace(.8, .2, 500); i = np.argmax(har(H + D * t[:, None]) < 0); return H + D * (t[i] + ut)
    nat = [slingor([pk(*q, -.022 if i == 0 else .004) for i, q in enumerate(P)], b, .026, n=7, m=12) for P, b in SL]; v, t, n = laggihop(*nat); s.add('slingor', None, 0, 0, 0, 0, f['har'], HAR, .5, (HUV,), farg2=f['har2'], fast=(v, t, n))
