# G3_LOCK – hjälpare (ingen egen del): stora mjuka hårlockar som ligger platt mot skallen. Används av har_bakat, har_sidbena, har_svep, har_vag och har_knut
from form import *
def rikt(s, fi, th, ut=0.):
    """Punkt på skallen för hår som kammas framifrån och bakåt. fi = sidled (+ = figurens vänstra), th = 0 rakt fram, pi/2 hjässan, pi rakt bak"""
    c, r = s.f['kranie']; return V(*c) + V(math.sin(fi), math.cos(fi) * math.sin(th), math.cos(fi) * math.cos(th)) * (V(*r) + ut)
def kurva(P, n):
    P = np.asarray(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); u = np.linspace(0, len(P) - 1 - 1e-6, n); i = u.astype(int); f = (u - i)[:, None]
    return u, .5 * (2 * Q[i + 1] + (Q[i + 2] - Q[i]) * f + (2 * Q[i] - 5 * Q[i + 1] + 4 * Q[i + 2] - Q[i + 3]) * f ** 2 + (3 * Q[i + 1] - Q[i] - 3 * Q[i + 2] + Q[i + 3]) * f ** 3)
def lock(q, P, r, platt=.5, mitt=(0, .07, -.03), n=14):
    """q = punkter räknade från H. P = banans punkter (från H), r = halva bredden längs banan, platt = tjocklek/bredd"""
    u, C = kurva(P, n); R = np.interp(u, np.arange(len(r)), r); bd = np.full(len(q), 9.); U = q - V(*mitt); U /= np.maximum(np.linalg.norm(U, axis=1), 1e-6)[:, None]
    for j in range(n - 1):
        ab = C[j + 1] - C[j]; t = np.clip(((q - C[j]) @ ab) / (ab @ ab), 0, 1); w = q - C[j] - t[:, None] * ab; w = w + U * ((w * U).sum(1) * (1 / platt - 1))[:, None]
        bd = np.minimum(bd, np.linalg.norm(w, axis=1) - (R[j] + (R[j + 1] - R[j]) * t))
    return bd * max(platt, .62)
def lockar(q, L, k=.012, **a):
    """L = [(P, r) eller (P, r, platt)], blandas med smala tydliga fåror (k)"""
    d = None
    for l in L:
        e = lock(q, l[0], l[1], *(l[2:3] or [a.get('platt', .5)]), mitt=a.get('mitt', (0, .07, -.03)), n=a.get('n', 14)); d = e if d is None else smin(d, e, k)
    return d
def skal(s, q, tj, rem, bred=.13, lock=None, k=.024, lapp=.013, max_=.15, ora=1.):
    """Hår som växer ur huden: tunn kant (lapp) vid hårfästet, sedan rundat upp till full tjocklek tj efter bred. rem = avstånd innanför hårfästet.
    lock = färdig form för stora lockar, de hålls inom samma mjuka uppgång så att de aldrig hänger ut över pannan"""
    tj = np.maximum(tj, .026); u = np.clip(rem / bred, 0, 1); u = u * (2 - u); j = s.f['kake']; b = smin(s.kran(q + s.H), ell(q, j[0], j[1]), s.f.get('kakmjuk', .2)); d = b - (lapp + (tj - lapp) * u)
    if lock is not None: d = smin(d, smax(lock, b - (lapp + (max_ - lapp) * u), .02), k)
    d = smax(d, -rem, .008)
    if ora: o = V(*s.f['ora'][0]); d = smax(d, -ell(spegla(q), o + V(.05, -.03, .022), V(.12, .130, .088) * ora), .012)
    return d
def spetsar(q, n=4.5, fas=0.):
    """0 i lockspetsarna, upp mot 1 mellan dem. Ojämna mellanrum runt nacken"""
    a = np.arctan2(q[:, 0], -q[:, 2]); w = np.sin(a * n + fas + .9 * np.sin(a * 1.7 + 1.3 + fas)); m = np.sin(a * n * .5 + 2.1 * fas); return np.clip(np.sqrt(w * w + .05) * .62 + .22 * m + .12, 0, 1)
def faste(q, panna=.27, tinning=.10, nacke=-.23, rund=.55, mjukt=.10, sned=0., tand=.055, n=4.5, fas=0.):
    """Hårfästet: panna = höjd mitt fram, rund = hur mycket det svänger ner mot tinningarna, sned = lutning (+ = lägre på vänster sida), tinning = z där sidorna börjar,
    nacke = lockspetsarnas nederkant, tand = hur djupt nacken är uppdelad i lockspetsar"""
    x, y, z = q.T; kant = tinning + .07 * mjuk(.0, .24, y) - .24 * mjuk(-.03, -.20, y); r = smax(y - panna + rund * x * x + sned * x + .010 * np.sin(x * 21 + 1), kant - z, mjukt); bak = mjuk(.12, -.06, z)
    return smin(r, y - nacke - tand * bak * spetsar(q, n, fas), .012)
def faror(q, axel):
    """Som fara() i form.py men med rund botten och utan skarv eller stjärna vid axeln. Följer de fåror som figur.js ritar"""
    A = V(*axel); A /= np.linalg.norm(A); Z = V(0, 0, 1) - A * A[2]; Z /= np.linalg.norm(Z); X = np.cross(A, Z); q = q + V(0, 0, .02); a, b = q @ X, q @ Z; v = np.arctan2(a, -b)
    w = np.sin(v * 4 + 1.1 + .55 * np.sin(v * 2.3 + 1) + (q @ A) * .8); return (1 - w * w) ** 4 * mjuk(3.05, 2.65, np.abs(v)) * mjuk(.13, .32, np.hypot(a, b))
