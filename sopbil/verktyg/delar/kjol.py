# KJOL – rak kjol till knät och strumpben. FIG: plagg.kjol, strumpa, kjol = (midja, vidd)
from form import *
def bygg(s, f):
    m, v = f.get('kjol', (.272, .035))
    def kjol(p): y = p[:, 1]; r = m + v * mjuk(.62, .30, y) - .02 * mjuk(.45, .28, y); return smax(smax(np.hypot(p[:, 0], p[:, 2] * 1.12) - r, .315 - y, .025), y - .72, .02)
    s.add('kjol', kjol, (-.45, .25, -.42), (.45, .76, .42), .012, 330, s.plagg['kjol'], SLAT, .75, (ROT,), ('kavaj', 'bal'))
    s.add('vad', lambda p: led(spegla(p), [(.115, .42, -.005), (.12, .25, -.012), (.122, .09, -.005)], [.075, .07, .052], .03), (-.25, .0, -.2), (.25, .5, .2), .01, 260, s.plagg['strumpa'], SLAT, .5, (ROT,), ('kjol', 'skor'))
