# HÅR: BAKÅTKAMMAT – ett mjukt skal med en rejäl våg över pannan och fåror framifrån och bak. FIG: har, har2, bena=(0, .42, 1), bakat = dict(panna, tinning, lyft)
from delar.g3_lock import *
def bygg(s, f):
    H = s.H; a = {**dict(panna=.265, tinning=.10, lyft=.085), **f.get('bakat', {})}
    def har(p):
        q = p - H; x, y, z = q.T; topp = mjuk(.16, .40, y); fram = mjuk(-.20, .22, z); t = .034 + topp * (.030 + a['lyft'] * fram * (1 - .62 * mjuk(.08, .36, np.abs(x)))) + .012 * mjuk(-.05, -.3, z) * mjuk(-.2, .1, y)
        rem = faste(q, a['panna'], a['tinning'], -.225, .60, tand=.050, n=5., fas=.3); t = t - (.016 + .012 * topp) * faror(q, f['bena']) * mjuk(.0, .10, rem); return skal(s, q, t, rem, .20)
    s.add('har', har, H + (-.52, -.32, -.54), H + (.52, .66, .56), .0095, f.get('hartri', 1750), f['har'], HAR, .80, (HUV,), ('hud',), ao=.22, farg2=f['har2'], ton=lambda p: lockton(har, p, .024))
