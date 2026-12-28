# MUSTASCH, FLER FORMER. FIG: mustasch (färg), must2 (fårornas färg), must = dict(form = 'kejsar' (uppåtvridna spetsar) | 'borste' (kort och tät), s = storlek, y)
from form import *
def bygg(s, f):
    H = s.H; a = {**dict(form='kejsar', s=1., y=0.), **f.get('must', {})}; k = a['s']; ny = f['nasa'][0][1] - .070 + a['y']
    if a['form'] == 'kejsar': XY = [(.0, 0, .010), (.085, -.030, .016), (.175, -.042, .014), (.250, -.004, .014), (.272, .062, .020)]; R = (.036, .058, .046, .025, .009)
    else: XY = [(.0, .004, .006), (.060, -.010, .012), (.118, -.036, .010), (.158, -.074, .006)]; R = (.040, .050, .042, .020)
    P = [(x * k, y * k + ny, s.yta(x * k, y * k + ny, u)[2]) for x, y, u in XY]
    def mus(p): q = spegla(p - H); q[:, 0] = np.sqrt(q[:, 0] ** 2 + .0004); u, t = bana(q, P, tuple(r * k for r in R)); return u - .0035 * np.sin(q[:, 0] * 58 - q[:, 1] * 40)
    s.add('mustasch', mus, H + (-.40, -.36, .10), H + (.40, .06, .66), .0075, f.get('musttri', 520), f['mustasch'], HAR, .55, (MUST,), ('hud',), farg2=f.get('must2', f.get('har2')), ton=lambda p: lockton(mus, p, .02))
