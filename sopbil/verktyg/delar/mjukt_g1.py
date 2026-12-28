# HJÄLPARE (ingen egen del): lägger till en form med extra mjuka normaler, så att smala veck mellan lockar och tygveck inte blir knöliga när nätet bantas.
from form import *
def mjukt(s, namn, form, lo, hi, h, tri, farg, klass=0, blank=.6, ben=(1,), dolj=(), e=.012, **k):
    d = Del(namn, form, lo, hi, h, tri, farg); v, t = nat(d); g = [o.form for o in s.D if o.namn in dolj and o.form]
    if g: t = t[~(np.min([q(v) for q in g], axis=0) < -.014)[t].all(1)]; an = np.unique(t); ny = np.zeros(len(v), int); ny[an] = np.arange(len(an)); v, t = v[an], ny[t]
    v, t = banta(v, t, tri)
    for _ in range(2): v = v - np.clip(form(v), -.01, .01)[:, None] * normal(form, v, .006)
    v, t, n = ratt(v, t, normal(form, v, e)); s.add(namn, form, lo, hi, h, 0, farg, klass, blank, ben, (), fast=(v, t, n), **k)
def bygg(s, f): pass
def band(C, U, w, h, sank=.014, nk=5):
    """Mjukt välvt hårband längs C (punkter), U = utåt, w = halva bredden, h = höjden. Kanterna sänks ner i underlaget och spetsen är rundad. Ger (hörn, trianglar, normaler, ton 0..1 mot kanterna)"""
    m = len(C); K = np.array([-1, -.62, 0, .62, 1.]) if nk == 5 else np.array([-1, 0, 1.]); D = np.gradient(C, axis=0); D /= np.linalg.norm(D, axis=1)[:, None]; S = np.cross(D, U); S /= np.linalg.norm(S, axis=1)[:, None]; U = np.cross(S, D); w, h, sank = [np.broadcast_to(q, (m,)) for q in (w, h, sank)]
    v = C[:, None] + S[:, None] * (w[:, None] * K)[..., None] + U[:, None] * (h[:, None] * (1 - K ** 2) - sank[:, None])[..., None]; dh = np.gradient(h) / np.maximum(np.linalg.norm(np.gradient(C, axis=0), axis=1), 1e-6)
    N = U[:, None] + S[:, None] * (1.7 * K[None] * np.clip(h / np.maximum(w, 1e-4), 0, 1.3)[:, None])[..., None] - D[:, None] * (np.clip(dh, -1.6, 1.6)[:, None] * (1 - K ** 2))[..., None]; T = []
    for i in range(m - 1):
        for j in range(nk - 1): q = [i * nk + j, i * nk + j + 1, (i + 1) * nk + j + 1, (i + 1) * nk + j]; T += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
    c = m * nk; v = np.vstack([v.reshape(-1, 3), C[-1] + D[-1] * w[-1] * .5 - U[-1] * sank[-1]]); N = np.vstack([N.reshape(-1, 3), (U[-1] + D[-1] * 1.4)[None]]); T += [[c, (m - 1) * nk + j, (m - 1) * nk + j + 1] for j in range(nk - 1)]; N /= np.linalg.norm(N, axis=1)[:, None]
    return *ratt(v, np.array(T), N), np.append(np.tile(np.abs(K) ** 1.6, m), 1.)
def ytan(former, c, P, lo=.2, hi=.8):
    """Avståndet från c till ytan i riktningarna P"""
    u = np.linspace(lo, hi, 320); X = (c + P[:, None] * u[None, :, None]).reshape(-1, 3); d = np.min([g(X) for g in former], axis=0).reshape(len(P), -1) < 0; return u[len(u) - 1 - np.argmax(d[:, ::-1], 1)]
