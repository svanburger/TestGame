# SKÄGG – kort och välansat längs käken, med smal mustasch, runt en fri mun. Följer hakan när figuren pratar. FIG: skagg = dict(farg, farg2, tj = tjocklek, kind = hur högt på kinden, mun = (halv bredd, överkant, nederkant))
from form import *
def bygg(s, f):
    H = s.H; g = {**dict(tj=.024, kind=-.13, mun=(.128, -.178, -.322)), **f['skagg']}; b, o, u = g['mun']; tj = g['tj']; vikt = lambda p: (np.full(len(p), HUV), np.full(len(p), HAKA), mjuk(-.10, -.27, p[:, 1] - H[1]) * mjuk(-.10, .16, p[:, 2]))
    def skagg(p):
        q = p - H; x, y, z = q.T; a = np.abs(np.arctan2(x, z + .03) * .42); over = np.interp(a, [0, .05, .13, .22, .36, .46, .7], [-.128, -.130, -.160, g['kind'] - .07, g['kind'] + .02, .03, .05]); rem = over - y       # > 0 där skägget växer
        rem = -smax(-rem, -(np.sqrt((a / b) ** 2 + ((y - (o + u) / 2) / ((o - u) / 2)) ** 2) - 1) * .09, .012); rem = np.minimum(rem, (.60 - a)); rem = np.minimum(rem, .5 * (y + .60))
        d = s.hud(p) - tj * np.sqrt(np.clip(1 - (1 - np.clip(rem / .045, 0, 1)) ** 2, 0, 1)) + .006 * (rem < 0); d = smax(d, -rem, .010); return smax(d, -.07 - z + .25 * np.minimum(y + .1, 0), .03)
    s.add('skagg', skagg, H + (-.46, -.56, -.14), H + (.46, .08, .50), .0085, f.get('skaggtri', 800), g['farg'], KRULL, .9, vikt, ('hud',), farg2=g.get('farg2', g['farg']), ao=.7)
