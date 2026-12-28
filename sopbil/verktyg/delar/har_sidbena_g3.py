# HÅR: SIDBENA – välkammat kort hår i ett skal. Benan är ett tydligt steg på figurens vänstra sida (+x), håret läggs därifrån över hjässan. FIG: har, har2, bena=(.45, .9, .15), sidbena = dict(panna, tinning, lyft)
from delar.g3_lock import *
def bygg(s, f):
    H = s.H; a = {**dict(panna=.285, tinning=.09, lyft=.075), **f.get('sidbena', {})}
    def har(p):
        q = p - H; x, y, z = q.T; topp = mjuk(.12, .36, y); bx = .165 + .05 * mjuk(.2, -.2, z); over = mjuk(bx + .055, bx - .065, x) * mjuk(-.36, -.18, z); hog = a['lyft'] * (.55 + .45 * mjuk(-.25, .20, z)) * (1 - .30 * mjuk(-.05, -.33, x))
        t = .030 + topp * (.012 + hog * over); rem = faste(q, a['panna'], a['tinning'], -.245, .55, sned=-.10, tand=.055, n=4.8, fas=2.); t = t - (.012 + .014 * topp * over) * faror(q, f['bena']) * mjuk(.0, .10, rem); t = t - .016 * np.exp(-((x - bx - .02) / .016) ** 2) * topp * mjuk(-.25, -.05, z); return skal(s, q, t, rem, .18)
    s.add('har', har, H + (-.48, -.33, -.52), H + (.48, .66, .52), .0095, f.get('hartri', 1750), f['har'], HAR, .80, (HUV,), ('hud',), ao=.22, farg2=f['har2'], ton=lambda p: lockton(har, p, .024))
