# LUGG – smala spetsiga slingor som växer upp ur det som redan ligger där (hår eller panna) och följer ytan, så att det aldrig blir något steg. Läggs efter håret i delar.
# FIG: lugg = [([(az, el, ut), ...], (halva bredden, ...)), ...]. ut räknas från ytan: minus = nedsänkt. luggtj = tjocklek, luggm = punkter
from form import *
def bygg(s, f):
    H = s.H; yt = [d.form for d in s.D if d.namn in ('hud', 'har')]; c = H + V(*f['kranie'][0]); D = lambda p: np.min([g(p) for g in yt], axis=0); n, m = 7, f.get('luggm', 10); nat, to = [], []
    def pa(az, el, ut): e = V(math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el)); t = np.linspace(.7, .25, 900); i = np.where(D(c + t[:, None] * e) < 0)[0]; return c + e * (t[i[0]] + ut)
    for P, b in f['lugg']:
        k = len(P); u = np.linspace(0, k - 1, 2 * k - 1); Q = np.stack([np.interp(u, np.arange(k), np.array(P, float)[:, j]) for j in range(3)], 1); v, t, N = slingor([pa(*q) for q in Q], np.interp(u, np.arange(k), b), f.get('luggtj', .015), tuple(c), n, m); nat.append((v, t, N))
        a = np.abs(np.cos(np.arange(n) / n * 2 * math.pi)); L = np.linspace(0, 1, m); to += list(np.clip(np.outer(np.ones(m), .55 * a ** 3) + .25 * mjuk(.3, 0, L)[:, None], 0, 1).reshape(-1)) + [.3, .3]
    to = np.array(to); s.add('lugg', None, 0, 0, 0, 0, f['har'], SLAT, .5, (HUV,), farg2=f['har2'], ton=lambda p: to, ao=.7, fast=laggihop(*nat))
