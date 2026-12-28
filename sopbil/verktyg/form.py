# =====================================================================
#  FORM – verktygslådan bakom figurerna: mjuka former, nät och packning
#  En form är en funktion som tar punkter (N,3) och svarar med avståndet
#  till ytan (minus = inuti). Formerna smälts ihop mjukt, görs till nät,
#  bantas i Blender och får sina normaler direkt från formen. Därför ser
#  även få trianglar helt släta ut.
# =====================================================================
import json, math, struct
import numpy as np
from skimage.measure import marching_cubes

V = lambda *a: np.array(a, float)
# ---------- mjuka blandningar ----------
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ihop(k, *d):
    r = d[0]
    for x in d[1:]: r = smin(r, x, k)
    return r
def mjuk(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
# ---------- grundformer ----------
def vrid(rx=0, ry=0, rz=0):
    c, s = math.cos, math.sin
    X = np.array([[1, 0, 0], [0, c(rx), -s(rx)], [0, s(rx), c(rx)]]); Y = np.array([[c(ry), 0, s(ry)], [0, 1, 0], [-s(ry), 0, c(ry)]]); Z = np.array([[c(rz), -s(rz), 0], [s(rz), c(rz), 0], [0, 0, 1]])
    return Y @ X @ Z
def lokalt(p, c, R=None): q = p - np.asarray(c, float); return q if R is None else q @ R
def ell(p, c, r, R=None):
    q = lokalt(p, c, R); r = np.asarray(r, float); a = np.linalg.norm(q / r, axis=1); b = np.linalg.norm(q / (r * r), axis=1); return np.where(b > 1e-6, a * (a - 1) / np.maximum(b, 1e-6), -r.min())
def lada(p, c, b, r, R=None):
    q = np.abs(lokalt(p, c, R)) - (np.asarray(b, float) - r); return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - r
def kap(p, a, b, ra, rb):
    a, b = np.asarray(a, float), np.asarray(b, float); ab = b - a; t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(p - a - t[:, None] * ab, axis=1) - (ra + (rb - ra) * t)
def led(p, pts, rs, k=.02):
    return ihop(k, *[kap(p, pts[i], pts[i + 1], rs[i], rs[i + 1]) for i in range(len(pts) - 1)])
def bana(p, pts, rs, n=14, platt=None):
    """Mjuk lock längs en kurva (Catmull-Rom). platt=(axel, faktor) trycker ihop den. Ger (avstånd, läge längs kurvan)"""
    P = np.asarray(pts, float); P = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); m = len(P) - 3; u = np.linspace(0, m - 1e-6, n); i = u.astype(int); f = (u - i)[:, None]
    C = .5 * (2 * P[i + 1] + (P[i + 2] - P[i]) * f + (2 * P[i] - 5 * P[i + 1] + 4 * P[i + 2] - P[i + 3]) * f ** 2 + (3 * P[i + 1] - P[i] - 3 * P[i + 2] + P[i + 3]) * f ** 3)
    r = np.interp(u, np.arange(len(rs)), rs); bd = np.full(len(p), 9.); bt = np.zeros(len(p))
    for j in range(n - 1):
        ab = C[j + 1] - C[j]; t = np.clip(((p - C[j]) @ ab) / (ab @ ab), 0, 1); q = p - C[j] - t[:, None] * ab
        if platt is not None: q = q + (q @ platt[0])[:, None] * platt[0] * (1 / platt[1] - 1)
        d = np.linalg.norm(q, axis=1) - (r[j] + (r[j + 1] - r[j]) * t); s = d < bd; bd = np.where(s, d, bd); bt = np.where(s, (j + t) / (n - 1), bt)
    return bd, bt
def ringr(p, c, R, r, M=None): q = lokalt(p, c, M); return np.hypot(np.hypot(q[:, 0], q[:, 1]) - R, q[:, 2]) - r
def ror(p, c, r, h, k, M=None):
    q = lokalt(p, c, M); a = np.hypot(q[:, 0], q[:, 2]) - r + k; b = np.abs(q[:, 1]) - h + k; return np.minimum(np.maximum(a, b), 0) + np.hypot(np.maximum(a, 0), np.maximum(b, 0)) - k
def spegla(p): q = p.copy(); q[:, 0] = np.abs(q[:, 0]); return q

def poly(p, pts):
    """Platt figur i x/y (t.ex. ett slag på en kavaj), avstånd till kanten"""
    P = np.asarray(pts, float); q = p[:, :2]; d = np.full(len(p), 9.); s = np.ones(len(p))
    for i in range(len(P)):
        a, b = P[i], P[i - 1]; e = b - a; w = q - a; c = w - np.clip((w @ e) / (e @ e), 0, 1)[:, None] * e; d = np.minimum(d, (c * c).sum(1))
        c1, c2, c3 = q[:, 1] >= a[1], q[:, 1] < b[1], e[0] * w[:, 1] > e[1] * w[:, 0]; s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s)
    return s * np.sqrt(d)

def fara(q, vad='', axel=(0, 1, 0)):
    """Fåror mellan stora hårlockar, som strålar ut från axeln (hjässan eller benan). Samma formel finns i figur.js, som ritar dem skarpt"""
    A = V(*axel); A /= np.linalg.norm(A); Z = V(0, 0, 1) - A * A[2]; Z /= np.linalg.norm(Z); X = np.cross(A, Z); q = q + V(0, 0, .02)
    v = np.arctan2(q @ X, -(q @ Z)); w = np.abs(np.sin(v * 4 + 1.1 + .55 * np.sin(v * 2.3 + 1) + (q @ A) * .8)); return (1 - w) ** 2 if vad == '' else 1 - w
def lockton(f, p, e=.03):
    """Mörkare i fårorna mellan lockarna: jämför ytan med hur den ser ut en bit ut"""
    n = normal(f, p, .012); return np.clip((e - f(p + n * e)) / e * 5, 0, 1)

# ---------- färdiga nät för tunna och svarvade saker (glasögon, muggar): alltid jämna kanter ----------
def slinga(pts, r, n=6, sluten=False, upp=(0, 1, 0)):
    """Rör längs punkterna. r = tjocklek (tal eller lista). Ger (hörn, trianglar, normaler)"""
    P = np.asarray(pts, float); m = len(P); r = np.broadcast_to(np.asarray(r, float), (m,)); T = np.roll(P, -1, 0) - np.roll(P, 1, 0)
    if not sluten: T[0] = P[1] - P[0]; T[-1] = P[-1] - P[-2]
    T /= np.linalg.norm(T, axis=1)[:, None]; A = np.cross(T, V(*upp)); A /= np.maximum(np.linalg.norm(A, axis=1)[:, None], 1e-6)
    for i in range(1, m):
        if A[i] @ A[i - 1] < 0: A[i] *= -1
    B = np.cross(T, A); a = np.arange(n) / n * 2 * math.pi; N = A[:, None] * np.cos(a)[None, :, None] + B[:, None] * np.sin(a)[None, :, None]; v = P[:, None] + N * r[:, None, None]; t = []
    for i in range(m if sluten else m - 1):
        for j in range(n): q = [i * n + j, i * n + (j + 1) % n, (i + 1) % m * n + (j + 1) % n, (i + 1) % m * n + j]; t += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    v, N = v.reshape(-1, 3), N.reshape(-1, 3)
    if not sluten:
        for e, s in ((0, -1), (m - 1, 1)): c = len(v); v = np.vstack([v, P[e] + T[e] * s * r[e] * .5]); N = np.vstack([N, T[e] * s]); t += [[c, e * n + j, e * n + (j + 1) % n] for j in range(n)]
    return ratt(v, np.array(t), N)
def slingor(P, bredd, tjock, mitt=(0, 1.70, -.05), n=8, m=15, ytter=0.):
    """Platt hårslinga längs en mjuk bana P: bredast på mitten, spets i änden. Ligger platt mot huvudet (mitt = det den böjs runt).
    bredd = lista med halva bredden längs banan, tjock = halva tjockleken. Ger (hörn, trianglar, normaler)"""
    P = np.asarray(P, float); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); k = len(Q) - 3; u = np.linspace(0, k - 1e-6, m); i = u.astype(int); f = (u - i)[:, None]
    C = .5 * (2 * Q[i + 1] + (Q[i + 2] - Q[i]) * f + (2 * Q[i] - 5 * Q[i + 1] + 4 * Q[i + 2] - Q[i + 3]) * f ** 2 + (3 * Q[i + 1] - Q[i] - 3 * Q[i + 2] + Q[i + 3]) * f ** 3)
    b = np.interp(u, np.arange(len(bredd)), bredd); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; U = C - V(*mitt); U -= T * (U * T).sum(1)[:, None]; U /= np.linalg.norm(U, axis=1)[:, None]; S = np.cross(T, U)
    a = np.arange(n) / n * 2 * math.pi; ca, sa = np.cos(a), np.sin(a); d = np.minimum(tjock, b * .8)
    v = C[:, None] + S[:, None] * (b[:, None] * ca)[..., None] + U[:, None] * (d[:, None] * (sa - .35 * ca * ca))[..., None]; N = S[:, None] * (ca * d[:, None])[..., None] + U[:, None] * (sa * b[:, None] + .0)[..., None]; N /= np.linalg.norm(N, axis=2)[..., None]; t = []
    for i in range(m - 1):
        for j in range(n): q = [i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j]; t += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    v, N = v.reshape(-1, 3), N.reshape(-1, 3)
    for e, s in ((0, -1), (m - 1, 1)): c = len(v); v = np.vstack([v, C[e] + T[e] * s * b[e] * .8]); N = np.vstack([N, T[e] * s]); t += [[c, e * n + j, e * n + (j + 1) % n] for j in range(n)]
    return ratt(v, np.array(t), N)
def svarva(profil, mitt, n=28):
    """Svarvad form: profil = [(radie, höjd), ...] utifrån och in"""
    P = np.asarray(profil, float); m = len(P); a = np.arange(n) / n * 2 * math.pi; v = np.stack([P[:, 0, None] * np.cos(a), np.repeat(P[:, 1, None], n, 1), P[:, 0, None] * np.sin(a)], -1); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]
    N = np.stack([d[:, 1, None] * np.cos(a), np.repeat(-d[:, 0, None], n, 1), d[:, 1, None] * np.sin(a)], -1); t = []
    for i in range(m - 1):
        for j in range(n): q = [i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j]; t += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    return ratt(v.reshape(-1, 3) + mitt, np.array(t), N.reshape(-1, 3))
def ratt(v, t, n):
    a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; f = np.cross(b - a, c - a); t = t[np.linalg.norm(f, axis=1) > 1e-9]; f = f[np.linalg.norm(f, axis=1) > 1e-9]; bak = (f * n[t].sum(1)).sum(1) < 0; t[bak] = t[bak][:, ::-1]; return v, t, n
def laggihop(*d):
    o = 0; V_, T_, N_ = [], [], []
    for v, t, n in d: V_.append(v); T_.append(t + o); N_.append(n); o += len(v)
    return np.vstack(V_), np.vstack(T_), np.vstack(N_)

# Leder: rot, bål, huvud, haka, mustasch, arm ovan/under vänster och höger, händer
ROT, BAL, HUV, HAKA, MUST, VO, VU, HO, HU, VH, HH = range(11)
# Klasser: hur spelet målar delen (se MALA i figur.js)
SLAT, HUD, KRULL, VAST, KEPS, HAR, METALL, HAND, GYMPA, FICKA = 0, 1, 2, 3, 4, 5, 6, 7, 9, 10
# ---------- en del av figuren ----------
class Del:
    """namn, form, låda (min, max), h = nättäthet, tri = trianglar, farg = färg (hex), klass = hur spelet målar delen, ben = vikter, dolj = delar som får gömma ytan, ton = 0..1 mot farg2, fast = färdigt nät (hörn, trianglar, normaler) i stället för form"""
    def __init__(s, namn, form, lo, hi, h, tri, farg, klass=0, blank=.6, ben=(1,), dolj=(), ton=None, farg2=None, ao=1., fast=None):
        s.__dict__.update(locals()); del s.__dict__['s']
def normal(f, p, e=.0025):
    n = np.stack([f(p + d) - f(p - d) for d in np.eye(3) * e], 1); return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
def nat(d):
    lo, hi, h = np.asarray(d.lo, float), np.asarray(d.hi, float), d.h; ax = [np.arange(a, b + h, h) for a, b in zip(lo, hi)]
    # först ett grovt varv, sedan räknas bara punkter nära ytan ut fint
    G = np.stack(np.meshgrid(*ax, indexing='ij'), -1); sh = G.shape[:3]; g = G.reshape(-1, 3); st = 4
    gr = G[::st, ::st, ::st]; dg = d.form(gr.reshape(-1, 3)).reshape(gr.shape[:3]); up = np.repeat(np.repeat(np.repeat(dg, st, 0), st, 1), st, 2)[:sh[0], :sh[1], :sh[2]].reshape(-1)
    nara = np.abs(up) < h * st * 2.6; val = up.copy(); val[nara] = d.form(g[nara]); v, t, _, _ = marching_cubes(val.reshape(sh), 0, spacing=(h, h, h)); return v + lo, t.astype(int)
def banta(v, t, mal):
    if len(t) <= mal: return v, t
    import bpy
    me = bpy.data.meshes.new('m'); me.from_pydata(v.tolist(), [], t.tolist()); me.update(); ob = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(ob)
    m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = mal / len(t); e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()); q = e.to_mesh(); q.calc_loop_triangles()
    w = np.zeros(len(q.vertices) * 3, 'f'); q.vertices.foreach_get('co', w); u = np.zeros(len(q.loop_triangles) * 3, 'i'); q.loop_triangles.foreach_get('vertices', u)
    e.to_mesh_clear(); bpy.data.objects.remove(ob); bpy.data.meshes.remove(me); return w.reshape(-1, 3).astype(float), u.reshape(-1, 3)
SOL = V(.18, .84, .50) / np.linalg.norm(V(.18, .84, .50))
def bygg(delar, namn, meta, ut='fig'):
    fd = {d.namn: d for d in delar}; ute = []; tot = 0
    # för mycket sammanlagt? Då bantas alla formade delar lika mycket, så att figuren alltid ryms i budgeten
    fasta = sum(len(d.fast[1]) for d in delar if d.fast); mjuka = sum(d.tri for d in delar if not d.fast); k = min(1, (8960 - fasta) / mjuka)
    if k < 1: print(namn, 'bantas till', round(k * 100), '%', '- ta bort en del eller sänk hartri' if k < .8 else '')
    for d in delar:
        if d.fast: v, t, n = d.fast; ute.append((d, v, n, t)); tot += len(t); continue
        v, t = nat(d)
        if d.dolj:
            g = np.min([fd[o].form(v) for o in d.dolj if o in fd] + [np.full(len(v), 9.)], axis=0) < -.014; t = t[~g[t].all(1)]
        an = np.unique(t); ny = np.zeros(len(v), int); ny[an] = np.arange(len(an)); v, t = v[an], ny[t]
        v, t = banta(v, t, int(d.tri * k))
        for _ in range(2): v = v - np.clip(d.form(v), -.01, .01)[:, None] * normal(d.form, v)
        n = normal(d.form, v)
        # bort med trianglar som blivit streck, och vänd dem som hamnat bakvända
        a, b, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(b - a, c - a); at = (fn * (n[t[:, 0]] + n[t[:, 1]] + n[t[:, 2]])).sum(1)
        if (at < 0).mean() > .5: t = t[:, ::-1]; at = -at
        t = t[(np.linalg.norm(fn, axis=1) > 1e-7)]
        ute.append((d, v, n, t)); tot += len(t)
    # mjuk skugga i vinklar och veck, räknad ur formerna själva
    former = [d for d in delar if d.form]; blob, delm = b'', []; H = [(.018, .8), (.045, .8), (.10, .7)]
    vtot = 0
    for d, v, n, t in ute:
        ao = np.ones(len(v))
        for hh, st in H:
            q = v + n * hh; m = np.full(len(v), 9.)
            for o in former:
                if getattr(o, 'rorlig', 0) and not getattr(d, 'rorlig', 0): continue   # armar som rör sig ska inte lämna skugga på kroppen
                i = ((q > np.asarray(o.lo) - .12) & (q < np.asarray(o.hi) + .12)).all(1)
                if i.any(): m[i] = np.minimum(m[i], o.form(q[i]))
            ao *= 1 - st * .55 * np.clip(1 - m / hh, 0, 1)
        # bakad mjuk skugga snett uppifrån (kepsskärm, lugg, haka): spelets egen skugga får inte falla på den egna kroppen, för då blir det prickigt
        sk = np.ones(len(v))
        for hh in (.05, .10, .17, .27, .40):
            q = v + n * .025 + SOL * hh; m = np.full(len(v), 9.)
            for o in former:
                if getattr(o, 'rorlig', 0) and not getattr(d, 'rorlig', 0): continue   # armar som rör sig ska inte lämna skugga på kroppen
                i = ((q > np.asarray(o.lo) - .1) & (q < np.asarray(o.hi) + .1)).all(1)
                if i.any(): m[i] = np.minimum(m[i], o.form(q[i]))
            sk = np.minimum(sk, np.clip(.35 + 3.2 * m / hh, 0, 1))
        ao = ao * (1 - .40 * (1 - sk) * mjuk(-.25, .25, n @ SOL)); ao = 1 - (1 - ao) * d.ao
        if d.ben and callable(d.ben): b0, b1, w = d.ben(v)
        else: b0, b1, w = np.full(len(v), d.ben[0]), np.full(len(v), d.ben[0]), np.zeros(len(v))
        ton = d.ton(v) if d.ton else np.zeros(len(v))
        delm.append(dict(namn=d.namn, nv=len(v), nt=len(t), farg=d.farg, farg2=d.farg2 if d.farg2 is not None else d.farg, klass=d.klass, blank=d.blank))
        P = np.clip(np.round(v / 2.6 * 32767), -32767, 32767).astype('<i2'); N = np.round(n * 127).astype('i1'); u8 = lambda x: np.round(np.clip(x, 0, 1) * 255).astype('u1')
        # allt ligger kanal för kanal, det packar bättre
        blob += P.T.tobytes() + N.T.tobytes() + u8(ao).tobytes() + u8(ton).tobytes() + (b0.astype(int) + b1.astype(int) * 16).astype('u1').tobytes() + u8(w).tobytes()
        if len(blob) % 2: blob += b'\0'
        blob += t.astype('<u2').T.tobytes(); vtot += len(v)
        print(f'  {d.namn:10s} {len(t):5d} tri {len(v):5d} hörn')
    meta['format'] = 2; meta['delar'] = delm; open(f'{ut}/{namn}.bin', 'wb').write(blob); json.dump(meta, open(f'{ut}/{namn}.json', 'w'), separators=(',', ':')); kb = len(blob) / 1000; print(namn, tot, 'trianglar', vtot, 'hörn', round(kb), 'kB', '' if tot <= 9000 and kb < 148 else '   FÖR STOR: högst 9000 trianglar och 150 kB')
