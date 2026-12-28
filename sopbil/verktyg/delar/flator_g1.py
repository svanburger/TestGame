# HÅR: TVÅ FLÄTOR – slätt hår som dras ut mot två riktigt flätade flätor, med snodd och tofs. Sätt bena=(1, 0, 0) så att fårorna löper mot flätorna.
# FIG: har, har2, flator = dict(vol = hårets tjocklek, panna = hårfästets höjd, nacke, bana = flätans punkter från H, r = tjocklek, varv, snodd = färg, delat = benans djup, fri = hur mycket flätan följer bålen)
# sling = [(var på benan, halva bredden), ...], slingh = höjd. Lugg läggs med lugg_g1.
from form import *
from delar.mjukt_g1 import mjukt, band, ytan
def bygg(s, f):
    H = s.H; a = {**dict(vol=.045, panna=.24, nacke=-.27, r=.052, varv=3.2, delat=.02, fri=.5, tri=1150, tofs=.13, svang=.16, oppning=(.352, .50)), **f['flator']}; rot = V(*a['bana'][0]); ox, oy = a['oppning']
    def har(p):
        q = p - H; x, y, z = q.T; m = spegla(q); ax = m[:, 0]
        d = s.kran(p) - a['vol'] - .012 * mjuk(.2, .5, y); d = smin(d, ell(q, (0, -.06, -.13), (.36, .26, .30)), .10); d = smin(d, ell(m, rot * V(.93, 1, 1), (.095, .10, .10)), .10)      # samlas mot flätans fäste
        d = d + a['delat'] * np.exp(-(x / .016) ** 2) * mjuk(-.05, .12, z)
        d = smax(d, -(y - a['nacke'] - a['svang'] * ax), .05); d = smax(d, -ell(q, (0, a['panna'] - oy, .46), (ox, oy, .50)), .04)
        return d
    s.add('har', har, H + (-.62, -.46, -.62), H + (.62, .62, .52), .0115, f.get('hartri', 1100), f['har'], HAR, .5, (HUV,), ('hud',), farg2=f['har2'], ton=lambda p: .8 + 0 * p[:, 0])
    # slingor: från benan över huvudet ner i flätans fäste, omlott, med ojämn kant i nacken
    c = H + V(*f['kranie'][0]); R_ = H + rot * V(.97, 1, 1) - c; R_ = R_ / np.linalg.norm(R_); rng = np.random.default_rng(a.get('fro', 2)); B = []; To = []; vs = a['sling']; nv = len(vs)
    for k in (1, -1):
        rk = R_ * V(k, 1, 1)
        for i, (gr, br, *pl) in enumerate(vs + a.get('kant', [])):  # gr = var på benan slingan börjar: 0 fram, 90 hjässan, 180 rakt bak. kant = (0, bredd, az, el): slingor uppkammade från hårfästet
            g = math.radians(gr + k * 4.5); st = V(k * math.sin(pl[0]) * math.cos(pl[1]), math.sin(pl[1]), math.cos(pl[0]) * math.cos(pl[1])) if pl else V(-k * a.get('om', .045), math.sin(g), math.cos(g)); st /= np.linalg.norm(st); t = np.linspace(0, 1, 8); om = math.acos(st @ rk); P = (np.sin((1 - t) * om)[:, None] * st + np.sin(t * om)[:, None] * rk) / math.sin(om)
            hang = V(0, -1, 0) * a.get('hang', .10) * (1 + .4 * math.sin(i * 2.1 + k)); P = P + hang * np.sin(t * math.pi)[:, None] * mjuk(60, 110, gr) + np.cross(st, rk) * (.018 * math.sin(i * 3.3 + k)) * np.sin(t * 6.28)[:, None]; P /= np.linalg.norm(P, axis=1)[:, None]
            w = br * np.interp(t, [0, .12, .45, .8, 1], [.55, .92, 1., .62, .36]) * a.get('slingb', 1.); h = a.get('slingh', .036) * (1 + .25 * math.sin(i * 1.7 + k)) * np.interp(t, [0, .15, .6, 1], [.55, .9, 1.05, .9]); r_ = ytan([har, s.hud], c, P); r_ = np.convolve(np.pad(r_, 1, 'edge'), [.25, .5, .25], 'valid')
            v, T, N, q = band(c + P * (r_ + np.interp(t, [0, .22], [-.002, .013]) + .004 * (i % 2))[:, None], P, w, h, np.interp(t, [0, .2], [.014, .027])); B.append((v, T, N)); To.append(np.clip(.95 * q + rng.uniform(0, .14) + .35 * np.append(np.repeat(np.maximum(mjuk(.12, 0, t), mjuk(.75, 1, t)), 5), 1), 0, 1))
    To = np.concatenate(To); s.add('sling', None, 0, 0, 0, 0, f['har'], SLAT, .55, (HUV,), farg2=f['har2'], ton=lambda p: To, ao=.6, fast=laggihop(*B))
    # flätan: tre slingor som växlar plats
    P = np.asarray(a['bana'], float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); k = len(Q) - 3; m = int(a['varv'] * 9) + 1; u = np.linspace(0, k - 1e-6, m); i = u.astype(int); g = (u - i)[:, None]
    C = .5 * (2 * Q[i + 1] + (Q[i + 2] - Q[i]) * g + (2 * Q[i] - 5 * Q[i + 1] + 4 * Q[i + 2] - Q[i + 3]) * g ** 2 + (3 * Q[i + 1] - Q[i] - 3 * Q[i + 2] + Q[i + 3]) * g ** 3) + H
    T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; ut = V(*a.get('ut', (.45, 0, .9))); S = np.cross(T, ut); S /= np.linalg.norm(S, axis=1)[:, None]; U = np.cross(S, T)
    t = np.linspace(0, 1, m); sm = (1 - .30 * t) * (.80 + .20 * mjuk(0, .12, t)); r = a['r']; th = t * a['varv'] * 2 * math.pi
    str_ = [C + S * (r * .92 * sm * np.sin(th + j * 2.0944))[:, None] + U * (r * .50 * sm * np.sin(2 * (th + j * 2.0944)))[:, None] for j in range(3)]
    slut, dirr = C[-1], T[-1]
    def flata(p):
        q = spegla(p); return ihop(.006, *[led(q, G, r * .80 * sm, .012) for G in str_])
    lo = C.min(0) - r * 2.4; hi = C.max(0) + r * 2.4; lo[0] = -hi[0]; vikt = lambda p: (np.full(len(p), HUV), np.full(len(p), BAL), a['fri'] * mjuk(H[1] - .25, H[1] - .75, p[:, 1]))
    mjukt(s, 'flata', flata, lo, hi, .0095, a['tri'], f['har'], SLAT, .55, vikt, ('har',), e=.009, farg2=f['har2'], ton=lambda p: lockton(flata, p, .02))
    # snodd och tofs
    b = r * 1.0; e = slut + dirr * .022; L = a['tofs']
    ny = lambda p: spegla(p)
    def tofs(p): q = ny(p); d, w = bana(q, [e, e + dirr * L * .45, e + dirr * L + V(*a.get('sving', (.02, 0, .02)))], (b * .62, b * 1.12, .006), 8); return d - .0
    s.add('tofs', tofs, np.minimum(e, e + dirr * L) * V(-1, 1, 1) - V(.12, .10, .12) - V(2 * 0, 0, 0), np.maximum(e, e + dirr * L) + .12, .0095, 170, f['har'], SLAT, .5, vikt, (), farg2=f['har2'], ton=lambda p: .5 * mjuk(.05, .0, np.abs((spegla(p) - e) @ dirr)))
    B = S[-1]; n = 14; w = np.arange(n) / n * 2 * math.pi; ring = e + (B[None] * np.cos(w)[:, None] + np.cross(dirr, B)[None] * np.sin(w)[:, None]) * b * .74; kn = slinga(ring, r * .36, 6, True, dirr); mir = (kn[0] * V(-1, 1, 1), kn[1][:, ::-1], kn[2] * V(-1, 1, 1))
    if 'rotsnodd' in a:  # en snodd även där flätan börjar
        j = int(m * a['rotsnodd']); e2, d2, S2 = C[j], T[j], S[j]; ring = e2 + (S2[None] * np.cos(w)[:, None] + np.cross(d2, S2)[None] * np.sin(w)[:, None]) * r * 1.35; k2 = slinga(ring, r * .42, 6, True, d2); kn = laggihop(kn, k2); mir = (kn[0] * V(-1, 1, 1), kn[1][:, ::-1], kn[2] * V(-1, 1, 1))
    s.add('snodd', None, 0, 0, 0, 0, a['snodd'], SLAT, .45, vikt, fast=laggihop(kn, mir))
