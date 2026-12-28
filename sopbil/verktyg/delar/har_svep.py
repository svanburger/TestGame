# HÅR: SVEP – kort klippning med stil: rund volym bak, smal nacke och en stor lugg som sveper från benan (-x) över till vänster kind. FIG: har, har2, bena, svep = dict(vol)
from delar.g3_lock import *
def bygg(s, f):
    H = s.H; a = {**dict(vol=.10), **f.get('svep', {})}; R = lambda *q: rikt(s, *q)
    L = [([R(-.46, 1.00, .020), R(-.12, .97, .075), R(.30, .93, .088), R(.72, .74, .078), R(1.02, .30, .062), R(1.12, -.30, .044)], (.050, .105, .125, .118, .085, .010), .50),
         ([R(-.44, 1.26, .045), R(-.05, 1.27, .100), R(.42, 1.27, .108), R(.90, 1.26, .090), R(1.24, 1.0, .066), R(1.38, .1, .046)], (.060, .115, .130, .120, .092, .012), .50)]
    def har(p):
        q = p - H; x, y, z = q.T; vol = mjuk(-.24, .16, y) * mjuk(.22, -.14, z); topp = mjuk(.15, .42, y); t = .034 + a['vol'] * vol * (.75 + .25 * topp) + .035 * topp * (1 - vol)
        rem = faste(q, .285, .10, -.265, .45, sned=.16, tand=.070, n=4.4, fas=1.1); t = t - (.014 + .016 * vol) * faror(q, f['bena']) * mjuk(.0, .10, rem); return skal(s, q, t, rem, .18, lockar(q, L, .012), .024)
    s.add('har', har, H + (-.56, -.36, -.62), H + (.60, .68, .56), .0105, f.get('hartri', 1850), f['har'], HAR, .80, (HUV,), ('hud',), ao=.22, farg2=f['har2'], ton=lambda p: lockton(har, p, .024))
