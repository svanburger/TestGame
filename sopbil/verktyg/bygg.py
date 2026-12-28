# =====================================================================
#  BYGG – python bygg.py borje idris viveka
#  Läser figurer/<namn>.py (FIG) och kör delarna som står i FIG['delar'],
#  en fil var i delar/. Skriver ../fig/<namn>.json och .bin. Se LÄSMIG.md.
#  Måtten är spelets: fötterna på y = 0, ansiktet mot +z, +x är figurens
#  vänstra sida. H = huvudets mitt.
# =====================================================================
import sys, os, importlib, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from form import *
HAR_ = os.path.dirname(os.path.abspath(__file__)); H = V(0, 1.70, 0)

class Figur:
    """Det som varje del får: f = FIG, s.add(...) lägger till en del. Hjälpare: kran, hud, bal, pa, yta, fram, arm"""
    def __init__(s, f):
        s.f, s.D, s.H, s.meta, s.plagg = f, [], H, {}, f['plagg']; s.arm = {}
        for k in 'vh': S, E, W = (V(*q) for q in f['armar'][k][:3]); s.arm[k] = (S, E, W, (W - E) / np.linalg.norm(W - E))
    def add(s, *a, **k): s.D.append(Del(*a, **k))
    # huvudets former
    def kran(s, p): return ell(p, H + s.f['kranie'][0], s.f['kranie'][1])
    def hud(s, p):
        f = s.f; j = f['kake']; q = spegla(p); d = smin(s.kran(p), ell(p, H + j[0], j[1]), f.get('kakmjuk', .2))
        for c, r in f.get('kinder', []): d = smin(d, ell(q, H + c, r), .1)
        n = f['nasa']; d = smin(d, ell(p, H + n[0], n[1], vrid(n[2] if len(n) > 2 else 0)), f.get('nasmjuk', .055))
        if 'vingar' in f: d = smin(d, ell(q, H + f['vingar'][0], f['vingar'][1]), .025)
        o = f['ora']; R = vrid(.12, -.35, -.1); e = ell(q, H + o[0], o[1], R); e = smax(e, -ell(q, H + V(*o[0]) + V(.035, .005, .035), V(*o[1]) * V(.9, .62, .55), R), .02); d = smin(d, e, .025)
        r = f.get('hals', .13); return smin(d, kap(p, (0, 1.02, -.03), H + (0, -.2, -.04), r, r), .05)
    def pa(s, az, el, ut=0.):
        """Punkt på skallen sett från H. az 0 = rakt fram, + mot figurens vänstra sida; el = höjdvinkel; ut = så långt utanför"""
        c, r = s.f['kranie']; return tuple((V(*c) + V(math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el)) * (V(*r) + ut)).tolist())
    def yta(s, u, v, ut=0.):
        """Punkt på ansiktets yta i samma mått som teckningen (ogon x/y, mun y ...), ut = så långt utanför"""
        a = u / .42; t = np.linspace(.15, .75, 400); P = H + V(0, 0, -.03) + np.stack([np.sin(a) * t, np.full(400, v), np.cos(a) * t], 1); d = s.hud(P); i = np.where(d < 0)[0]; return P[min((i[-1] if len(i) else 0) + 1, 399)] + V(math.sin(a), 0, math.cos(a)) * ut
    # kroppens former
    def bal(s, p): return ihop(.14, *[ell(p, c, r) for c, r in s.f['bal']])
    def fram(s, x, y, ut=0.):
        """Punkt på bålens framsida vid x, y"""
        z = np.linspace(-.1, .7, 800); P = np.stack([np.full(800, x), np.full(800, y), z], 1); i = np.where(s.bal(P) - ut < 0)[0]; return V(x, y, z[i[-1]] if len(i) else 0)

# ---------- vila: armar som inte håller i något hänger ner och lyfts till sin gest när figuren pratar ----------
def qmul(a, b): v, w, u, r = a[:3], a[3], b[:3], b[3]; return np.append(w * u + r * v + np.cross(v, u), w * r - v @ u)
def qvand(q): return q * V(-1, -1, -1, 1)
def qrot(q, p): return qmul(qmul(q, np.append(p, 0.)), qvand(q))[:3]
def qmellan(a, b):
    """Kortaste vridningen från riktning a till b"""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); q = np.append(np.cross(a, b), 1 + a @ b); return q / np.linalg.norm(q)
def qhalv(q): q = q * (1 if q[3] >= 0 else -1) + V(0, 0, 0, 1); return q / np.linalg.norm(q)
def qmat(R):
    w, v = np.linalg.eigh(np.array([[R[0, 0] - R[1, 1] - R[2, 2], R[0, 1] + R[1, 0], R[0, 2] + R[2, 0], R[2, 1] - R[1, 2]], [R[0, 1] + R[1, 0], R[1, 1] - R[0, 0] - R[2, 2], R[1, 2] + R[2, 1], R[0, 2] - R[2, 0]],
        [R[0, 2] + R[2, 0], R[1, 2] + R[2, 1], R[2, 2] - R[0, 0] - R[1, 1], R[1, 0] - R[0, 1]], [R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1], R[0, 0] + R[1, 1] + R[2, 2]]])); return v[:, -1]
def ram(d, n): Y = d / np.linalg.norm(d); Z = n - Y * (n @ Y); Z /= np.linalg.norm(Z); return np.stack([np.cross(Y, Z), Y, Z], 1)
def vila(s, f, k):
    """Räknar ut viloläget för en arm och ställer om den till MITT EMELLAN vila och gest: så modelleras den, och då böjs armbågen lika fint åt båda håll.
    Ger tre vridningar (överarm, underarm, hand) från gest till vila, eller None om armen ska stå still.
    FIG: vila = dict(v=0) stänger av, dict(h=1) tvingar på, dict(v=((armbågens riktning), (underarmens riktning))) bestämmer själv"""
    val = f.get('vila', {}).get(k); S, E, W, hd, hn, typ = f['armar'][k]; S, E, W, hd, hn = (V(*q) for q in (S, E, W, hd, hn)); lyft = (W - E)[1] / np.linalg.norm(W - E); sida = 1 if k == 'v' else -1
    if val is None: val = typ in ('oppen', 'peka', 'tumme') or (typ == 'grepp' and lyft > .3 and not {'penna', 'handvaska', 'parm'} & set(f['delar']))
    if not isinstance(val, (tuple, list)) and not val: return None
    lo, lu, r = np.linalg.norm(E - S), np.linalg.norm(W - E), f['armtj']; kropp = [d for d in s.D if d.form and not callable(d.ben) and set(d.ben) <= {BAL, ROT}]
    if isinstance(val, (tuple, list)): bo, bu = (V(*q) / np.linalg.norm(V(*q)) for q in val)
    else:
        bast = None
        for a in np.arange(.20, 1.0, .05):
            for b in np.arange(-.05, .55, .05):
                o = V(sida * math.sin(a), -math.cos(a), -.06); u = V(sida * math.sin(b), -math.cos(b), .24); o, u = o / np.linalg.norm(o), u / np.linalg.norm(u); e = S + o * lo; t = np.array([.55, .8, 1.])[:, None]; t2 = np.array([.25, .5, .75, 1., 1.35, 1.8])[:, None]
                P = np.vstack([S + o * lo * t, e + u * lu * t2]); R = np.r_[r[1] + .0 * t[:, 0], r[1], r[1], r[2], r[2] + .01, .062, .055]; d = np.min([q.form(P) for q in kropp], 0) - R; fel = np.maximum(-.004 - d, 0)[1:].sum(); p = a + b * 1.1 + abs(a - b) * .25 + fel * 60
                if bast is None or p < bast[0]: bast = (p, o, u)
        bo, bu = bast[1:]
    qu = qmellan(E - S, bo); ql = qmellan(W - E, qrot(qvand(qu), bu)); Rv = ram(bu + V(0, -.05, .02), V(-.85 * sida, 0, -.35)); qh = qmul(qvand(qmul(qu, ql)), qmat(Rv @ ram(hd, hn).T)); qh = qh * (1 if qh[3] >= 0 else -1)
    hu = qhalv(qu); hl = qmul(hu, qhalv(ql)); hh = qmul(hl, qhalv(qh)); Em = S + qrot(hu, E - S); Wm = Em + qrot(hl, W - E); s.arm[k] = (S, Em, Wm, (Wm - Em) / np.linalg.norm(Wm - Em))
    f['armar'] = {**f['armar'], k: (S, Em, Wm, qrot(hh, hd), qrot(hh, hn), typ)}; return [[round(float(x), 5) for x in q] for q in (qu, ql, qh)]

def gor(namn):
    sp = importlib.util.spec_from_file_location('fig_' + namn, f'{HAR_}/figurer/{namn}.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); f = m.FIG; s = Figur(f)
    for d in ['hud', *f['delar']]: importlib.import_module('delar.' + d).bygg(s, f)
    s.f = f = dict(f); vl = {k: vila(s, f, k) for k in 'vh'}; s.vilar, s.fing = vl, {}; importlib.import_module('delar.armar').bygg(s, f)
    for d in s.D: d.rorlig = d.namn[-1:] in vl and bool(vl[d.namn[-1]]) and d.namn[:-1] in ('arm', 'mans', 'hand')
    L = [(0, 0, 0), (0, .62, 0), (0, 1.27, -.03), (0, 1.55, 0), (0, 1.57, .4)]
    for k in 'vh': L += [s.arm[k][0].tolist(), s.arm[k][1].tolist()]
    L += [s.arm[k][2].tolist() for k in 'vh']
    for q in s.fing.values(): L += [p.tolist() for p in q.pop('lagen')]
    s.meta |= dict(fing=s.fing, leder=L, huvud=H.tolist(), harax=list(f.get('bena', (0, 1, 0))), gest=f.get('gest', {}), vila=vl, **f['ansikte'])
    if 'barn' in f: s.meta['barn'] = f['barn']
    bygg(s.D, namn, s.meta, os.environ.get('UT') or HAR_ + '/../fig')
if __name__ == '__main__':
    for n in sys.argv[1:]: gor(n)
