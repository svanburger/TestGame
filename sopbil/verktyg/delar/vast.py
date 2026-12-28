# VARSELVÄST – ovanpå tröjan. Reflexband och ryggtryck målas i spelet (ansikte.vast = [nedre band, övre band, sidled, tryckets höjd]). FIG: plagg.vast, ansikte.text
from form import *
def bygg(s, f):
    S = V(*f['armar']['v'][0])
    def vast(p):
        q = spegla(p); x, y, z = q.T; d = s.bal(p) - .034; opp = np.where(p[:, 2] > -.02, x - .022 - .30 * np.maximum(y - .86, 0) ** 1.15 - .15 * np.maximum(.74 - y, 0), .3)
        d = smax(d, -opp, .022); d = smax(d, .615 + .05 * z - y, .025); d = smax(d, -(ell(p, (0, 1.36, .02), (.215, .22, .22))), .025); return smax(d, -kap(q, S + (.02, .015, 0), S + (.4, -.14, 0), .135, .17), .025)
    s.add('vast', vast, (-.6, .5, -.5), (.6, 1.34, .55), .0115, 980, s.plagg['vast'], VAST, .6, (BAL,), ('bal',))
